#!/bin/bash
# Baut android/out/ponytail-health-unsigned.apk mit den SDK-Werkzeugen, ohne Gradle.
# Braucht ANDROID_HOME mit build-tools und platforms/android-35 (oder neuer).
set -euo pipefail
cd "$(dirname "$0")"
BT=$ANDROID_HOME/build-tools/$(ls "$ANDROID_HOME/build-tools" | grep -v -- - | sort -V | tail -1)
JAR=$ANDROID_HOME/platforms/android-35/android.jar
rm -rf out && mkdir -p out/classes
"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link -I "$JAR" --manifest AndroidManifest.xml -o out/app.apk out/res.zip
javac --release 17 -encoding UTF-8 -cp "$JAR" -d out/classes $(find src -name '*.java')
"$BT/d8" --release --min-api 34 --lib "$JAR" --output out $(find out/classes -name '*.class')
(cd out && zip -q app.apk classes.dex)
"$BT/zipalign" -f 4 out/app.apk out/ponytail-health-unsigned.apk
