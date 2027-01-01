package com.playzenradio.pendulotron;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class CountdownReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) CountdownNotification.restore(context);
        else CountdownNotification.show(context);
    }
}
