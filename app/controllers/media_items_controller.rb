class MediaItemsController < ApplicationController
  def index
    @media_items = current_user&.media_items
  end

  def show
    @media_item = current_user.media_items.find(params[:id])
  end

  def new
    @media_item = MediaItem.new
  end

  def create
    @media_item = MediaItem.new(media_item_params)
    @media_item.user = current_user

    if @media_item.save
      redirect_to @media_item, notice: "Media item was successfully created."
    else
      render :new
    end
  end

  private

  def media_item_params
    params.require(:media_item).permit(:photo)
  end

end