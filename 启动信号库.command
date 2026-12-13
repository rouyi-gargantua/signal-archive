#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="/opt/anaconda3/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if curl --noproxy '*' -fsS --max-time 2 http://127.0.0.1:8765/ready 2>/dev/null | grep -q signal-pages-v2; then
  open "http://127.0.0.1:8765/"
else
  exec node 部署工具/本地预览/server.js --open
fi
