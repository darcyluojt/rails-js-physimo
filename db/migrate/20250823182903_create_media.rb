class CreateMedia < ActiveRecord::Migration[8.0]
  def change
    create_table :media do |t|
      t.references :user, null: false, foreign_key: true

      t.timestamps
    end
  end
end
