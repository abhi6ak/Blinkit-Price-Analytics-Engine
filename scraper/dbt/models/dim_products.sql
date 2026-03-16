{{ config(materialized='table') }}

-- Product dimension table
-- Enriched with category hierarchies

SELECT
    product_id,
    product_name,
    category,
    subcategory,
    quantity,
    image_url,
    -- Standardize category names
    CASE 
        WHEN LOWER(category) LIKE '%fruit%' OR LOWER(category) LIKE '%vegetable%' THEN 'Fruits & Vegetables'
        WHEN LOWER(category) LIKE '%dairy%' OR LOWER(category) LIKE '%breakfast%' THEN 'Dairy & Breakfast'
        WHEN LOWER(category) LIKE '%snack%' THEN 'Snacks'
        WHEN LOWER(category) LIKE '%beverage%' THEN 'Beverages'
        WHEN LOWER(category) LIKE '%atta%' OR LOWER(category) LIKE '%rice%' OR LOWER(category) LIKE '%dal%' THEN 'Staples'
        ELSE 'Other'
    END AS category_standardized,
    created_at,
    CURRENT_TIMESTAMP AS dbt_loaded_at
FROM {{ ref('stg_products') }}
