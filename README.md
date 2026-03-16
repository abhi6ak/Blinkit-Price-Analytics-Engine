# Blinkit Delhi Price Analytics

A comprehensive data engineering project that demonstrates end-to-end pipeline development for capturing hyperlocal grocery price insights across Delhi.

![Project Banner](https://w27oqaselmwyc.ok.kimi.link)

## Project Overview

This project captures hyperlocal insights like price differences between South and West Delhi through a complete data engineering pipeline:

- **Scraper**: Playwright + Python for navigating Blinkit and setting locations
- **Orchestration**: GitHub Actions/Airflow for hourly scheduling
- **Storage**: PostgreSQL with PostGIS for spatial queries
- **Transformation**: dbt for cleaning and modeling data
- **Visualization**: Interactive React dashboard with Delhi Price Map

## Live Demo

**Dashboard**: https://w27oqaselmwyc.ok.kimi.link

## Features

### Data Pipeline
- **Automated Scraping**: Scrapes 12+ Delhi locations with geolocation spoofing
- **Spatial Database**: PostGIS-enabled queries like "Find avg price within 5km of Saket"
- **Data Transformation**: dbt models for cleaning "Rs. 40" strings to numeric values
- **Hourly Updates**: Scheduled pipeline runs automatically

### Dashboard
- **Interactive Delhi Price Map**: Visualize price variations across locations
- **Area Comparison**: Compare South Delhi vs West Delhi prices
- **Category Analytics**: Track prices by product categories
- **Top Discounts**: Find best deals across locations
- **Price Variance Analysis**: Identify premium areas

## Tech Stack

### Data Engineering
- **Python + Playwright**: Web scraping with browser automation
- **PostgreSQL + PostGIS**: Spatial database for location-based queries
- **dbt (Data Build Tool)**: Data transformation and modeling
- **Apache Airflow**: Pipeline orchestration and scheduling

### Frontend
- **React + TypeScript**: Modern UI framework
- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Beautiful UI components
- **Framer Motion**: Smooth animations

## Project Structure

```
.
├── scraper/
│   ├── blinkit_scraper.py      # Main scraper implementation
│   ├── requirements.txt         # Python dependencies
│   └── dbt/
│       └── models/              # dbt transformation models
│           ├── stg_products.sql
│           ├── stg_locations.sql
│           ├── stg_prices.sql
│           ├── dim_products.sql
│           ├── dim_locations.sql
│           ├── fct_prices.sql
│           ├── price_comparison_by_area.sql
│           └── top_discounted_products.sql
├── src/
│   ├── sections/                # Dashboard sections
│   │   ├── HeroSection.tsx
│   │   ├── PipelineSection.tsx
│   │   ├── DelhiMapSection.tsx
│   │   ├── AnalyticsSection.tsx
│   │   ├── DataTableSection.tsx
│   │   └── FooterSection.tsx
│   ├── components/
│   │   └── Navbar.tsx
│   └── App.tsx
└── README.md
```

## Data Pipeline Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Playwright    │───▶│  Apache Airflow │───▶│  PostgreSQL     │
│   Scraper       │    │  (Schedule)     │    │  + PostGIS      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                        │
                                                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React         │◀───│   dbt Models    │◀───│   Staging       │
│   Dashboard     │    │   (Transform)   │    │   Tables        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Key Insights

### Price Variance: South Delhi vs West Delhi
- **South Delhi Average**: ₹267.8
- **West Delhi Average**: ₹195.5
- **Premium**: 37% higher in South Delhi

### Top Discounted Products
1. Tata Salt 1kg - 21.4% OFF (Janakpuri)
2. Maggi Noodles - 18.8% OFF (Rajouri Garden)
3. Fresh Apples 1kg - 17.2% OFF (Saket)

### Category Analysis
- **Highest Avg Price**: Dairy & Breakfast (₹245.8)
- **Most Discounted**: Staples (21.4% max)
- **Peak Price Time**: 6 PM (rush hours)

## Setup Instructions

### 1. Scraper Setup
```bash
cd scraper
pip install -r requirements.txt
playwright install
```

### 2. Database Setup
```bash
# Install PostgreSQL with PostGIS
# Create database
createdb blinkit_analytics

# Enable PostGIS
psql -d blinkit_analytics -c "CREATE EXTENSION postgis;"
```

### 3. dbt Setup
```bash
cd scraper/dbt
dbt deps
dbt run
```

### 4. Dashboard Setup
```bash
npm install
npm run dev
```

## Database Schema

### Locations Table
```sql
CREATE TABLE locations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    lat DECIMAL(10, 8),
    lng DECIMAL(11, 8),
    area VARCHAR(100),
    geom GEOMETRY(POINT, 4326)
);
```

### Products Table
```sql
CREATE TABLE products (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(500),
    category VARCHAR(100),
    quantity VARCHAR(100),
    image_url TEXT
);
```

### Price Data Table
```sql
CREATE TABLE price_data (
    id SERIAL PRIMARY KEY,
    product_id VARCHAR(100),
    location_id INTEGER,
    price DECIMAL(10, 2),
    mrp DECIMAL(10, 2),
    discount_percent DECIMAL(5, 2),
    scraped_at TIMESTAMP
);
```

## Sample Queries

### Find average price within 5km of Saket
```sql
SELECT AVG(p.price) as avg_price
FROM price_data p
JOIN locations l ON p.location_id = l.id
WHERE ST_DWithin(
    l.geom::geography,
    (SELECT geom::geography FROM locations WHERE name = 'Saket'),
    5000
);
```

### Price comparison by area
```sql
SELECT 
    l.area,
    AVG(p.price) as avg_price,
    COUNT(*) as product_count
FROM price_data p
JOIN locations l ON p.location_id = l.id
GROUP BY l.area;
```

## Scheduling

The scraper can be scheduled using GitHub Actions:

```yaml
name: Blinkit Scraper
on:
  schedule:
    - cron: '0 * * * *'  # Every hour
jobs:
  scrape:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run Scraper
        run: python scraper/blinkit_scraper.py
```

## License

This project is for educational and portfolio purposes. Data sourced from Blinkit for demonstration.

## Author

Built for Data Analyst portfolio showcasing data engineering skills.
