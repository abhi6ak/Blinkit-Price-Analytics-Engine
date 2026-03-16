{{ config(materialized='table') }}

-- Top discounted products by location
-- Identifies best deals across Delhi

WITH ranked_products AS (
    SELECT
        l.location_name,
        l.area_standardized AS area,
        p.product_name,
        p.category_standardized AS category,
        f.price,
        f.mrp,
        f.savings_amount,
        f.discount_percent,
        f.calculated_discount,
        f.scraped_at,
        -- Rank by discount percentage within each area
        RANK() OVER (
            PARTITION BY l.area_standardized 
            ORDER BY f.discount_percent DESC
        ) AS discount_rank_in_area,
        -- Rank by savings amount
        RANK() OVER (
            PARTITION BY l.area_standardized 
            ORDER BY f.savings_amount DESC
        ) AS savings_rank_in_area
    FROM {{ ref('fct_prices') }} f
    JOIN {{ ref('dim_locations') }} l ON f.location_id = l.location_id
    JOIN {{ ref('dim_products') }} p ON f.product_id = p.product_id
    WHERE f.discount_percent > 0
      AND f.in_stock = TRUE
)
SELECT
    location_name,
    area,
    product_name,
    category,
    price,
    mrp,
    savings_amount,
    discount_percent,
    scraped_at,
    discount_rank_in_area,
    savings_rank_in_area,
    CURRENT_TIMESTAMP AS dbt_loaded_at
FROM ranked_products
WHERE discount_rank_in_area <= 20  -- Top 20 discounts per area
ORDER BY area, discount_rank_in_area
