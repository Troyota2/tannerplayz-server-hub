# TannerPlayz — Server Hub

A small Express server that runs the status page at [servers.tannerplayz.com](https://servers.tannerplayz.com). It lists the TannerPlayz game servers and shows how long the hub has been running.

It runs on the same AWS EC2 server as the game servers, under PM2. Nginx sends requests to the right process based on the path:

| Path | Process |
|---|---|
| `/` | Server hub (this repo) |
| `/tien-len` | [tannerplayz-server-tien-len](https://github.com/Troyota2/tannerplayz-server-tien-len) |
| `/twenty-one` | [tannerplayz-server-twenty-one](https://github.com/Troyota2/tannerplayz-server-twenty-one) |

Every push to `main` deploys automatically through GitHub Actions.

The main website lives in [tannerplayz-cloudflare](https://github.com/Troyota2/tannerplayz-cloudflare).

## License

© 2026 Troy Boussarath. All rights reserved.
