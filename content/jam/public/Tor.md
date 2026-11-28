---
date: 2026-10-13T18:30:00+02:00
aliases: [Onion Services]
tags: [geek/sysad]
description: Notes on Tor and Onion Services.
---
Tor and Onion addresses are one of those things that I feel like I have known about since forever. Still, I never *really* understood how the [Tor Project](https://torproject.org) worked, both organisationally and technically.

It is thanks to <cite>[Avoiding the Internet Achilles' heel: locking the web open with Onion Services](https://luma.com/s64zolbc)</cite> at the [Internet Archive Europe](https://internetarchive.eu) that I met some of the main maintainers of Tor software and I had a deeper understanding.

I casually chatted with Silvio and Gus after the presentation, and I discovered that they were coming to Rotterdam for their yearly employee get-together! Inevitably, I invited them to host a workshop at XPUB, and they did!^[See [the event page on the XPUB Calendar](https://pzwiki.wdka.nl/mediadesign/Calendars:XPUB/XPUB_Calendar/13-10-2026_-Event_3 'Calendars:XPUB/XPUB Calendar/13-10-2026 -Event 3')]

https://pan.rent/@tommi/117424518467912038

It went very well, and it was incredibly interesting. A perfect and complementary continuation of Thursday’s talk at the Internet Archive Europe.

At the end of the presentation, we played a bit with Onion Services, first using [OnionShare](https://onionshare.org/ 'File-sharing application over the Tor network'), then I made some on-the fly experiments.

## <q>Onionize</q> a website

Guided by Gus, who was sitting next to me, I tried to deploy my website as an Onion website.

Install *The* Onion Routing:

```zsh
sudo apt install tor
```

Change the configuration file:

```zsh
sudo nvim /etc/tor/torrc
## Uncomment the following lines and change localhost port
# HiddenServiceDir /var/lib/tor/hidden_service/
# HiddenServicePort 80 127.0.0.1:9898
```

Find the automatically generated `.onion` hostname:

```zsh
sudo cat /var/lib/tor/hidden_service/hostname
```

Edit `/etc/caddy/Caddyfile`:^[I skimmed [this guide](https://anubizhost.com/en/hidden-service-caddy-tls-setup 'Caddy Web Server for Tor Hidden Services - Simpler Configuration') as a reference.]

```Caddyfile
tommi.space {
	header Onion-Location http://sgzx2nsl5e62npnw25oyqrym5fdz42jaklpxjcbwruc2igqymkh6uhyd.onion

	root * /var/www/tommi.space
	file_server
}

:9898 {
	bind 127.0.0.1
	root * /var/www/tommi.space
	file_server

	header {
		-Server
		-X-Powered-By
		X-Robots-Tag "noindex, nofollow"
	}

	log {
		output file /var/log/caddy/access.log
		format json
	}

	encode gzip
}
```

#TODO:

- Serve multiple websites via Onion
- TLS certificate (HTTPS)
- Work in containers