#!/usr/bin/env bash
# Pushar till 8bitcat/dress-up med 8bitcat-kontots gh-token, utan att byta aktivt gh-konto (andra sessioner
# använder carlpalsson). Token ligger bara i miljön, aldrig i kommandoraden (den syns i processlistan).
#   bash tools/push.sh [git push-argument]
cd "$(dirname "$0")/.."
DHR_T=$(gh auth token -u 8bitcat) || exit 1; export DHR_T
git -c credential.helper= -c 'credential.helper=!f() { echo username=x-access-token; echo "password=$DHR_T"; }; f' push -q "${@:-origin}"
