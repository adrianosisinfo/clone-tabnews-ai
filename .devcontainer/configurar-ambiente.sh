#!/usr/bin/env bash
# Prepara o Codespace: instala o Google Chrome, o Claude Code e
# registra o MCP do Chrome DevTools no escopo do usuário.
set -euo pipefail

# Google Chrome
if ! command -v google-chrome >/dev/null 2>&1; then
  pacote="$(mktemp -d)/google-chrome.deb"
  wget -q -O "$pacote" https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
  sudo apt-get update -qq
  sudo apt-get install -y -qq "$pacote"
  rm -f "$pacote"
fi
google-chrome --version

# Claude Code
if ! command -v claude >/dev/null 2>&1 && [ ! -x "$HOME/.local/bin/claude" ]; then
  curl -fsSL https://claude.ai/install.sh | bash
fi
export PATH="$HOME/.local/bin:$PATH"

# MCP do Chrome DevTools (headless e com perfil isolado, pois o Codespace não tem tela)
if ! claude mcp get chrome-devtools >/dev/null 2>&1; then
  claude mcp add chrome-devtools --scope user -- \
    npx -y chrome-devtools-mcp@latest \
    --headless=true \
    --isolated=true \
    --executablePath=/usr/bin/google-chrome
fi
