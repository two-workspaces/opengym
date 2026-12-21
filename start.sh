#!/bin/sh
set -eu
export DATA_DIR=/data PORT=3000 PASSWORD_LOGIN=1 INVITE_ONLY=1 FIRST_USER_ADMIN=0 ALLOW_GUEST=0 COACH_DISABLED=1 TRUST_PROXY=1
mkdir -p /data
chown node:node /data
chmod 700 /data
cd /app
su-exec node node bootstrap.mjs
unset ADMIN_PASSWORD
exec su-exec node node server.js
