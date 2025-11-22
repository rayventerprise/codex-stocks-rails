Rails.application.routes.draw do
  root "home#index"

  namespace :api do
    resources :stocks, only: [:index]
    resources :watchlist_items, only: [:index, :create, :destroy]
  end
end
