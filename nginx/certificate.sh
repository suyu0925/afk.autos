#!/bin/sh
set -eu

state=/var/lib/afk-tls
https_config=/etc/nginx/conf.d/https.conf
nginx_pid=/var/run/nginx.pid

acme() {
    AUTO_UPGRADE=0 /acmebin/acme.sh --home /acmebin --config-home "$state/acme" "$@"
}

enable_https() {
    if [ -f "$https_config" ]; then
        nginx -t
        return
    fi

    cp /etc/nginx/https.conf "$https_config"
    if nginx -t; then
        return 0
    fi

    rm -f "$https_config"
    return 1
}

maintain_certificate() {
    exec 9>/run/afk-certificate.lock
    flock -n 9 || return 0

    if [ ! -f "$https_config" ]; then
        issue_status=0
        acme --issue --server letsencrypt --domain afk.autos --keylength ec-256 \
            --webroot /var/lib/acme-webroot || issue_status=$?
        [ "$issue_status" -eq 0 ] || [ "$issue_status" -eq 2 ] || return "$issue_status"

        acme --install-cert --domain afk.autos --ecc \
            --key-file "$state/privkey.pem" --fullchain-file "$state/fullchain.pem" \
            --reloadcmd '/usr/local/bin/certificate reload'
        return
    fi

    acme --cron
}

start() {
    rm -f "$https_config" "$nginx_pid"
    if [ -s "$state/fullchain.pem" ] && [ -s "$state/privkey.pem" ]; then
        enable_https || echo 'Could not load the saved TLS certificate. Starting with HTTP.' >&2
    fi

    crond -c /etc/afk-cron
    (
        until [ -s "$nginx_pid" ]; do
            sleep 1
        done
        maintain_certificate
    ) &
    exec "$@"
}

command=$1
shift
case "$command" in
    start) start "$@" ;;
    maintain) maintain_certificate ;;
    reload) enable_https && nginx -s reload ;;
    *) exit 64 ;;
esac
