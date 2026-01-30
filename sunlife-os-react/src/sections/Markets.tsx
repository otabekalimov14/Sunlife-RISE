import React, { useState, useEffect } from "react";
import { Modal } from "../components/Modal";
import { Toast } from "../components/Toast";

type MarketIndex = {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  timestamp: string;
};

type Stock = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  inWatchlist: boolean;
};

const MOCK_INDICES: MarketIndex[] = [
  { symbol: "TSX", name: "S&P/TSX Composite", value: 22145.32, change: 145.23, changePercent: 0.66, timestamp: "Just now" },
  { symbol: "SPX", name: "S&P 500", value: 4856.78, change: -12.45, changePercent: -0.26, timestamp: "Just now" },
  { symbol: "NDX", name: "Nasdaq", value: 15234.56, change: 89.12, changePercent: 0.59, timestamp: "Just now" }
];

const POPULAR_STOCKS: Stock[] = [
  { symbol: "SHOP", name: "Shopify Inc", price: 85.42, change: 2.15, changePercent: 2.58, volume: 1250000, inWatchlist: false },
  { symbol: "RY", name: "Royal Bank", price: 142.30, change: 0.85, changePercent: 0.60, volume: 890000, inWatchlist: true },
  { symbol: "TD", name: "TD Bank", price: 88.75, change: -0.45, changePercent: -0.50, volume: 1200000, inWatchlist: false },
  { symbol: "CNR", name: "Canadian National", price: 175.20, change: 1.20, changePercent: 0.69, volume: 450000, inWatchlist: true },
  { symbol: "AAPL", name: "Apple Inc", price: 198.45, change: 3.25, changePercent: 1.67, volume: 45000000, inWatchlist: false },
  { symbol: "MSFT", name: "Microsoft", price: 415.80, change: -2.10, changePercent: -0.50, volume: 18000000, inWatchlist: false },
  { symbol: "VCN", name: "Vanguard FTSE Canada", price: 42.15, change: 0.18, changePercent: 0.43, volume: 250000, inWatchlist: true },
  { symbol: "XEQT", name: "iShares Core Equity", price: 28.90, change: 0.12, changePercent: 0.42, volume: 180000, inWatchlist: false }
];

