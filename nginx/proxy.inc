location / {
    resolver 127.0.0.11 valid=10s ipv6=off;
    set $website http://afk-autos:8080;
    proxy_pass $website;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
