import React, { useEffect, useMemo, useState } from "react";

type Stock = {
  id: number;
  symbol: string;
  name: string;
  price: number;
  in_watchlist: boolean;
};

type WatchlistItem = {
  id: number;
  stock_id: number;
  stock: Stock;
};

function Header(): JSX.Element {
  return (
    <div className="flex flex-col gap-2 mb-6">
      <p className="text-sm uppercase text-slate-500 tracking-wide">Codex Stocks</p>
      <h1 className="text-3xl font-semibold text-slate-900">Watchlist dashboard</h1>
      <p className="text-slate-600 max-w-2xl">
        Browse the available symbols, add them to your watchlist, and remove them again when you no longer want to
        track them. All interactions happen through Rails API routes.
      </p>
    </div>
  );
}

type StockRowProps = {
  stock: Stock;
  onToggleWatchlist: (stock: Stock) => void;
};

function StockRow({ stock, onToggleWatchlist }: StockRowProps): JSX.Element {
  const buttonLabel = stock.in_watchlist ? "Remove" : "Add to watchlist";
  const buttonStyle = stock.in_watchlist ? "bg-rose-600 hover:bg-rose-700" : "bg-indigo-600 hover:bg-indigo-700";

  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="flex flex-col">
        <span className="font-semibold text-slate-900">{stock.symbol}</span>
        <span className="text-sm text-slate-600">{stock.name}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-lg font-semibold text-emerald-700">${stock.price.toFixed(2)}</span>
        <button
          className={`text-sm text-white rounded-md px-3 py-2 transition-colors ${buttonStyle}`}
          onClick={() => onToggleWatchlist(stock)}
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}

type WatchlistPanelProps = {
  items: WatchlistItem[];
  onRemove: (item: WatchlistItem) => void;
};

function WatchlistPanel({ items, onRemove }: WatchlistPanelProps): JSX.Element {
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm p-4">
      <h2 className="text-lg font-semibold text-slate-900 mb-3">Watchlist</h2>
      {items.length === 0 ? (
        <p className="text-slate-600 text-sm">No stocks tracked yet.</p>
      ) : (
        <ul className="divide-y divide-slate-200">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between py-2">
              <div>
                <p className="font-semibold text-slate-900">{item.stock.symbol}</p>
                <p className="text-sm text-slate-600">{item.stock.name}</p>
              </div>
              <button className="text-sm text-rose-600 hover:text-rose-700" onClick={() => onRemove(item)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function WatchlistApp(): JSX.Element {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStocks = async (): Promise<Stock[]> => {
    const response = await fetch("/api/stocks");
    if (!response.ok) throw new Error("Unable to load stocks");
    return (await response.json()) as Stock[];
  };

  const fetchWatchlist = async (): Promise<WatchlistItem[]> => {
    const response = await fetch("/api/watchlist_items");
    if (!response.ok) throw new Error("Unable to load watchlist");
    return (await response.json()) as WatchlistItem[];
  };

  const refreshData = async () => {
    try {
      setError(null);
      setLoading(true);
      const [stockData, watchlistData] = await Promise.all([fetchStocks(), fetchWatchlist()]);
      setStocks(stockData);
      setWatchlist(watchlistData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refreshData();
  }, []);

  const watchlistByStockId = useMemo(() => {
    const map = new Map<number, WatchlistItem>();
    watchlist.forEach((item) => map.set(item.stock_id, item));
    return map;
  }, [watchlist]);

  const handleToggleWatchlist = async (stock: Stock) => {
    const existing = watchlistByStockId.get(stock.id);
    try {
      if (existing) {
        await fetch(`/api/watchlist_items/${existing.id}`, { method: "DELETE" });
      } else {
        await fetch("/api/watchlist_items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stock_id: stock.id })
        });
      }
      await refreshData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    }
  };

  const handleRemove = async (item: WatchlistItem) => {
    try {
      await fetch(`/api/watchlist_items/${item.id}`, { method: "DELETE" });
      await refreshData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-6">
      <Header />

      {error && <div className="rounded-md border border-rose-200 bg-rose-50 text-rose-700 px-4 py-3">{error}</div>}

      {loading ? (
        <p className="text-slate-600">Loading...</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 flex flex-col gap-3">
            {stocks.map((stock) => (
              <StockRow key={stock.id} stock={stock} onToggleWatchlist={handleToggleWatchlist} />
            ))}
          </div>
          <WatchlistPanel items={watchlist} onRemove={handleRemove} />
        </div>
      )}
    </div>
  );
}
