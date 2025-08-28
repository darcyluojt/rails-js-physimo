class Metric < ApplicationRecord
  belongs_to :metric_type
  belongs_to :media
end
