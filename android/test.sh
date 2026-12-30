#!/bin/bash
# Emulator-Test: Erlaubnis-Dialog erscheint, Einheiten landen in Health Connect, Unsinn wird verworfen.
set -euo pipefail
cd "$(dirname "$0")/out"; mkdir -p test
PKG=io.github.viennaweb.ponytail.health
BT=$ANDROID_HOME/build-tools/$(ls "$ANDROID_HOME/build-tools" | grep -v -- - | sort -V | tail -1)
keytool -genkeypair -keystore t.jks -storepass testtest -alias t -keyalg RSA -keysize 2048 -dname CN=test 2>/dev/null
"$BT/apksigner" sign --ks t.jks --ks-pass pass:testtest --out test.apk ponytail-health-unsigned.apk
adb install -r test.apk
shot() { adb exec-out screencap -p > "test/$1.png"; adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1 || true; adb pull /sdcard/u.xml "test/$1.xml" >/dev/null 2>&1 || true
  echo "== $1: $(adb shell dumpsys window | grep -m1 mCurrentFocus)"; grep -o 'text="[^"]\+"' "test/$1.xml" | head -20 || true; }
open() { adb shell am start -W -a android.intent.action.VIEW -d "'$1'" "$PKG" >/dev/null; sleep 6; }
fail() { echo "::error::$1"; adb logcat -d | grep 'START u0\|Killing\|Force\|has died\|PonytailHealth\|PermissionsActivity\|OnboardingActivity\|HealthConnect[A-Z]\|FATAL' | grep -v 'WindowManager\|CoreBack\|ApkAssets\|nativeloader' | cut -c1-380 | tail -45; exit 1; }
# Tippt auf den Text und wartet, bis er da ist
tap() { for _ in 1 2 3 4 5 6 7 8; do
    adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; B=$(adb shell cat /sdcard/u.xml | grep -oP "text=\"$1\"[^>]*bounds=\"\K[^\"]+" | head -1 || true)
    [ -n "$B" ] && { read -r x1 y1 x2 y2 <<<"$(tr -c '0-9\n' ' ' <<<"$B" | xargs)"; adb shell input tap $(((x1 + x2) / 2)) $(((y1 + y2) / 2)); sleep 3; return; }; sleep 2
  done; shot "fehlt"; fail "Knopf fehlt: $1"; }
# Kurz nach dem ersten Start beendet Android die Health-Connect-Oberfläche einmal selbst
# (ActivityManager: "Killing … change com.google.android.healthconnect.controller") und damit auch den Dialog.
sleep 60
adb shell settings put global hide_error_dialogs 1  # der Startbildschirm des Emulators hängt manchmal
adb shell am force-stop com.google.android.apps.nexuslauncher
NOW=$(($(date +%s) * 1000)); D=86400000
adb shell am start -W -n $PKG/.MainActivity >/dev/null; sleep 5; shot 1-start
adb logcat -c; open "ponytail://health?s=abc0,$((NOW - 7200000)),25,home"; shot 2-erlaubnis
tap "Get started"; shot 3-erlaubnis; tap "Allow all"; tap "Allow"; sleep 4
adb logcat -d -s PonytailHealth | grep -q 'geschrieben: 1$' || { shot 4-danach; fail "Nach dem Erlauben wurde nichts geschrieben"; }
adb logcat -c
open "ponytail://health?s=abc1,$((NOW - 3600000)),25,home;abc2,$((NOW - D)),40,gym;abc3,$((NOW - 2 * D)),13,relax;abc4,$((NOW - 3 * D)),19,cardio;abc5,$((NOW - 4 * D)),20,yoga;zukunft,$((NOW + D)),20,home;kaputt,x"
adb logcat -d -s PonytailHealth | tee test/log.txt
grep -q 'geschrieben: 5$' test/log.txt || fail "5 Einheiten erwartet: $(tail -3 test/log.txt | tr '\n' ' ')"
adb logcat -c; open "ponytail://health?s=abc1,$((NOW - 3600000)),25,home"
adb logcat -d -s PonytailHealth | grep -q 'geschrieben: 1$' || fail "Erneutes Senden schlägt fehl"
adb shell am start -W -a android.health.connect.action.HEALTH_HOME_SETTINGS >/dev/null; sleep 5; shot 5-health-connect
adb logcat -c; adb shell am start -W -n $PKG/.MainActivity >/dev/null; sleep 5; shot 6-fertig
grep -q "eingetragen: 6 Einheiten" test/6-fertig.xml || fail "6 Einheiten in Health Connect erwartet"
tap "Ponytail öffnen"; adb logcat -d | grep 'START u0.*https://viennaweb.github.io' || fail "Ponytail wird nicht geöffnet"
adb uninstall $PKG >/dev/null; adb install ../ponytail-health.apk  # das ausgelieferte, signierte APK
echo "::notice::Erlaubnis, Eintragen in Health Connect und erneutes Senden funktionieren"
