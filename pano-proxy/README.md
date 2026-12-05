# pano.silitlabs.com

A Vercel project with no pages of its own: every request to pano.silitlabs.com is passed on to
Silit Pano, the Cloudflare Worker at pano.fonistan.com. Only `robots.txt` is answered here, with
the same rule the Worker gives (no indexing).
