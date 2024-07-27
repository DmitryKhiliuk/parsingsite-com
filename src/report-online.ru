server {

    server_name api.report-online.ru www.api.report-online.ru;

    location /static/ {
        root /home/sammy/marketplace_analytics_backend_2;
    }

    location / {
        include proxy_params;
        proxy_pass http://unix:/run/gunicorn.sock;  # Здесь указывайте нужный адрес Django приложения
    }


    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/www.report-online.ru/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/www.report-online.ru/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot

}

server {

    server_name report-online.ru www.report-online.ru;
    root /var/www/report-online.ru;
    index index.html index.xml index.nginx-debian.html;

    location / {
       try_files $uri $uri/ /index.html;

}

    listen [::]:443 ssl ipv6only=on; # managed by Certbot
    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/www.report-online.ru/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/www.report-online.ru/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot



}


server {
    if ($host = report-online.ru) {
        return 301 https://$host$request_uri;
    } # managed by Certbot


    if ($host = www.report-online.ru) {
        return 301 https://$host$request_uri;
    } # managed by Certbot


    listen 80;
    listen [::]:80;

    server_name report-online.ru www.report-online.ru;
    return 404; # managed by Certbot




}server {
    if ($host = api.report-online.ru) {
        return 301 https://$host$request_uri;
    } # managed by Certbot



    server_name api.report-online.ru www.api.report-online.ru;
    listen 80;
    return 404; # managed by Certbot


}