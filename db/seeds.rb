stocks = [
  { symbol: "AAPL", name: "Apple Inc.", price_cents: 18534 },
  { symbol: "GOOG", name: "Alphabet Inc.", price_cents: 13822 },
  { symbol: "MSFT", name: "Microsoft Corporation", price_cents: 42010 },
  { symbol: "AMZN", name: "Amazon.com, Inc.", price_cents: 15104 },
  { symbol: "TSLA", name: "Tesla, Inc.", price_cents: 19284 }
]

stocks.each do |attrs|
  Stock.find_or_create_by!(symbol: attrs[:symbol]) do |stock|
    stock.name = attrs[:name]
    stock.price_cents = attrs[:price_cents]
  end
end
