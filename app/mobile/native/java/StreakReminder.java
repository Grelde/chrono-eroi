package io.github.grelde.chronoeroi;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.util.Calendar;
import java.util.GregorianCalendar;

/** Promemoria serale: avvisa solo se c'è una serie in corso e oggi non si è ancora giocato. */
public class StreakReminder extends BroadcastReceiver {
    static final String REMIND = "io.github.grelde.chronoeroi.REMIND";
    private static final String CHANNEL = "streak";
    private static final int ID = 7;

    @Override
    public void onReceive(Context c, Intent i) {
        if (REMIND.equals(i.getAction())) show(c);
        // dopo il promemoria, un riavvio, un aggiornamento o un cambio di ora: ripianifica
        schedule(c);
        StreakWidget.refresh(c);
    }

    static void schedule(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        Intent i = new Intent(c, StreakReminder.class).setAction(REMIND);
        PendingIntent pi = PendingIntent.getBroadcast(c, 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        am.cancel(pi);
        int hour = StreakStore.hour(c);
        if (hour < 0) return;
        Calendar at = new GregorianCalendar();
        at.set(Calendar.HOUR_OF_DAY, hour);
        at.set(Calendar.MINUTE, 0);
        at.set(Calendar.SECOND, 0);
        at.set(Calendar.MILLISECOND, 0);
        if (at.getTimeInMillis() <= System.currentTimeMillis() + 60000) at.add(Calendar.DAY_OF_MONTH, 1);
        // non «esatto»: non richiede permessi speciali, può arrivare con qualche minuto di ritardo
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at.getTimeInMillis(), pi);
    }

    /** Toglie la notifica quando si è giocato o il promemoria è spento. */
    static void clear(Context c) {
        ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(ID);
    }

    private static void show(Context c) {
        StreakLogic s = StreakStore.state(c);
        if (StreakStore.hour(c) < 0 || s.today || s.n <= 0) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel(CHANNEL, "Promemoria della serie", NotificationManager.IMPORTANCE_DEFAULT));
            b = new Notification.Builder(c, CHANNEL);
        } else b = new Notification.Builder(c);
        String days = s.n + (s.n == 1 ? " giorno" : " giorni");
        String name = StreakStore.name(c);
        String who = name.isEmpty() ? "" : name + ", ";
        String text = s.lastChance()
                ? who + "se salti oggi la serie di " + days + " finisce!"
                : who + "fai una lezione oggi per tenere la serie di " + days + ".";
        b.setSmallIcon(R.drawable.streak_flame)
                .setContentTitle(s.lastChance() ? "⚠️ Ultima occasione!" : "🔥 Non perdere la serie")
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setContentIntent(StreakWidget.openApp(c))
                .setAutoCancel(true);
        nm.notify(ID, b.build());
    }
}
