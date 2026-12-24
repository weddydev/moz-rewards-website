#!/bin/sh
# Every night: a copy of the database and the pictures, encrypted, kept for 30 days, then sent to a second place.
# crontab: 15 3 * * * cd /srv/moz-website && ./backup.sh      Needs BACKUP_PASSPHRASE, and BACKUP_REMOTE for rclone (for example drive:moz-website).
# Stops at the first problem with an error, and never leaves half a backup under a finished name.
set -eu
umask 077
. ./server.env
: "${BACKUP_PASSPHRASE:?set it in server.env}"
export BACKUP_PASSPHRASE
mkdir -p backups
trap 'rm -f backups/db.tmp backups/media.tmp backups/sealed.tmp' EXIT
stamp=$(date +%F)
seal() {
  openssl enc -aes-256-cbc -pbkdf2 -salt -pass env:BACKUP_PASSPHRASE < "$1" > backups/sealed.tmp
  mv backups/sealed.tmp "$2"
}
docker compose --env-file server.env exec -T database pg_dump -U website -Fc website > backups/db.tmp
seal backups/db.tmp "backups/$stamp.dump.enc"
docker compose --env-file server.env exec -T web tar -C /data -cf - media > backups/media.tmp
seal backups/media.tmp "backups/$stamp.media.enc"
find backups -name '*.enc' -mtime +30 -delete
if [ -n "${BACKUP_REMOTE:-}" ]; then rclone copy backups "$BACKUP_REMOTE"; fi

# To restore, with BACKUP_PASSPHRASE exported:
#   openssl enc -d -aes-256-cbc -pbkdf2 -pass env:BACKUP_PASSPHRASE -in backups/<day>.dump.enc | docker compose --env-file server.env exec -T database pg_restore -U website -d website --clean --if-exists
#   openssl enc -d -aes-256-cbc -pbkdf2 -pass env:BACKUP_PASSPHRASE -in backups/<day>.media.enc | docker compose --env-file server.env exec -T web tar -C /data -xf -
