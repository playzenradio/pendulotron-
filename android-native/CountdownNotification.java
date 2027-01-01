package com.playzenradio.pendulotron;

import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;

final class CountdownNotification {
    static final String EXTRA_OPEN = "openCountdown";
    private static final String CHANNEL = "countdown";
    private static final int ID = 1;

    static void save(Context context, long target, String date) {
        prefs(context).edit().putLong("target", target).putString("date", date).apply();
        show(context);
        alarms(context).setInexactRepeating(AlarmManager.RTC, System.currentTimeMillis() + AlarmManager.INTERVAL_DAY,
            AlarmManager.INTERVAL_DAY, refreshIntent(context));
    }

    static void clear(Context context) {
        prefs(context).edit().clear().apply();
        alarms(context).cancel(refreshIntent(context));
        NotificationManagerCompat.from(context).cancel(ID);
    }

    static void restore(Context context) {
        if (prefs(context).contains("target")) {
            String date = prefs(context).getString("date", "");
            save(context, prefs(context).getLong("target", 0), date);
        }
    }

    static void show(Context context) {
        long target = prefs(context).getLong("target", 0);
        long left = target - System.currentTimeMillis();
        NotificationManagerCompat manager = NotificationManagerCompat.from(context);
        if (left <= 0) {
            manager.cancel(ID);
            return;
        }
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel channel = new NotificationChannel(CHANNEL, "Compte à rebours", NotificationManager.IMPORTANCE_LOW);
            context.getSystemService(NotificationManager.class).createNotificationChannel(channel);
        }
        long days = left / AlarmManager.INTERVAL_DAY;
        Intent open = new Intent(context, MainActivity.class)
            .putExtra(EXTRA_OPEN, true)
            .addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_countdown)
            .setContentTitle("Il vous reste " + (days / 365) + " ans et " + (days % 365) + " jours")
            .setContentText("Date fatale : " + prefs(context).getString("date", ""))
            .setContentIntent(PendingIntent.getActivity(context, 0, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE))
            .setWhen(target)
            .setShowWhen(true)
            .setUsesChronometer(true)
            .setChronometerCountDown(true)
            .setOnlyAlertOnce(true)
            .setOngoing(true)
            .setPriority(NotificationCompat.PRIORITY_LOW);
        try {
            manager.notify(ID, builder.build());
        } catch (SecurityException ignored) {
            // autorisation retirée par l'utilisateur
        }
    }

    private static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("countdown", Context.MODE_PRIVATE);
    }

    private static AlarmManager alarms(Context context) {
        return (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
    }

    private static PendingIntent refreshIntent(Context context) {
        return PendingIntent.getBroadcast(context, 0, new Intent(context, CountdownReceiver.class),
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
