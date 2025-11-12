# IPFS Video Viewer (React + Vite)

Simple React app that lets a user view a video hosted on IPFS via a gateway URL (or an ipfs:// URL).

Quick start (PowerShell):

```powershell
cd d:\x402\x402-server-demo\ipfs-video-web
npm install
npm run dev
# open http://localhost:5173 in your browser
```

Usage:

- Paste a gateway URL (e.g. a Pinata or Cloudflare gateway link) or an `ipfs://<CID>` URL into the input and press "Xem".

Notes:

- If you paste `ipfs://Qm...` it will be converted to `https://ipfs.io/ipfs/Qm...` by default.
- For better performance or reliability you can replace the gateway host in `VideoPlayer.jsx`.
