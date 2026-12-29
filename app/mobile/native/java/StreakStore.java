package io.github.grelde.chronoeroi;

import android.content.Context;
import android.content.SharedPreferences;
import java.util.GregorianCalendar;
import java.util.HashSet;
import java.util.Set;

/** Dati passati dal gioco (src/widget.js), letti dal widget e dal promemoria anche ad app chiusa. */
final class StreakStore {
    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("streak", Context.MODE_PRIVATE); }

    static StreakLogic state(Context c) {
        Set<String> days = prefs(c).getStringSet("days", new HashSet<String>());
        return StreakLogic.of(days, StreakLogic.key(new GregorianCalendar()));
    }

    static String name(Context c) { return prefs(c).getString("name", ""); }

    /** Ora del promemoria (0-23), -1 = spento. Di base le 19. */
    static int hour(Context c) { return prefs(c).getInt("hour", 19); }
}
