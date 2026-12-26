"use strict";

const statusUrl = "https://rpc.quantumshieldai.online/public-status";

async function refreshStatus() {
  const height = document.getElementById("height");
  const peers = document.getElementById("peers");
  const rpcState = document.getElementById("rpc-state");
  try {
    const response = await fetch(statusUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "qsh_getStatus", params: [] }),
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`RPC HTTP ${response.status}`);
    const payload = await response.json();
    if (payload.error || !payload.result) throw new Error("RPC returned no status");
    height.textContent = String(payload.result.finalized_height);
    peers.textContent = String(payload.result.peers);
    rpcState.textContent = payload.result.caught_up ? "Connected · caught up" : "Connected · syncing";
  } catch {
    height.textContent = "Unavailable";
    peers.textContent = "Unavailable";
    rpcState.textContent = "Temporarily unavailable";
  }
}

refreshStatus();
window.setInterval(refreshStatus, 30000);
