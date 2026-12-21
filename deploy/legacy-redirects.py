"""Generate redirect-only virtual hosts using the existing Certbot certificates."""
from pathlib import Path
import sys

groups = {
    'azora-products': {
        'azoralabs.org': '/',
        'azoraengine.org': '/engine',
        'azorastudio.org': '/studio',
    },
    'azoralang.org': {
        'azoralang.org': '/lang',
        'book.azoralang.org': '/lang-book',
        'docs.azoralang.org': '/docs',
        'code.azoralang.org': '/playground',
    },
    'book.azoraengine.org': {'book.azoraengine.org': '/engine-book'},
}


def virtual_host(domain, route):
    names = domain + ' www.' + domain if domain.count('.') == 1 else domain
    special = ''
    if domain == 'azoralabs.org':
        special = """    location ~ ^/donate/?$ { return 301 https://azora.dev/donate$is_args$args; }
    location ~ ^/community/?$ { return 301 https://azora.dev/forum$is_args$args; }
"""
    if domain == 'azorastudio.org':
        special = """    location ^~ /downloads/ { return 301 https://azora.dev$request_uri; }
"""
    return f"""server {{
    listen 80;
    listen [::]:80;
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name {names};

    ssl_certificate /etc/letsencrypt/live/{domain}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/{domain}/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

{special}    location / {{ return 301 https://azora.dev{route}$is_args$args; }}
}}
"""


if __name__ == '__main__':
    target = Path(sys.argv[1])
    target.mkdir(exist_ok=True)
    for name, hosts in groups.items():
        (target / name).write_text('\n'.join(virtual_host(*host) for host in hosts.items()))
