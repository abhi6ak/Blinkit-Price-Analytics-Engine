{{ config(materialized='table') }}

-- Price comparison analysis between Delhi areas
-- Shows average prices, price differences, and trends

WITH price_by_area AS (
    SELECT
        l.area_standardized AS area,
        p.category_standardized AS category,
        f.product_id,
        f.price,
        f.mrp,
        f.savings_amount,
        f.discount_percent
    FROM {{ ref('fct_prices') }} f
    JOIN {{ ref('dim_locations') }} l ON f.location_id = l.location_id
    JOIN {{ ref('dim_products') }} p ON f.product_id = p.product_id
),
area_stats AS (
    SELECT
        area,
        category,
        COUNT(DISTINCT product_id) AS product_count,
        ROUND(AVG(price), 2) AS avg_price,
        ROUND(AVG(mrp), 2) AS avg_mrp,
        ROUND(AVG(savings_amount), 2) AS avg_savings,
        ROUND(AVG(discount_percent), 2) AS avg_discount,
        MIN(price) AS min_price,
        MAX(price) AS max_price,
        ROUND(STDDEV(price), 2) AS price_stddev
    FROM price_by_area
    GROUP BY area, category
)
SELECT
    *,
    -- Rank areas by average price within each category
    RANK() OVER (PARTITION BY category ORDER BY avg_price ASC) AS price_rank,
    -- Calculate price difference from overall average
    ROUND(avg_price - (AVG(avg_price) OVER (PARTITION BY category)), 2) AS diff_from_avg
FROM area_stats
ORDER BY category, avg_price
