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
fail() { echo "::error::$1"; adb logcat -d | grep -i 'ponytail\|AndroidRuntime\|healthconnect' | tail -40; exit 1; }
NOW=$(($(date +%s) * 1000)); D=86400000
adb shell am start -W -n $PKG/.MainActivity >/dev/null; sleep 5; shot 1-start
open "ponytail://health?s=abc1,$((NOW - 3600000)),25,home"; shot 2-erlaubnis
grep -q 'healthconnect\|permissioncontroller' test/2-erlaubnis.xml || fail "Erlaubnis-Dialog fehlt"
adb shell am force-stop $PKG; adb shell pm grant $PKG android.permission.health.WRITE_EXERCISE; adb logcat -c
open "ponytail://health?s=abc1,$((NOW - 3600000)),25,home;abc2,$((NOW - D)),40,gym;abc3,$((NOW - 2 * D)),13,relax;zukunft,$((NOW + D)),20,home;kaputt,x"
adb logcat -d -s PonytailHealth | tee test/log.txt
grep -q 'geschrieben: 3$' test/log.txt || fail "3 Einheiten erwartet: $(tail -3 test/log.txt | tr '\n' ' ')"
adb logcat -c; open "ponytail://health?s=abc1,$((NOW - 3600000)),25,home"
adb logcat -d -s PonytailHealth | grep -q 'geschrieben: 1$' || fail "Erneutes Senden schlägt fehl"
adb shell am start -W -a android.health.connect.action.HEALTH_HOME_SETTINGS >/dev/null; sleep 5; shot 3-health-connect
echo "::notice::Health Connect hat 3 Einheiten angenommen, erneutes Senden geht"
