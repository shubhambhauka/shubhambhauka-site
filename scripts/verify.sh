#!/usr/bin/env bash
# Checks DNS, HTTPS, redirects and key pages. Optionally enables HTTPS enforcement.
set -uo pipefail
DOMAIN="${DOMAIN:-shubhambhauka.com}"
REPO_NAME="${REPO_NAME:-shubhambhauka-site}"
REPO="$(gh api user -q .login)/$REPO_NAME"

echo "== DNS (via Cloudflare DoH) =="
curl -fsS -H 'accept: application/dns-json' "https://cloudflare-dns.com/dns-query?name=$DOMAIN&type=A" | jq -r '.Answer[]?.data'
curl -fsS -H 'accept: application/dns-json' "https://cloudflare-dns.com/dns-query?name=www.$DOMAIN&type=CNAME" | jq -r '.Answer[]?.data'

echo "== Pages status =="
gh api "repos/$REPO/pages" -q '{status, cname, https_enforced, cert: .https_certificate.state}'

echo "== Latest deploy run =="
gh run list -R "$REPO" -w deploy.yml -L 1

echo "== HTTP checks =="
for u in "https://$DOMAIN/" "https://$DOMAIN/contact/" "https://$DOMAIN/links/" "https://www.$DOMAIN/" "http://$DOMAIN/"; do
  printf '%-40s ' "$u"; curl -sS -o /dev/null -w '%{http_code} → %{url_effective}\n' -L "$u"
done

if [ "${ENFORCE_HTTPS:-0}" = "1" ]; then
  gh api -X PUT "repos/$REPO/pages" -F https_enforced=true && echo "HTTPS enforced."
fi
