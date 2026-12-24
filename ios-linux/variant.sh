# Varianten för bygget i WSL (kopierat från heroes-tycoon/ios-linux 2026-12-20, som kom från mobilfabriken).
# Dollhouse Runway: Dress Up har bara en variant.
#   . ios-linux/variant.sh [dollhouse]     sätter VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
# APPNAMN = SwiftPM-produkten (körbara filen, modulen, ~/xt/<APPNAMN>, ~/xt/ut-<APPNAMN>/<APPNAMN>.ipa).
# APPID = appens Apple ID i App Store Connect.
VARIANT=${1:-dollhouse}
case "$VARIANT" in
  dollhouse) APPNAMN=DollhouseRunway; BUNDLE=io.eightbitcat.dollhouserunway; APPID=6851697766; NAMN="Dollhouse Runway"; SCHEMA=dollhouserunway ;;
  *) echo "okänd variant «$VARIANT» (dollhouse)" >&2; return 1 2>/dev/null || exit 1 ;;
esac
export VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
