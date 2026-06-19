export interface WalletState {
  address: `0x${string}` | null
  isConnected: boolean
  chainId: number | null
}

export interface NoesisConfig {
  riskAppetite: number
  tradingStyle: "momentum" | "mean-reversion" | "ai-auto"
  maxDrawdown: number
  positionSize: number
  learnFromTrades: boolean
  adaptToMarket: boolean
  socialSentiment: boolean
}

export interface PortfolioPosition {
  asset: string
  amount: number
  value: number
  pnl: number
}

export interface Testimonial {
  quote: string
  author: string
  metric: string
}