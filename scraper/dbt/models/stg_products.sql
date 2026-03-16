{{ config(materialized='view') }}

-- Clean and stage product data from raw scraper output
-- Converts string prices to numeric values

SELECT
    id AS product_id,
    name AS product_name,
    category,
    subcategory,
    quantity,
    image_url,
    created_at
FROM {{ source('raw', 'products') }}
WHERE name IS NOT NULL
  AND name != ''
  AND name != 'Unknown'
