import fs from "node:fs";

const main = "android/app/src/main";
const java = `${main}/java/com/playzenradio/pendulotron`;
for (const f of fs.readdirSync("android-native")) {
  if (f.endsWith(".java")) fs.copyFileSync(`android-native/${f}`, `${java}/${f}`);
}
fs.mkdirSync(`${main}/res/drawable`, { recursive: true });
fs.copyFileSync("android-native/ic_stat_countdown.xml", `${main}/res/drawable/ic_stat_countdown.xml`);

const path = `${main}/AndroidManifest.xml`;
let xml = fs.readFileSync(path, "utf8");
if (!xml.includes("CountdownReceiver")) {
  xml = xml
    .replace("</application>", `    <receiver android:name=".CountdownReceiver" android:exported="false">
            <intent-filter><action android:name="android.intent.action.BOOT_COMPLETED" /></intent-filter>
        </receiver>
    </application>`)
    .replace("</manifest>", `    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
</manifest>`);
  fs.writeFileSync(path, xml);
}
