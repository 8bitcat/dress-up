#!/bin/bash
# (Åter)skapar containrarna. dhr har inget nätverk: Caddy når den via /srv/dhr/sock. dhr-push når Apple men varken databasen eller spelarna.
set -euo pipefail
B=/srv/dhr; G="--restart unless-stopped --read-only --cap-drop ALL --security-opt no-new-privileges --pids-limit 80 --log-opt max-size=5m --log-opt max-file=2 -e NODE_NO_WARNINGS=1"
docker rm -f dhr dhr-push >/dev/null 2>&1 || true
docker run -d --name dhr-push $G --network dhr-push --user 10812:10812 --memory 96m --memory-swap 96m --cpus 0.2 -e SOCK=/sock/push.sock -e NYCKELFIL=/run/apns -e TEAM_ID=GYTVJ3CTBJ -e APNS_KEY_ID=LSUKCX663J -e TOPIC=io.eightbitcat.dollhouserunway \
  --mount type=bind,src=$B/app,dst=/app,readonly --mount type=bind,src=$B/psock,dst=/sock --mount type=bind,src=$B/hemligt/apns.p8,dst=/run/apns,readonly node:24-alpine node /app/push.mjs >/dev/null
docker run -d --name dhr $G --network none --user 10811:10811 --memory 384m --memory-swap 384m --cpus 0.5 -e SOCK=/sock/dhr.sock -e PUSHSOCK=/psock/push.sock -e DATA=/data -e TEST_NYCKEL_FIL=/run/test \
  --mount type=bind,src=$B/app,dst=/app,readonly --mount type=bind,src=$B/data,dst=/data --mount type=bind,src=$B/sock,dst=/sock --mount type=bind,src=$B/psock,dst=/psock --mount type=bind,src=$B/hemligt/test,dst=/run/test,readonly node:24-alpine node /app/server.mjs >/dev/null
for i in 1 2 3 4 5 6 7 8; do curl -sf --unix-socket $B/sock/dhr.sock http://x/ && exit 0; sleep 1; done; docker logs --tail 20 dhr; exit 1