export const Markets: React.FC = () => {
  const [watchlist, setWatchlist] = useState<Stock[]>(POPULAR_STOCKS.filter((s) => s.inWatchlist));
  const [allStocks, setAllStocks] = useState<Stock[]>(POPULAR_STOCKS);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [showStockModal, setShowStockModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAllStocks((prev) =>
        prev.map((stock) => ({
          ...stock,
          price: stock.price + (Math.random() - 0.5) * 0.5,
          change: stock.change + (Math.random() - 0.5) * 0.2,
          changePercent: ((stock.price + (Math.random() - 0.5) * 0.5) / (stock.price - stock.change) - 1) * 100
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleWatchlist = (stock: Stock) => {
    const isInWatchlist = watchlist.some((s) => s.symbol === stock.symbol);
    if (isInWatchlist) {
      setWatchlist(watchlist.filter((s) => s.symbol !== stock.symbol));
      setToastMessage(`${stock.symbol} removed from watchlist`);
    } else {
      setWatchlist([...watchlist, { ...stock, inWatchlist: true }]);
      setToastMessage(`${stock.symbol} added to watchlist`);
    }
    setAllStocks((prev) =>
      prev.map((s) => (s.symbol === stock.symbol ? { ...s, inWatchlist: !isInWatchlist } : s))
    );
    setShowToast(true);
  };

  const handleStockClick = (stock: Stock) => {
    setSelectedStock(stock);
    setShowStockModal(true);
  };

  const filteredStocks = allStocks.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatChange = (change: number, percent: number) => {
    const isPositive = change >= 0;
    return (
      <span className={isPositive ? "change-positive" : "change-negative"}>
        {isPositive ? "+" : ""}
        {change.toFixed(2)} ({isPositive ? "+" : ""}
        {percent.toFixed(2)}%)
      </span>
    );
  };

  return (
    <>
      <div className="stack">
        {/* Market Overview */}
        <div className="card">
          <h2>Market overview</h2>
          <p className="muted">Live market data updated in real-time.</p>
          <div className="markets-grid">
            {MOCK_INDICES.map((index) => (
              <div key={index.symbol} className="market-index-card">
                <div className="market-index-header">
                  <div>
                    <strong>{index.symbol}</strong>
                    <p className="muted small">{index.name}</p>
                  </div>
                  <span className="muted small">{index.timestamp}</span>
                </div>
                <div className="market-index-value">
                  <span className="metric-medium">{index.value.toLocaleString("en-CA", { maximumFractionDigits: 2 })}</span>
                  {formatChange(index.change, index.changePercent)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Watchlist */}
        {watchlist.length > 0 && (
          <div className="card">
            <h2>Your watchlist</h2>
            <div className="stocks-table">
              <div className="stocks-table-header">
                <span>Symbol</span>
                <span>Price</span>
                <span>Change</span>
                <span>Actions</span>
              </div>
              {watchlist.map((stock) => (
                <div key={stock.symbol} className="stocks-table-row" onClick={() => handleStockClick(stock)}>
                  <div>
                    <strong>{stock.symbol}</strong>
                    <p className="muted small">{stock.name}</p>
                  </div>
                  <span>${stock.price.toFixed(2)}</span>
                  {formatChange(stock.change, stock.changePercent)}
                  <button
                    className="btn btn-outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleWatchlist(stock);
                    }}
                    style={{ fontSize: "11px", padding: "4px 8px" }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stock Search & Browse */}
        <div className="card">
          <h2>Stocks & ETFs</h2>
          <input
            type="text"
            className="select"
            placeholder="Search by symbol or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ marginBottom: "12px" }}
          />
          <div className="stocks-table">
            <div className="stocks-table-header">
              <span>Symbol</span>
              <span>Price</span>
              <span>Change</span>
              <span>Actions</span>
            </div>
            {filteredStocks.map((stock) => (
              <div key={stock.symbol} className="stocks-table-row" onClick={() => handleStockClick(stock)}>
                <div>
                  <strong>{stock.symbol}</strong>
                  <p className="muted small">{stock.name}</p>
                </div>
                <span>${stock.price.toFixed(2)}</span>
                {formatChange(stock.change, stock.changePercent)}
                <button
                  className="btn btn-outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleWatchlist(stock);
                  }}
                  style={{ fontSize: "11px", padding: "4px 8px" }}
                >
                  {watchlist.some((s) => s.symbol === stock.symbol) ? "Remove" : "Add"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stock Detail Modal */}
      <Modal
        isOpen={showStockModal && selectedStock !== null}
        onClose={() => {
          setShowStockModal(false);
          setSelectedStock(null);
        }}
        title={selectedStock ? `${selectedStock.symbol} - ${selectedStock.name}` : ""}
      >
        {selectedStock && (
          <div>
            <div style={{ marginBottom: "20px" }}>
              <div className="metric-large">${selectedStock.price.toFixed(2)}</div>
              {formatChange(selectedStock.change, selectedStock.changePercent)}
              <p className="muted small" style={{ marginTop: "4px" }}>
                Volume: {selectedStock.volume.toLocaleString("en-CA")}
              </p>
            </div>
            <div className="chart-placeholder" style={{ height: "200px", marginBottom: "20px" }}>
              <span>Price chart - 1 day, 1 week, 1 month, 1 year views</span>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setShowStockModal(false);
                  setToastMessage(`Buy order for ${selectedStock.symbol} would be placed`);
                  setShowToast(true);
                }}
              >
                Buy
              </button>
              <button
                className="btn btn-outline"
                onClick={() => {
                  setShowStockModal(false);
                  setToastMessage(`Sell order for ${selectedStock.symbol} would be placed`);
                  setShowToast(true);
                }}
              >
                Sell
              </button>
              <button
                className="btn btn-outline"
                onClick={() => {
                  handleToggleWatchlist(selectedStock);
                  setShowStockModal(false);
                }}
              >
                {watchlist.some((s) => s.symbol === selectedStock.symbol) ? "Remove from watchlist" : "Add to watchlist"}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {showToast && <Toast message={toastMessage} onClose={() => setShowToast(false)} />}
    </>
  );
};
