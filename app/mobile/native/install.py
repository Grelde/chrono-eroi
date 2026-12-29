#!/usr/bin/env python3
# Aggiunge widget e promemoria della serie al progetto Android creato da «cap add android».
import pathlib, shutil

here = pathlib.Path(__file__).resolve().parent
main = here.parent / "android/app/src/main"
java = main / "java/io/github/grelde/chronoeroi"
java.mkdir(parents=True, exist_ok=True)
for f in (here / "java").glob("*.java"):
    shutil.copy(f, java / f.name)
shutil.copytree(here / "res", main / "res", dirs_exist_ok=True)

def insert(path, marker, text):
    s = path.read_text()
    if marker not in s:
        raise SystemExit(f"{path}: manca {marker}")
    path.write_text(s.replace(marker, text + marker, 1))

insert(main / "res/values/strings.xml", "</resources>",
       '    <string name="streak_widget_description">La tua serie di giorni</string>\n')
insert(main / "AndroidManifest.xml", "</application>", """
        <receiver android:name=".StreakWidget" android:exported="true" android:label="Serie Chrono Eroi">
            <intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE"/></intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/streak_widget_info"/>
        </receiver>
        <receiver android:name=".StreakReminder" android:exported="false">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED"/>
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED"/>
                <action android:name="android.intent.action.TIME_SET"/>
                <action android:name="android.intent.action.TIMEZONE_CHANGED"/>
            </intent-filter>
        </receiver>
""")
insert(main / "AndroidManifest.xml", "</manifest>", """
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>
    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED"/>
""")
print("Widget e promemoria della serie aggiunti")
