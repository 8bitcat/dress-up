#!/usr/bin/env bash
# Kopierar spelets kod till balansagenten. Kör sedan där: node agent.mjs dollhouserunway --fron 3 --samtidigt 2 && node krav.mjs dollhouserunway
cd "$(dirname "$0")/.." && K=../balansagenten/kopior/dollhouserunway && mkdir -p $K && rm -rf $K/js && cp -r spel/js $K/js && echo '{"type":"module"}' > $K/package.json && echo kopierat
