#!/bin/sh
# يبني ملفات الموقع من المصادر في مجلد site/
set -e
cd "$(dirname "$0")"
V=$(grep -o "VERSION = '[0-9.]*'" src/core.js | head -1 | grep -o "[0-9.]*")
B="$V.$(date +%y%m%d%H%M)"
{ echo "/* رصيد — النواة المشتركة (ملف مُولَّد، لا تعدّله) */"; cat src/core.js src/demo.js src/firebase.js; } > site/portal-core.js
{ echo "/* رصيد — منصة متابعة السلوك · الواجهة (ملف مُولَّد من src/ui) */"; echo "(function () {"; echo "'use strict';"; cat src/ui/*.js; echo "})();"; } > site/app.js
sed "s/__VERSION__/$B/g" src/sw.js > site/sw.js
sed -i "s/?v=[^\"]*\"/?v=$B\"/g; s/__VERSION__/$B/g" site/index.html
node tools_rules.js site/database.rules.json
node --check site/app.js && node --check site/portal-core.js && echo "build $B ok"
