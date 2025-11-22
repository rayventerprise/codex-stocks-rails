class WatchlistItem < ApplicationRecord
  belongs_to :stock

  def as_json(options = {})
    super({ only: [:id, :stock_id] }.merge(options)).merge(stock: stock.as_json)
  end
end
