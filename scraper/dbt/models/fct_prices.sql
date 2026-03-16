{{ config(materialized='table') }}

-- Price fact table
-- Core table for price analysis and comparisons

SELECT
    p.price_id,
    p.product_id,
    p.location_id,
    p.price_numeric AS price,
    p.mrp_numeric AS mrp,
    p.discount_percent,
    -- Calculate savings
    (p.mrp_numeric - p.price_numeric) AS savings_amount,
    -- Calculate discount percentage if not provided
    CASE 
        WHEN p.mrp_numeric > 0 THEN 
            ROUND(((p.mrp_numeric - p.price_numeric) / p.mrp_numeric * 100), 2)
        ELSE 0
    END AS calculated_discount,
    p.in_stock,
    p.scraped_at,
    -- Time dimensions
    EXTRACT(YEAR FROM p.scraped_at) AS scrape_year,
    EXTRACT(MONTH FROM p.scraped_at) AS scrape_month,
    EXTRACT(DAY FROM p.scraped_at) AS scrape_day,
    EXTRACT(HOUR FROM p.scraped_at) AS scrape_hour,
    CURRENT_TIMESTAMP AS dbt_loaded_at
FROM {{ ref('stg_prices') }} p
WHERE p.price_numeric > 0
  AND p.price_numeric IS NOT NULL
