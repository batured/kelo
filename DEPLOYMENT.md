# Deployment Guide

## Apache

1. Enable `mod_rewrite`.
2. Point the virtual host document root to the project directory.
3. Ensure `.htaccess` is allowed with `AllowOverride All`.
4. Set `uploads` and `storage` writable by the web server user.

## Nginx

Use a front-controller rewrite:

```nginx
location / {
    try_files $uri $uri/ /index.php?$query_string;
}

location ~ \.php$ {
    include fastcgi_params;
    fastcgi_pass unix:/run/php/php8.2-fpm.sock;
    fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
}

location ~* ^/uploads/.*\.php$ {
    deny all;
}
```

## Environment

Copy `.env.example` to `.env` and update:

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-domain.com
DB_HOST=127.0.0.1
DB_DATABASE=kelo_jobs
DB_USERNAME=your_user
DB_PASSWORD=your_password
```

## Cron Recommendations

Add scheduled jobs for:

- Expiring old jobs
- Sending job alerts
- Cleaning expired reset and remember tokens
- Generating revenue/user/employer reports
- Sending queued email/SMS notifications

## External Integrations

- SMTP: use Mailgun, Postmark, SES, SendGrid, or your SMTP provider.
- SMS: connect Twilio, Termii, or another gateway from a notification service class.
- Payments: add provider SDKs or direct REST calls for Stripe, PayPal, Flutterwave, and Paystack.
- Search: replace SQL search with Elasticsearch/OpenSearch when job volume grows.
- Maps: add Google Maps API key and use `latitude`/`longitude` fields already in the schema.
