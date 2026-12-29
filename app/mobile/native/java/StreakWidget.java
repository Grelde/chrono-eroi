package io.github.grelde.chronoeroi;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

public class StreakWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) mgr.updateAppWidget(id, views(c));
        StreakReminder.schedule(c);
    }

    static void refresh(Context c) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(c);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(c, StreakWidget.class));
        for (int id : ids) mgr.updateAppWidget(id, views(c));
    }

    static PendingIntent openApp(Context c) {
        Intent i = new Intent(c, MainActivity.class);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static RemoteViews views(Context c) {
        StreakLogic s = StreakStore.state(c);
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.streak_widget);
        String name = StreakStore.name(c);
        v.setTextViewText(R.id.streak_name, name.isEmpty() ? "Chrono Eroi" : name);
        v.setTextViewText(R.id.streak_count, "🔥 " + s.n);
        v.setTextViewText(R.id.streak_label, s.n == 1 ? "giorno di serie" : "giorni di serie");
        String status;
        int bg;
        if (s.today) { status = "✅ Fatta per oggi"; bg = R.drawable.streak_bg_done; }
        else if (s.lastChance()) { status = "⚠️ Gioca oggi o si chiude!"; bg = R.drawable.streak_bg_risk; }
        else if (s.n > 0) { status = "Oggi manca una lezione"; bg = R.drawable.streak_bg; }
        else { status = "Inizia una serie!"; bg = R.drawable.streak_bg; }
        v.setTextViewText(R.id.streak_status, status);
        StringBuilder shields = new StringBuilder();
        for (int i = 0; i < s.bonus; i++) shields.append("🛡️");
        v.setTextViewText(R.id.streak_bonus, s.n > 0 ? shields.toString() : "");
        v.setInt(R.id.streak_root, "setBackgroundResource", bg);
        v.setOnClickPendingIntent(R.id.streak_root, openApp(c));
        return v;
    }
}
