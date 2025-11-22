module Api
  class StocksController < ApplicationController
    protect_from_forgery with: :null_session

    def index
      stocks = Stock.all.order(:symbol)
      watchlist_ids = WatchlistItem.pluck(:stock_id)
      render json: stocks.map { |stock| stock.as_json.merge(in_watchlist: watchlist_ids.include?(stock.id)) }
    end
  end
end
