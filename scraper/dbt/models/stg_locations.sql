{{ config(materialized='view') }}

-- Stage location data with PostGIS geometry
-- Enables spatial queries like "find locations within 5km"

SELECT
    id AS location_id,
    name AS location_name,
    lat AS latitude,
    lng AS longitude,
    address,
    area,
    geom AS geometry,
    created_at
FROM {{ source('raw', 'locations') }}
WHERE lat IS NOT NULL
  AND lng IS NOT NULL
