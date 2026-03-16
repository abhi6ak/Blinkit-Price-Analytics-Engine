# Enhanced Blinkit Scraper

Senior Data Engineer grade implementation with advanced anti-detection, automated scheduling, and comprehensive data pipeline capabilities.

## 🚀 Features

### Anti-Detection & Stealth
- **Playwright Stealth Plugin**: Advanced browser fingerprinting evasion
- **Rotating User-Agents**: Dynamic user agent rotation with realistic browser strings
- **Proxy Rotation**: Automatic proxy switching on 403/CAPTCHA detection
- **Human-like Behavior**: Random mouse movements, scrolls, and delays
- **CAPTCHA Detection**: Automatic detection and proxy rotation

### API Targeting
- **Internal JSON API**: Direct API response targeting for faster scraping
- **DOM Fallback**: Graceful fallback to HTML parsing if API fails
- **Response Time Tracking**: Monitor API vs DOM performance
- **Request Interception**: Capture and analyze API responses

### Automated Scheduling
- **Random Intervals**: 30-60 minute randomized scheduling
- **Session Management**: Unique session tracking and logging
- **Error Recovery**: Automatic retry with exponential backoff
- **Continuous Operation**: 24/7 automated data collection

### Data Pipeline
- **PostgreSQL + PostGIS**: Spatial queries and geographic analysis
- **Timestamp Tracking**: Complete audit trail with update timestamps
- **Structured Storage**: Organized tables for products, locations, and pricing
- **Session Analytics**: Performance metrics and success rates
- **JSON Backups**: Automatic backup with enhanced metadata

## 📍 Geographic Coverage

### North Delhi
- Civil Lines (28.6730°N, 77.2100°E)
- Kamla Nagar (28.6790°N, 77.2000°E)
- Rohini (28.7320°N, 77.1200°E)
- Pitampura (28.6980°N, 77.1400°E)

### South Delhi
- Saket (28.5245°N, 77.2026°E)
- Vasant Kunj (28.5402°N, 77.1542°E)
- Greater Kailash (28.5485°N, 77.2363°E)
- Hauz Khas (28.5494°N, 77.2001°E)

### East Delhi
- Laxmi Nagar (28.6310°N, 77.2800°E)
- Preet Vihar (28.6470°N, 77.2920°E)
- Mayur Vihar (28.5970°N, 77.2950°E)
- Shahdara (28.6800°N, 77.3200°E)

### West Delhi
- Rajouri Garden (28.6392°N, 77.1185°E)
- Punjabi Bagh (28.6730°N, 77.1283°E)
- Janakpuri (28.6219°N, 77.0878°E)
- Dwarka (28.5823°N, 77.0500°E)

## 🛠️ Installation

### Prerequisites
- Python 3.8+
- PostgreSQL 12+ with PostGIS extension
- Playwright browsers

### Quick Setup
```bash
# Clone and navigate to scraper directory
cd scraper

# Run setup script
chmod +x setup.sh
./setup.sh

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Test scraper
python enhanced_blinkit_scraper.py test
```

### Manual Installation
```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Install Playwright browsers
playwright install chromium

# Setup environment
cp .env.example .env
```

## 🗄️ Database Schema

