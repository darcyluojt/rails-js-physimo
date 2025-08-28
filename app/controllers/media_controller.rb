class MediaController < ApplicationController
  def index
    @medium = current_user.media
  end

  def show
    @medium = current_user.media.find(params[:id])
  end

  def new
    @medium = Medium.new
  end

  def create
    @medium = Medium.new(medium_params)
    @medium.user = current_user

    if @medium.save
      redirect_to @medium, notice: "Medium was successfully created."
    else
      render :new
    end
  end

  private

  def medium_params
    params.require(:medium).permit(:photo)
  end

end
