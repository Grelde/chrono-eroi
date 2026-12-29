# Prova temporanea su emulatore: widget, ponte col gioco e notifica.
set -x
P=io.github.grelde.chronoeroi
mkdir -p prova
fail(){ echo "::error::$1"; adb exec-out screencap -p > prova/errore.png; adb logcat -d | grep -iE 'AndroidRuntime|Capacitor|AppWidget' | tail -15 | tr '\n' ' ' | sed 's/^/::error::/'; echo; exit 1; }
adb root; sleep 3
adb install app/mobile/android/app/build/outputs/apk/debug/app-debug.apk || fail "installazione"
adb shell pm grant $P android.permission.POST_NOTIFICATIONS
adb shell am start -W -n $P/.MainActivity; sleep 25
PID=$(adb shell pidof $P | tr -d '\r'); [ -n "$PID" ] || fail "app chiusa all'avvio"
adb forward tcp:9222 localabstract:webview_devtools_remote_$PID
node app/mobile/native/cdp.js "const k=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');const days={};for(let i=1;i<6;i++){const y=new Date();y.setDate(y.getDate()-i);days[k(y)]=1}localStorage.setItem('chrono3',JSON.stringify({cur:'c1',chars:{c1:{_id:'c1',nome:'Prova',intro:true,briefed:true,days,les:{},seen:{}}},del:{}}));setTimeout(()=>location.reload(),100);'ok'" || fail "collegamento al gioco"
sleep 25
adb shell cat /data/data/$P/shared_prefs/streak.xml | tee prova/streak.xml
grep -q '>Prova<' prova/streak.xml || fail "il gioco non ha passato la serie alla parte Android"
adb shell dumpsys alarm | grep -q "$P" || fail "promemoria non pianificato"
node app/mobile/native/cdp.js "Capacitor.Plugins.Streak.pin().then(r=>JSON.stringify(r))" || fail "richiesta del widget"
sleep 6
adb shell uiautomator dump /sdcard/u.xml; adb pull /sdcard/u.xml prova/pin.xml
XY=$(python3 - <<'PY'
import re
for m in re.finditer(r'<node [^>]*>',open('prova/pin.xml').read()):
    t=re.search(r' text="([^"]*)"',m[0]).group(1).lower()
    if t.startswith('add') and ('automatically' in t or 'home' in t):
        a,b,c,d=map(int,re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',m[0]).groups());print((a+c)//2,(b+d)//2);break
PY
)
[ -n "$XY" ] || fail "finestra di aggiunta del widget non trovata: $(grep -oE 'text="[^"]+"' prova/pin.xml | tr '\n' ' ')"
adb shell input tap $XY; sleep 4
adb shell input keyevent HOME; sleep 6
adb exec-out screencap -p > prova/home.png
adb shell uiautomator dump /sdcard/u.xml; adb pull /sdcard/u.xml prova/home.xml
T=$(grep -oE 'text="[^"]+"' prova/home.xml | tr '\n' ' '); echo "::notice::Home: $T"
echo "$T" | grep -q 'giorni di serie' || fail "il widget non mostra la serie: $T"
adb shell am broadcast -a $P.REMIND -n $P/.StreakReminder; sleep 5
adb shell dumpsys notification --noredact | grep -E 'android.(title|text)=' | tee prova/notifica.txt
grep -q 'serie' prova/notifica.txt || fail "notifica non arrivata"
echo "::notice::Notifica: $(tr -s ' \n' ' ' < prova/notifica.txt)"
adb shell cmd statusbar expand-notifications; sleep 3; adb exec-out screencap -p > prova/notifiche.png
echo "::notice::PROVA RIUSCITA"
