package io.github.grelde.chronoeroi;

import java.util.Calendar;
import java.util.GregorianCalendar;
import java.util.Set;
import java.util.TreeSet;

/**
 * Serie (streak): stesse regole di streakState() in src/daily.js. Se cambiano lì, cambiano anche qui.
 * 3 bonus: un giorno saltato ne consuma uno; senza bonus, o con due giorni di fila saltati, la serie finisce;
 * 5 giorni di fila con lezioni ricaricano un bonus (massimo 3). Oggi non conta come saltato.
 */
final class StreakLogic {
    static final int BONUS_MAX = 3, BONUS_RUN = 5;
    final int n, bonus, gap;
    final boolean today;

    private StreakLogic(int n, int bonus, int gap, boolean today) {
        this.n = n; this.bonus = bonus; this.gap = gap; this.today = today;
    }

    /** Ultima occasione: un altro giorno saltato chiuderebbe la serie. */
    boolean lastChance() { return !today && n > 0 && (gap >= 1 || bonus <= 0); }

    static String key(Calendar c) {
        int y = c.get(Calendar.YEAR), m = c.get(Calendar.MONTH) + 1, d = c.get(Calendar.DAY_OF_MONTH);
        return y + "-" + (m < 10 ? "0" : "") + m + "-" + (d < 10 ? "0" : "") + d;
    }

    /** days: giorni «aaaa-mm-gg» con almeno una lezione; todayKey: oggi nello stesso formato. */
    static StreakLogic of(Set<String> days, String todayKey) {
        TreeSet<String> sorted = new TreeSet<>(days);
        int n = 0, bonus = BONUS_MAX, run = 0, gap = 0;
        boolean today = sorted.contains(todayKey);
        if (!sorted.isEmpty()) {
            String[] p = sorted.first().split("-");
            // a mezzogiorno, così il cambio dell'ora legale non salta né ripete giorni
            Calendar x = new GregorianCalendar(Integer.parseInt(p[0]), Integer.parseInt(p[1]) - 1, Integer.parseInt(p[2]), 12, 0);
            for (int i = 0; i < 4000; i++) {
                String k = key(x);
                if (k.compareTo(todayKey) > 0) break;
                if (sorted.contains(k)) {
                    if (n == 0) bonus = BONUS_MAX;
                    n++; run++; gap = 0;
                    if (run % BONUS_RUN == 0 && bonus < BONUS_MAX) bonus++;
                } else if (!k.equals(todayKey) && n > 0) {
                    run = 0; gap++;
                    if (gap >= 2 || bonus <= 0) { n = 0; bonus = BONUS_MAX; gap = 0; } else bonus--;
                }
                x.add(Calendar.DAY_OF_MONTH, 1);
            }
        }
        return new StreakLogic(n, bonus, gap, today);
    }
}
