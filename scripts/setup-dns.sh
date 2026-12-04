#!/usr/bin/env bash
# Points shubhambhauka.com at GitHub Pages using the Hostinger DNS API.
# Requires: HOSTINGER_API_TOKEN in env (or .env), curl, jq, gh (for username).
# Backs up the zone first, replaces only @/www A/AAAA/CNAME records, keeps MX/TXT/everything else.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .env ] && set -a && . ./.env && set +a
: "${HOSTINGER_API_TOKEN:?Set HOSTINGER_API_TOKEN (Hostinger hPanel → Account → API)}"

DOMAIN="${DOMAIN:-shubhambhauka.com}"
GH_USER="$(gh api user -q .login | tr '[:upper:]' '[:lower:]')"
API="https://developers.hostinger.com/api/dns/v1/zones/$DOMAIN"
AUTH=(-H "Authorization: Bearer $HOSTINGER_API_TOKEN" -H "Content-Type: application/json" -H "Accept: application/json")

mkdir -p backups
STAMP="$(date +%Y%m%d-%H%M%S)"
curl -fsS "${AUTH[@]}" "$API" > "backups/dns-$DOMAIN-$STAMP.json"
echo "Backed up zone to backups/dns-$DOMAIN-$STAMP.json"

# 1. Delete conflicting @ / www A, AAAA, CNAME records (only those).
DEL=$(jq -c '{filters: [ .[] | select((.name=="@" or .name=="www") and (.type=="A" or .type=="AAAA" or .type=="CNAME")) | {name, type} ]}' "backups/dns-$DOMAIN-$STAMP.json")
if [ "$(echo "$DEL" | jq '.filters | length')" -gt 0 ]; then
  curl -fsS -X DELETE "${AUTH[@]}" "$API" -d "$DEL" >/dev/null
  echo "Removed: $(echo "$DEL" | jq -c .filters)"
fi

# 2. Add GitHub Pages records (append, do not overwrite the rest of the zone).
BODY=$(jq -n --arg gh "$GH_USER.github.io." '{
  overwrite: false,
  zone: [
    {name: "@", type: "A", ttl: 3600, records: [
      {content: "185.199.108.153"}, {content: "185.199.109.153"},
      {content: "185.199.110.153"}, {content: "185.199.111.153"}]},
    {name: "@", type: "AAAA", ttl: 3600, records: [
      {content: "2606:50c0:8000::153"}, {content: "2606:50c0:8001::153"},
      {content: "2606:50c0:8002::153"}, {content: "2606:50c0:8003::153"}]},
    {name: "www", type: "CNAME", ttl: 3600, records: [{content: $gh}]}
  ]}')

curl -fsS -X POST "${AUTH[@]}" "$API/validate" -d "$BODY" >/dev/null && echo "Validated."
curl -fsS -X PUT "${AUTH[@]}" "$API" -d "$BODY" >/dev/null
echo "DNS updated. @ → GitHub Pages IPs, www → $GH_USER.github.io"
