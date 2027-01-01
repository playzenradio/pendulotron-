package com.playzenradio.pendulotron;

import android.Manifest;
import android.content.Intent;
import android.os.Build;
import androidx.core.app.NotificationManagerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

@CapacitorPlugin(
    name = "Countdown",
    permissions = { @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS }) }
)
public class CountdownPlugin extends Plugin {

    @PluginMethod
    public void start(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notifications") != PermissionState.GRANTED) {
            requestPermissionForAlias("notifications", call, "permissionDone");
            return;
        }
        show(call);
    }

    @PermissionCallback
    private void permissionDone(PluginCall call) {
        if (getPermissionState("notifications") == PermissionState.GRANTED) show(call);
        else call.reject("denied");
    }

    private void show(PluginCall call) {
        long target = call.getData().optLong("target", 0);
        if (target <= 0) {
            call.reject("target manquant");
            return;
        }
        if (!NotificationManagerCompat.from(getContext()).areNotificationsEnabled()) {
            call.reject("denied");
            return;
        }
        CountdownNotification.save(getContext(), target, call.getString("date", ""));
        call.resolve();
    }

    @PluginMethod
    public void stop(PluginCall call) {
        CountdownNotification.clear(getContext());
        call.resolve();
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        if (intent.getBooleanExtra(CountdownNotification.EXTRA_OPEN, false)) {
            notifyListeners("open", new JSObject(), true);
        }
    }
}
