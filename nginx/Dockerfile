FROM neilpang/acme.sh:3.1.2 AS acme
FROM nginx:stable-alpine

RUN apk add --no-cache curl openssl flock \
    && rm /etc/nginx/conf.d/default.conf \
    && mkdir -p /etc/afk-cron /var/lib/acme-webroot/.well-known/acme-challenge \
    && printf '%s\n' '17 * * * * /usr/local/bin/certificate maintain >> /proc/1/fd/1 2>> /proc/1/fd/2' > /etc/afk-cron/root

COPY --from=acme /acmebin/acme.sh /acmebin/acme.sh
COPY http.conf /etc/nginx/conf.d/http.conf
COPY https.conf proxy.inc /etc/nginx/
COPY --chmod=755 certificate.sh /usr/local/bin/certificate

ENTRYPOINT ["/usr/local/bin/certificate", "start"]
CMD ["nginx", "-g", "daemon off;"]
