{{ config(materialized='table') }}

-- Location dimension with area classifications
-- Enables analysis by Delhi regions (South, West, Central, etc.)

SELECT
    location_id,
    location_name,
    latitude,
    longitude,
    address,
    area,
    -- Standardize area names
    CASE 
        WHEN LOWER(area) LIKE '%south%' THEN 'South Delhi'
        WHEN LOWER(area) LIKE '%west%' THEN 'West Delhi'
        WHEN LOWER(area) LIKE '%central%' THEN 'Central Delhi'
        WHEN LOWER(area) LIKE '%east%' THEN 'East Delhi'
        WHEN LOWER(area) LIKE '%north%' THEN 'North Delhi'
        ELSE area
    END AS area_standardized,
    geometry,
    created_at,
    CURRENT_TIMESTAMP AS dbt_loaded_at
FROM {{ ref('stg_locations') }}
