class MediaItem < ApplicationRecord
  belongs_to :user
  has_one_attached :photo

  def width
    photo.blob.metadata["width"]
  end

  def height
    photo.blob.metadata["height"]
  end
end
