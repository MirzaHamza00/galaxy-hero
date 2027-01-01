#!/usr/bin/env bash
# Creates and configures the Android project for Galaxy Hero.
# Usage: scripts/setup-android.sh <versionCode> <versionName> <admobAppId>
set -euo pipefail
VCODE="$1"; VNAME="$2"; ADMOB_APP_ID="$3"
npx cap add android
sed -i -E 's/minSdkVersion = [0-9]+/minSdkVersion = 24/; s/compileSdkVersion = [0-9]+/compileSdkVersion = 36/; s/targetSdkVersion = [0-9]+/targetSdkVersion = 36/' android/variables.gradle
echo "android.suppressUnsupportedCompileSdk=36" >> android/gradle.properties
sed -i 's#<activity#<activity android:screenOrientation="portrait"#' android/app/src/main/AndroidManifest.xml
# AdMob app id (required, or the app closes on start)
sed -i "s#<activity#<meta-data android:name=\"com.google.android.gms.ads.APPLICATION_ID\" android:value=\"${ADMOB_APP_ID}\"/>\n        <activity#" android/app/src/main/AndroidManifest.xml
# vibration, and the small icon of the gift reminder
grep -q 'android.permission.VIBRATE' android/app/src/main/AndroidManifest.xml || sed -i 's#</manifest>#    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>#' android/app/src/main/AndroidManifest.xml
cp android-res/ic_stat_hero.xml android/app/src/main/res/drawable/
sed -i -E "s/versionCode [0-9]+/versionCode ${VCODE}/; s/versionName \"[^\"]*\"/versionName \"${VNAME}\"/" android/app/build.gradle
npx capacitor-assets generate --android --iconBackgroundColor "#1B1248" --splashBackgroundColor "#3B2C85" --splashBackgroundColorDark "#3B2C85"
npx cap sync android
chmod +x android/gradlew
