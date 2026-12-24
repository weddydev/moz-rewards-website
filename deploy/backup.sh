#!/bin/sh
# Every night: a copy of the database and the pictures, encrypted, kept for 30 days, then sent to a second place.
# crontab: 15 3 * * * cd /srv/website && ./backup.sh      Needs BACKUP_PASSPHRASE, and BACKUP_REMOTE for rclone (for example drive:moz-website).
set -eu
. ./.env
: "${BACKUP_PASSPHRASE:?set it in .env}"
export BACKUP_PASSPHRASE
mkdir -p backups && chmod 700 backups
stamp=$(date +%F)
seal() { openssl enc -aes-256-cbc -pbkdf2 -salt -pass env:BACKUP_PASSPHRASE; }
docker compose exec -T database pg_dump -U website -Fc website > backups/db.tmp && seal < backups/db.tmp > "backups/$stamp.dump.enc" && rm backups/db.tmp
docker compose exec -T web tar -C /data -cf - media > backups/media.tmp && seal < backups/media.tmp > "backups/$stamp.media.enc" && rm backups/media.tmp
find backups -name '*.enc' -mtime +30 -delete
if [ -n "${BACKUP_REMOTE:-}" ]; then rclone copy backups "$BACKUP_REMOTE"; fi
# To restore: openssl enc -d -aes-256-cbc -pbkdf2 -pass env:BACKUP_PASSPHRASE -in backups/<day>.dump.enc | docker compose exec -T database pg_restore -U website -d website --clean --if-exists
