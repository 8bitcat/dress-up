#!/usr/bin/env bash
# Driftsätter Dollhouse Runways server på egna servern hos Hetzner (samma maskin som stats.8bitcat.io), i egna containrar i /srv/dhr.
#   bash tools/server-deploy.sh            ny kod (ett par sekunders stopp, pågående visningar går vidare mot husdockor)
#   bash tools/server-deploy.sh --forsta   första gången: mappar, nycklar, backup, Caddy och DNS
# Nycklarna läses bara här och skrivs aldrig ut.
set -euo pipefail
cd "$(dirname "$0")/../server"; S="ssh -i $HOME/.ssh/hetzner_husbarometern -o BatchMode=yes root@$(cat $HOME/.secrets/dollhouserunway-server.txt)"; node bygg.mjs
if [ "${1:-}" = "--forsta" ]; then
  T=/c/Users/palss/.secrets/dollhouserunway-test.txt; [ -s "$T" ] || node -e "process.stdout.write(require('crypto').randomBytes(24).toString('hex'))" > "$T"
  tr -d '\r' < drift/uppsattning.sh | $S 'bash -s' 2>/dev/null
  tr -d '\r' < /c/Users/palss/Downloads/AuthKey_LSUKCX663J.p8 | $S 'umask 077; cat > /srv/dhr/hemligt/apns.p8; chown 10812:10812 /srv/dhr/hemligt/apns.p8; chmod 400 /srv/dhr/hemligt/apns.p8' 2>/dev/null
  tr -d '\r\n ' < "$T" | $S 'umask 077; cat > /srv/dhr/hemligt/test; chown 10811:10811 /srv/dhr/hemligt/test; chmod 400 /srv/dhr/hemligt/test' 2>/dev/null
  T="$(tr -d '\r\n ' < /c/Users/palss/.secrets/cloudflare-workers.txt)" python drift/dns.py
fi
tar cf - -C dist server.mjs push.mjs -C .. drift | $S 'tar xf - -C /srv/dhr/app --no-same-owner && chmod -R a+rX /srv/dhr/app && tr -d "\r" < /srv/dhr/app/drift/starta.sh | bash' 2>/dev/null
echo "---"; for i in 1 2 3 4 5 6; do curl -sf -m 6 https://dollhouserunway.8bitcat.io/ && break; sleep 3; done
