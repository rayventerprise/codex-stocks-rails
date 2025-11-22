class Stock < ApplicationRecord
  has_many :watchlist_items, dependent: :destroy

  validates :symbol, presence: true, uniqueness: true
  validates :name, presence: true

  def as_json(options = {})
    super({ only: [:id, :symbol, :name, :price_cents] }.merge(options)).merge(
      price: price_dollars
    )
  end

  def price_dollars
    price_cents.to_i / 100.0
  end
end
