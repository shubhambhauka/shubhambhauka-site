#!/usr/bin/env bash
# Creates the GitHub repo, pushes, enables Pages (Actions source) and sets the custom domain.
# Requires: gh (logged in), git. Idempotent: safe to re-run.
set -euo pipefail

REPO_NAME="${REPO_NAME:-shubhambhauka-site}"
DOMAIN="${DOMAIN:-shubhambhauka.com}"
OWNER="$(gh api user -q .login)"
REPO="$OWNER/$REPO_NAME"

cd "$(dirname "$0")/.."

[ -d .git ] || git init -b main
git add -A
git diff --cached --quiet || git commit -m "Update site"

if ! gh repo view "$REPO" >/dev/null 2>&1; then
  gh repo create "$REPO" --public --source . --remote origin --push \
    --description "Personal website of Shubham Bhauka ($DOMAIN)"
else
  git remote get-url origin >/dev/null 2>&1 || git remote add origin "https://github.com/$REPO.git"
  git push -u origin main
fi

# Enable Pages with GitHub Actions as the build source
if gh api "repos/$REPO/pages" >/dev/null 2>&1; then
  gh api -X PUT "repos/$REPO/pages" -f build_type=workflow >/dev/null
else
  gh api -X POST "repos/$REPO/pages" -f build_type=workflow >/dev/null
fi

# Custom domain (set BEFORE DNS points here, to prevent domain takeover)
gh api -X PUT "repos/$REPO/pages" -f cname="$DOMAIN" >/dev/null

# Re-run the deploy so it picks up the Pages settings
gh workflow run deploy.yml -R "$REPO" || true

echo "Repo:  https://github.com/$REPO"
echo "Pages: $(gh api "repos/$REPO/pages" -q .html_url)"
