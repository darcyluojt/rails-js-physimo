class ApplicationController < ActionController::Base
  include Authentication
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  before_action :set_active_storage_url_options

  private

  def current_user
    Current.user
  end
  helper_method :current_user

  def set_active_storage_url_options
    ActiveStorage::Current.url_options = { host: request.host_with_port }
  end
end
