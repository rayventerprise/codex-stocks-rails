class CreateWatchlistItems < ActiveRecord::Migration[7.1]
  def change
    create_table :watchlist_items do |t|
      t.references :stock, null: false, foreign_key: true
      t.timestamps
    end
  end
end
