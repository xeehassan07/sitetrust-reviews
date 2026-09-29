// ============================================================================
// ASSET NAME LOOKUP
// ----------------------------------------------------------------------------
// Maps the short crypto tickers used in review data to a human-readable name
// so the "Supported assets" section reads like a real trading platform list.
// Anything not in this map (forex pairs, indices, commodities, asset classes)
// is rendered as-is.
// ============================================================================

export type AssetInfo = { name: string; ticker: string | null };

const ASSET_NAMES: Record<string, { name: string; ticker: string }> = {
  BTC: { name: "Bitcoin", ticker: "BTC" },
  ETH: { name: "Ethereum", ticker: "ETH" },
  SOL: { name: "Solana", ticker: "SOL" },
  BNB: { name: "BNB", ticker: "BNB" },
  XRP: { name: "XRP", ticker: "XRP" },
  ADA: { name: "Cardano", ticker: "ADA" },
  DOGE: { name: "Dogecoin", ticker: "DOGE" },
  LTC: { name: "Litecoin", ticker: "LTC" },
  USDT: { name: "Tether", ticker: "USDT" },
  BCH: { name: "Bitcoin Cash", ticker: "BCH" },
  DOT: { name: "Polkadot", ticker: "DOT" },
  LINK: { name: "Chainlink", ticker: "LINK" },
  USDC: { name: "USD Coin", ticker: "USDC" },
  AVAX: { name: "Avalanche", ticker: "AVAX" },
  MATIC: { name: "Polygon", ticker: "MATIC" },
  SHIB: { name: "Shiba Inu", ticker: "SHIB" },
  PEPE: { name: "Pepe", ticker: "PEPE" },
};

export function assetDisplay(symbol: string): AssetInfo {
  const known = ASSET_NAMES[symbol];
  if (known) return known;
  return { name: symbol, ticker: null };
}
