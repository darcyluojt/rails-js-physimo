class CreateMetricTypes < ActiveRecord::Migration[8.0]
  def change
    create_table :metric_types do |t|
      t.string :name
      t.string :side
      t.string :slug
      t.json :landmark_indexes

      t.timestamps
    end
  end
end
