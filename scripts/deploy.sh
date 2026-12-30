#!/usr/bin/env bash
# Build the site and upload it to the web server.
#   scripts/deploy.sh --dry-run   show what would change, upload nothing
#   scripts/deploy.sh             back up the live site, then upload
# email_config.php (the mail password) lives only on the server and is never touched.
set -euo pipefail

HOST="${DEPLOY_HOST:-ubuntu@13.52.142.213}"
KEY="${DEPLOY_KEY:-$HOME/.ssh/anthonybo_portfolio.pem}"
ROOT="/var/www/anthonybo.com"
SSH="ssh -i $KEY -o BatchMode=yes"

cd "$(dirname "$0")/.."
DRY=""; [[ "${1:-}" == "--dry-run" ]] && DRY="--dry-run"

# Refresh the commit feed, the 30-day count and the UPDATED date from local git history.
node scripts/collect-activity.mjs
npx astro build

if [[ -z "$DRY" ]]; then
  stamp=$(date +%Y%m%d-%H%M%S)
  echo "Backing up $ROOT to ~/site-backups/anthonybo.com-$stamp.tgz"
  $SSH "$HOST" "mkdir -p ~/site-backups && sudo tar -czf ~/site-backups/anthonybo.com-$stamp.tgz -C /var/www anthonybo.com && ls -1t ~/site-backups/anthonybo.com-*.tgz | tail -n +6 | xargs -r rm --"
fi

rsync -rlz --delete --itemize-changes $DRY \
  --exclude email_config.php --exclude .well-known/ \
  --rsync-path="sudo rsync" -e "$SSH" \
  dist/ "$HOST:$ROOT/"

[[ -n "$DRY" ]] && echo "Dry run only; nothing was uploaded." || echo "Deployed to https://anthonybo.com"
