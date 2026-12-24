#!/bin/bash
# Engångsuppsättning på egna servern (root). Allt ligger i /srv/dhr. Rör inget annat än en egen timer och ett eget block i Caddyfile.
set -euo pipefail
B=/srv/dhr; mkdir -p $B/{app,data,sock,psock,hemligt}; chmod 755 $B $B/sock $B/psock; chown 10811:10811 $B/data $B/sock; chown 10812:10812 $B/psock; chmod 700 $B/data; chmod 711 $B/hemligt
docker network inspect dhr-push >/dev/null 2>&1 || docker network create --opt com.docker.network.bridge.enable_icc=false dhr-push >/dev/null
cat > /etc/systemd/system/dhr-backup.service <<'S'
[Unit]
Description=Nattlig backup av Dollhouse Runways register
[Service]
Type=oneshot
ExecStart=/usr/bin/docker exec dhr node --no-warnings -e "const{DatabaseSync:D}=require('node:sqlite'),f=require('fs');f.mkdirSync('/data/backup',{recursive:true});const u='/data/backup/dhr-'+new Date().toISOString().slice(0,10)+'.db';f.rmSync(u,{force:true});new D('/data/dhr.db').exec(\"VACUUM INTO '\"+u+\"'\");for(const x of f.readdirSync('/data/backup').sort().slice(0,-14))f.rmSync('/data/backup/'+x)"
Nice=15
S
cat > /etc/systemd/system/dhr-backup.timer <<'S'
[Unit]
Description=Nattlig backup av Dollhouse Runways register
[Timer]
OnCalendar=*-*-* 02:45:00
Persistent=true
[Install]
WantedBy=timers.target
S
systemctl daemon-reload; systemctl enable --now dhr-backup.timer
if ! grep -q dollhouserunway.8bitcat.io /etc/caddy/Caddyfile; then
  cp -a /etc/caddy/Caddyfile /etc/caddy/Caddyfile.fore-dhr
  cat >> /etc/caddy/Caddyfile <<'S'

# Dollhouse Runway: rum i realtid och kompisar (egen container utan nätverk, /srv/dhr)
dollhouserunway.8bitcat.io {
	request_body {
		max_size 16KB
	}
	reverse_proxy unix//srv/dhr/sock/dhr.sock
}
S
  if caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/tmp/dhr-caddy.log 2>&1; then systemctl reload caddy; echo "caddy omladdad"; else cp -a /etc/caddy/Caddyfile.fore-dhr /etc/caddy/Caddyfile; tail -3 /tmp/dhr-caddy.log; exit 1; fi
fi
