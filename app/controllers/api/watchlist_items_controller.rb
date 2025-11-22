module Api
  class WatchlistItemsController < ApplicationController
    protect_from_forgery with: :null_session

    def index
      items = WatchlistItem.joins(:stock).includes(:stock).order("stocks.symbol")
      render json: items.map(&:as_json)
    end

    def create
      stock = Stock.find(params[:stock_id])
      item = WatchlistItem.find_or_create_by!(stock: stock)
      render json: item.as_json, status: :created
    rescue ActiveRecord::RecordNotFound
      render json: { error: "Stock not found" }, status: :not_found
    end

    def destroy
      item = WatchlistItem.find(params[:id])
      item.destroy
      head :no_content
    rescue ActiveRecord::RecordNotFound
      render json: { error: "Watchlist item not found" }, status: :not_found
    end
  end
end
