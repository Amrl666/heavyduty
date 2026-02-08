<h1 align="center">🚚 Heavy Duty Navigation Backend</h1>

<p align="center">
  <strong>Intelligent Route Planning System for Heavy Vehicles</strong>
</p>

<p align="center">
  <a href="https://nestjs.com/" target="_blank"><img src="https://img.shields.io/badge/NestJS-v11-red?style=flat-square&logo=nestjs" alt="NestJS" /></a>
  <a href="https://www.postgresql.org/" target="_blank"><img src="https://img.shields.io/badge/PostgreSQL-v15-blue?style=flat-square&logo=postgresql" alt="PostgreSQL" /></a>
  <a href="https://postgis.net/" target="_blank"><img src="https://img.shields.io/badge/PostGIS-v3.3-green?style=flat-square" alt="PostGIS" /></a>
  <a href="https://www.mapbox.com/" target="_blank"><img src="https://img.shields.io/badge/Mapbox-API-blueviolet?style=flat-square" alt="Mapbox" /></a>
</p>

## 📖 Description

**Heavy Duty Navigation** adalah sistem backend untuk perencanaan rute cerdas bagi kendaraan berat (truck, bus, pickup). Sistem ini mempertimbangkan:
- 🛣️ Pembatasan jalan (tinggi, berat, lebar, penutupan jalan)
- 🚗 Profil kendaraan dengan spesifikasi dimensi
- 🗺️ Integrasi Mapbox untuk routing real-time
- 📍 Laporan lalu lintas dan kemacetan
- 👥 Manajemen pengguna dengan role-based (Driver, Admin, Super Admin)
- 📊 Riwayat rute perjalanan

## ✨ Fitur Utama

- **🛣️ Intelligent Route Planning**: Perencanaan rute otomatis yang menghindari zona berbahaya
- **🔍 Road Restriction Management**: Database lengkap pembatasan jalan (tinggi max, berat max, lebar max, penutupan jalan)
- **🚗 Vehicle Profile Management**: Kelola spesifikasi kendaraan dengan akurat
- **📍 Real-time Routing**: Integrasi Mapbox untuk routing real-time
- **📊 Traffic Reports**: Sistem pelaporan lalu lintas dari pengguna
- **👥 Role-Based Access**: Support untuk 3 role (Driver, Dishub Admin, Super Admin)
- **🗺️ PostGIS Support**: Geospatial queries untuk data lokasi

## 🚀 Instalasi & Setup

### Prerequisites
- Node.js v18+
- PostgreSQL v15+
- PostGIS v3.3+
- Docker & Docker Compose (optional)

### 1. Setup Database dengan Docker

```bash
# Start PostgreSQL & PostGIS dengan Docker Compose
docker-compose up -d
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Migration

```bash
# Import schema.sql ke database
psql -U admin -d heavyduty_db -f schema.sql
# atau gunakan GUI seperti pgAdmin (http://localhost:8080)
```

### 4. Environment Configuration

Buat file `.env` di root folder backend:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=admin
DB_PASSWORD=password123
DB_NAME=heavyduty_db
MAPBOX_TOKEN=pk.your_mapbox_token_here
```

## 📦 Development

```bash
# development mode dengan auto-reload
npm run start:dev

# production mode
npm run start:prod

# build saja
npm run build
```

## 🧪 Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

## 📡 API Endpoints

### Users
- `POST /users` - Daftar user baru
- `GET /users` - List semua users
- `GET /users/:id` - Detail user

### Vehicle Profiles
- `POST /vehicle-profiles` - Create vehicle profile
- `GET /vehicle-profiles` - List vehicles
- `GET /vehicle-profiles/:id` - Detail vehicle
- `PATCH /vehicle-profiles/:id` - Update vehicle
- `DELETE /vehicle-profiles/:id` - Delete vehicle

