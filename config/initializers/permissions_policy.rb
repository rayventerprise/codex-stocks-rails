# Define an application-wide HTTP permissions policy. For further information see https://developers.google.com/web/updates/2018/06/feature-policy
Rails.application.config.permissions_policy do |f|
  f.camera      :none
  f.geolocation :none
  f.microphone  :none
  f.payment     :self
end