### Locations Table
```sql
CREATE TABLE locations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    lat DECIMAL(10, 8) NOT NULL,
    lng DECIMAL(11, 8) NOT NULL,
    address TEXT,
    area VARCHAR(100),
    pin_code VARCHAR(10),
    geom GEOMETRY(POINT, 4326),
    delivery_estimates JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Products Table
```sql
CREATE TABLE products (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(500) NOT NULL,
    category VARCHAR(100),
    subcategory VARCHAR(100),
    quantity VARCHAR(100),
    image_url TEXT,
    brand VARCHAR(200),
    product_metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Price Data Table
```sql
CREATE TABLE price_data (
    id SERIAL PRIMARY KEY,
    product_id VARCHAR(100) REFERENCES products(id),
    location_id INTEGER REFERENCES locations(id),
    price DECIMAL(10, 2) NOT NULL,
    mrp DECIMAL(10, 2) NOT NULL,
    discount_percent DECIMAL(5, 2) DEFAULT 0,
    in_stock BOOLEAN DEFAULT TRUE,
    delivery_time VARCHAR(100),
    scraped_at TIMESTAMP NOT NULL,
    scraper_session_id VARCHAR(100),
    proxy_used VARCHAR(500),
    user_agent VARCHAR(500),
    api_response_time DECIMAL(8, 3)
);
```

### Scraping Sessions Table
```sql
CREATE TABLE scraping_sessions (
    session_id VARCHAR(100) PRIMARY KEY,
    started_at TIMESTAMP NOT NULL,
    completed_at TIMESTAMP,
    total_locations INTEGER,
    total_products INTEGER,
    success_rate DECIMAL(5, 2),
    errors JSONB
);
```

## 🚀 Usage

### Test Single Location
```bash
python enhanced_blinkit_scraper.py test
```

### Run Full Scheduler
```bash
python enhanced_blinkit_scraper.py
```

### Systemd Service (Linux)
```bash
# Enable and start service
sudo systemctl enable blinkit-scraper
sudo systemctl start blinkit-scraper

# Check status
sudo systemctl status blinkit-scraper

# View logs
sudo journalctl -u blinkit-scraper -f
```

## 📊 Data Categories

The scraper targets these main categories:
- Fruits & Vegetables
- Dairy & Breakfast
- Snacks
- Beverages
- Atta, Rice & Dal
- Personal Care
- Home Care

## 🔧 Configuration

### Environment Variables
```bash
# Database
DB_HOST=localhost
DB_NAME=blinkit_analytics
DB_USER=postgres
DB_PASSWORD=your_password

# Scraper Settings
SCRAPER_HEADLESS=true
SCRAPER_MAX_RETRIES=3
SCRAPER_TIMEOUT=30

# Scheduling
SCHEDULER_ENABLED=true
MIN_INTERVAL_MINUTES=30
MAX_INTERVAL_MINUTES=60

# Proxy (Optional)
PROXY_ENABLED=true
PROXY_LIST=http://proxy1.example.com:8080,http://proxy2.example.com:8080
```

### Proxy Configuration
Update the `ProxyManager` class in the script with your proxy list:
```python
self.proxies = [
    {"server": "http://proxy1.example.com:8080", "username": "user1", "password": "pass1"},
    {"server": "http://proxy2.example.com:8080", "username": "user2", "password": "pass2"},
]
```

## 📈 Monitoring & Analytics

### Session Tracking
Each scraping session includes:
- Unique session ID
- Start/end timestamps
- Location success rates
- Product counts
- Error logs
- Proxy usage
- Response times

### Performance Metrics
- API vs DOM response times
- Proxy rotation frequency
- CAPTCHA detection rate
- Product extraction accuracy
- Location success rates

### Data Quality
- Duplicate detection and handling
- Price validation and normalization
- Stock status verification
- Brand and category standardization

## 🔄 Automated Updates

The scraper automatically:
- Updates data every 30-60 minutes randomly
- Tracks last update timestamps
- Maintains historical price data
- Generates backup JSON files
- Logs all activities

## 🐛 Troubleshooting

### Common Issues
1. **CAPTCHA Detection**: Automatic proxy rotation handles this
2. **403 Forbidden**: Switches to new proxy automatically
3. **Database Connection**: Check .env configuration
4. **Playwright Installation**: Run `playwright install chromium`

### Logs
```bash
# View scraper logs
tail -f blinkit_scraper.log

# Systemd logs
sudo journalctl -u blinkit-scraper -f
```

### Debug Mode
Set `headless=False` in the scraper for visual debugging:
```python
async with AdvancedBlinkitScraper(headless=False) as scraper:
```

## 📝 Data Output

### JSON Structure
```json
{
  "scrape_info": {
    "timestamp": "2024-01-15T10:30:00",
    "total_locations": 16,
    "total_products": 800,
    "session_id": "session_20240115_103000_1234"
  },
  "data": [
    {
      "location": {
        "name": "Saket",
        "lat": 28.5245,
        "lng": 77.2026,
        "area": "South Delhi"
      },
      "scraped_at": "2024-01-15T10:30:00",
      "total_products": 50,
      "scraper_session_id": "session_20240115_103000_1234",
      "products": [...]
    }
  ]
}
```

## 🚨 Security & Compliance

- **Rate Limiting**: Respects target website limits
- **Data Privacy**: No personal data collection
- **Error Handling**: Graceful failure recovery
- **Logging**: Comprehensive audit trails

## 📞 Support

For issues and questions:
1. Check logs for error details
2. Verify database connectivity
3. Ensure proxy configuration
4. Review environment variables

---

**Built by Senior Data Engineer** | **Production-Ready Implementation** | **24/7 Automated Operation**
