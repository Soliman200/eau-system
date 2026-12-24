#!/bin/bash
# Rebuild the EAU Android APK from the current web bundle.
set -e
BT=/workspace/eau/sdk/android-14
AJ=/workspace/eau/sdk/android-34/android.jar
APP=/workspace/eau/app
AND=/workspace/eau/android
OUT=${1:-/downloads/eau-system-v1.0.apk}

cd "$APP"
npx vite build --config vite.config.app.js >/dev/null
python3 - <<'PY'
p='/workspace/eau/app/dist-app/index.html'
s=open(p).read()
s=s.replace('<script type="module" crossorigin src="./app.js"></script>','<script defer src="./app.js"></script>')
s=s.replace('<link rel="stylesheet" crossorigin href="./app.css">','<link rel="stylesheet" href="./app.css">')
open(p,'w').write(s)
PY

cd "$AND"
rm -rf assets/www && mkdir -p assets/www
cp -r "$APP"/dist-app/. assets/www/

rm -f compiled.zip base.apk aligned.apk
$BT/aapt2 compile --dir res -o compiled.zip
$BT/aapt2 link -o base.apk -I "$AJ" --manifest AndroidManifest.xml -A assets --java gen --auto-add-overlay compiled.zip
rm -rf classes dexout && mkdir -p classes dexout
java -jar /workspace/eau/ecj.jar -1.8 -nowarn -cp "$AJ" -d classes java/com/elnour/eau/MainActivity.java gen/com/elnour/eau/R.java
$BT/d8 --lib "$AJ" --min-api 21 --output dexout $(find classes -name '*.class')
(cd dexout && zip -q ../base.apk classes.dex)
$BT/zipalign -f -p 4 base.apk aligned.apk
PW=$(cat "$AND/.pw")
$BT/apksigner sign --ks "$AND/keystore/eau.keystore" --ks-key-alias eau --ks-pass "pass:$PW" --key-pass "pass:$PW" --out "$OUT" aligned.apk
$BT/apksigner verify "$OUT" && echo "SIGNED OK -> $OUT ($(stat -c%s "$OUT") bytes)"
