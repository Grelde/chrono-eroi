package io.github.grelde.chronoeroi;

import android.Manifest;
import android.app.NotificationManager;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.os.Build;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.HashSet;

@CapacitorPlugin(name = "Streak", permissions = { @Permission(alias = "notif", strings = { Manifest.permission.POST_NOTIFICATIONS }) })
public class StreakPlugin extends Plugin {
    /** { name, days: ["aaaa-mm-gg"], hour } */
    @PluginMethod
    public void sync(PluginCall call) {
        Context c = getContext();
        HashSet<String> days = new HashSet<>();
        JSArray a = call.getArray("days", new JSArray());
        for (int i = 0; i < a.length(); i++) {
            String d = a.optString(i);
            if (d.matches("\\d{4}-\\d{2}-\\d{2}")) days.add(d);
        }
        StreakStore.prefs(c).edit().putStringSet("days", days)
                .putString("name", call.getString("name", ""))
                .putInt("hour", call.getInt("hour", 19)).apply();
        StreakWidget.refresh(c);
        StreakReminder.schedule(c);
        if (StreakStore.state(c).today || StreakStore.hour(c) < 0) StreakReminder.clear(c);
        call.resolve();
    }

    @PluginMethod
    public void status(PluginCall call) {
        NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
        AppWidgetManager mgr = AppWidgetManager.getInstance(getContext());
        JSObject r = new JSObject();
        r.put("notifications", nm.areNotificationsEnabled());
        r.put("canPin", Build.VERSION.SDK_INT >= 26 && mgr.isRequestPinAppWidgetSupported());
        call.resolve(r);
    }

    @PluginMethod
    public void askNotifications(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notif") != PermissionState.GRANTED) {
            requestPermissionForAlias("notif", call, "asked");
        } else status(call);
    }

    @PermissionCallback
    private void asked(PluginCall call) { status(call); }

    /** Chiede al telefono di mettere il widget nella schermata Home. */
    @PluginMethod
    public void pin(PluginCall call) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(getContext());
        boolean ok = Build.VERSION.SDK_INT >= 26 && mgr.isRequestPinAppWidgetSupported()
                && mgr.requestPinAppWidget(new ComponentName(getContext(), StreakWidget.class), null, null);
        JSObject r = new JSObject();
        r.put("ok", ok);
        call.resolve(r);
    }
}