### Road Restrictions
- `POST /road-restrictions` - Create restriction
- `GET /road-restrictions` - List restrictions
- `GET /road-restrictions/:id` - Detail restriction

### Routing (Main Feature)
- `GET /routes/calculate?origin=lon,lat&dest=lon,lat&vehicle_id=UUID` - Calculate safe route

### Route History
- `POST /route-history` - Log route history
- `GET /route-history` - List route history
- `GET /route-history/:id` - Detail route

### Traffic Reports
- `POST /traffic-reports` - Report traffic issue
- `GET /traffic-reports` - List reports
- `GET /traffic-reports/:id` - Detail report
- `PATCH /traffic-reports/:id` - Update report

## 🏗️ Struktur Folder

```
backend/
├── src/
│   ├── app.module.ts              # Main module
│   ├── app.controller.ts          # Root controller
│   ├── main.ts                    # Entry point
│   ├── users/                     # User management
│   ├── vehicle-profiles/          # Vehicle management
│   ├── road-restrictions/         # Restrictions management
│   ├── routing/                   # Route planning (MAIN FEATURE)
│   ├── route-history/             # Route history
│   └── traffic-reports/           # Traffic reports
├── test/                          # E2E tests
├── docker-compose.yml             # Docker services
├── schema.sql                     # Database schema
└── .env                           # Environment variables
```

## 🔧 Database Schema

### Tables
- `users` - User accounts (Driver, Admin, Super Admin)
- `vehicle_profiles` - Spesifikasi kendaraan
- `road_restrictions` - Pembatasan jalan & zona berbahaya
- `route_history` - Riwayat perjalanan
- `traffic_reports` - Laporan lalu lintas

**Geospatial Features:**
- PostGIS POINT untuk lokasi
- PostGIS GEOMETRY untuk area restriction
- ST_Distance, ST_Contains untuk queries

## 📝 Clean Code Standards

- TypeScript dengan strict mode
- DTOs untuk request/response validation
- Repository pattern untuk database access
- Dependency injection (NestJS DI)
- Error handling & validation di setiap endpoint
- Environment-based configuration

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL running
psql -U admin -d heavyduty_db -c "SELECT 1"

# Check PostGIS extension
psql -U admin -d heavyduty_db -c "SELECT PostGIS_version();"
```

### Mapbox Integration Issue
```bash
# Pastikan MAPBOX_TOKEN valid dan ada di .env
echo $MAPBOX_TOKEN
```

## 📚 Tech Stack

- **Framework**: NestJS v11
- **Language**: TypeScript
- **Database**: PostgreSQL with PostGIS
- **ORM**: TypeORM
- **Validation**: class-validator, class-transformer
- **External API**: Mapbox Directions API
- **Container**: Docker & Docker Compose

## 📄 License

MIT License - Silahkan gunakan project ini untuk keperluan apapun

## ✨ Fitur Utama

- **🛣️ Intelligent Route Planning**: Perencanaan rute otomatis yang menghindari zona berbahaya
- **🔍 Road Restriction Management**: Database lengkap pembatasan jalan (tinggi max, berat max, lebar max, penutupan jalan)
- **🚗 Vehicle Profile Management**: Kelola spesifikasi kendaraan dengan akurat
- **📍 Real-time Routing**: Integrasi Mapbox untuk routing real-time
- **📊 Traffic Reports**: Sistem pelaporan lalu lintas dari pengguna
- **👥 Role-Based Access**: Support untuk 3 role (Driver, Dishub Admin, Super Admin)
- **🗺️ PostGIS Support**: Geospatial queries untuk data lokasi

## 🚀 Instalasi & Setup

### Prerequisites
- Node.js v18+
- PostgreSQL v15+
- PostGIS v3.3+
- Docker & Docker Compose (optional)

### 1. Setup Database dengan Docker

```bash
# Start PostgreSQL & PostGIS dengan Docker Compose
docker-compose up -d
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Migration

