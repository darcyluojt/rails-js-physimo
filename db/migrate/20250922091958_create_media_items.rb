class CreateMediaItems < ActiveRecord::Migration[8.0]
  def change
    create_table :media_items do |t|
      t.references :user, null: false, foreign_key: true

      t.timestamps
    end
  end
end
