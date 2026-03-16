{{ config(materialized='view') }}

-- Stage price data with data quality checks
-- Converts string prices ("Rs. 40") to numeric values

SELECT
    id AS price_id,
    product_id,
    location_id,
    -- Clean price: remove currency symbols and convert to numeric
    CASE 
        WHEN price ~ '^[0-9.]+$' THEN price::DECIMAL(10,2)
        ELSE REGEXP_REPLACE(price, '[^0-9.]', '', 'g')::DECIMAL(10,2)
    END AS price_numeric,
    CASE 
        WHEN mrp ~ '^[0-9.]+$' THEN mrp::DECIMAL(10,2)
        ELSE REGEXP_REPLACE(mrp, '[^0-9.]', '', 'g')::DECIMAL(10,2)
    END AS mrp_numeric,
    discount_percent,
    in_stock,
    scraped_at
FROM {{ source('raw', 'price_data') }}
WHERE price IS NOT NULL
  AND price != ''
  AND price != '₹0'