```bash
# Import schema.sql ke database
psql -U admin -d heavyduty_db -f schema.sql
# atau gunakan GUI seperti pgAdmin (http://localhost:8080)
```

### 4. Environment Configuration

Buat file `.env` di root folder backend:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=admin
DB_PASSWORD=password123
DB_NAME=heavyduty_db
MAPBOX_TOKEN=pk.your_mapbox_token_here
```

## 📦 Development

```bash
# development mode dengan auto-reload
npm run start:dev

# production mode
npm run start:prod

# build saja
npm run build
```

## 🧪 Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

## 📡 API Endpoints

### Users
- `POST /users` - Daftar user baru
- `GET /users` - List semua users
- `GET /users/:id` - Detail user

### Vehicle Profiles
- `POST /vehicle-profiles` - Create vehicle profile
- `GET /vehicle-profiles` - List vehicles
- `GET /vehicle-profiles/:id` - Detail vehicle
- `PATCH /vehicle-profiles/:id` - Update vehicle
- `DELETE /vehicle-profiles/:id` - Delete vehicle

### Road Restrictions
- `POST /road-restrictions` - Create restriction
- `GET /road-restrictions` - List restrictions
- `GET /road-restrictions/:id` - Detail restriction

### Routing (Main Feature)
- `GET /routes/calculate?origin=lon,lat&dest=lon,lat&vehicle_id=UUID` - Calculate safe route

### Route History
- `POST /route-history` - Log route history
- `GET /route-history` - List route history
- `GET /route-history/:id` - Detail route

### Traffic Reports
- `POST /traffic-reports` - Report traffic issue
- `GET /traffic-reports` - List reports
- `GET /traffic-reports/:id` - Detail report
- `PATCH /traffic-reports/:id` - Update report

## 🏗️ Struktur Folder

```
backend/
├── src/
│   ├── app.module.ts              # Main module
│   ├── app.controller.ts          # Root controller
│   ├── main.ts                    # Entry point
│   ├── users/                     # User management
│   ├── vehicle-profiles/          # Vehicle management
│   ├── road-restrictions/         # Restrictions management
│   ├── routing/                   # Route planning (MAIN FEATURE)
│   ├── route-history/             # Route history
│   └── traffic-reports/           # Traffic reports
├── test/                          # E2E tests
├── docker-compose.yml             # Docker services
├── schema.sql                     # Database schema
└── .env                           # Environment variables
```

## 🔧 Database Schema

### Tables
- `users` - User accounts (Driver, Admin, Super Admin)
- `vehicle_profiles` - Spesifikasi kendaraan
- `road_restrictions` - Pembatasan jalan & zona berbahaya
- `route_history` - Riwayat perjalanan
- `traffic_reports` - Laporan lalu lintas

**Geospatial Features:**
- PostGIS POINT untuk lokasi
- PostGIS GEOMETRY untuk area restriction
- ST_Distance, ST_Contains untuk queries

## 📝 Clean Code Standards

- TypeScript dengan strict mode
- DTOs untuk request/response validation
- Repository pattern untuk database access
- Dependency injection (NestJS DI)
- Error handling & validation di setiap endpoint
- Environment-based configuration

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL running
psql -U admin -d heavyduty_db -c "SELECT 1"

# Check PostGIS extension
psql -U admin -d heavyduty_db -c "SELECT PostGIS_version();"
```

### Mapbox Integration Issue
```bash
# Pastikan MAPBOX_TOKEN valid dan ada di .env
echo $MAPBOX_TOKEN
```

## 📚 Tech Stack

- **Framework**: NestJS v11
- **Language**: TypeScript
- **Database**: PostgreSQL with PostGIS
- **ORM**: TypeORM
- **Validation**: class-validator, class-transformer
- **External API**: Mapbox Directions API
- **Container**: Docker & Docker Compose

## 📄 License

MIT License - Silahkan gunakan project ini untuk keperluan apapun
