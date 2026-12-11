# SkyDecor Dubai - MERN Stack Platform

SkyDecor Dubai is a MERN stack laminate discovery platform. It helps users explore SkyDecor laminate collections, filter and sort products according to their project needs, view product details, and visualize laminate options before choosing materials for homes, offices, retail spaces, and interior design projects.

It includes a React/Next.js frontend, an Express.js REST API, MongoDB persistence with Mongoose, Docker-based local and production runtime configs, and seed data for laminate products and QR codes.

This repository serves the dynamic public website and collects public enquiries. It does not provide customer login, an admin interface, or admin account creation; admin access and setup are handled by a separate server.

The project is structured so it can be extended into a cloud deployment workflow using Docker images, Kubernetes, AWS infrastructure, and a CI/CD pipeline.

## Project Structure

```text
.
├── backend/                 # Express API, MongoDB models, validators, seed scripts
├── forntend/                # Next.js frontend app
├── docs/                    # Project and deployment documentation
├── docker-compose.yaml      # Development frontend + backend
├── docker-compose.prod.yaml # Production Nginx + frontend + backend
└── init-mongo.js            # Optional local MongoDB initialization script
```

> Note: the frontend directory is currently named `forntend`.

## Tech Stack

- MongoDB: database layer for products, QR codes, and application data
- Express.js: backend REST API
- Public API: catalogue reads, QR scans, and enquiry submissions; administration is handled separately
- React/Next.js: frontend application
- Node.js: backend runtime
- Docker: containerized frontend and backend services
- Docker Compose: local development and production container orchestration
- Kubernetes: recommended production orchestration target
- AWS: recommended cloud target for container registry, Kubernetes, networking, and deployment
- CI/CD: recommended pipeline for linting, building, pushing images, and deploying to Kubernetes
- Tooling: ESLint, Prettier, npm

## Product Features

- Browse SkyDecor laminate collections in a modern web catalogue
- Filter laminates by product category, subcategory, type, code, and search terms
- Sort and narrow product options according to customer needs
- View laminate product images, product codes, PDFs, and related details
- Scan QR codes to open specific laminate product information
- Help customers visualize suitable laminate choices for their own projects
- Support future catalogue management, deployment, and cloud scaling workflows

## Prerequisites

- Node.js 20+
- npm 10+
- Docker and Docker Compose, if running frontend/API containers
- kubectl, if deploying to Kubernetes
- AWS CLI, if deploying to AWS

## Environment

Create local environment files at the repo root:

- `.env.development`
- `.env.production`

These files are intentionally ignored by Git. Use values appropriate for your machine or deployment.

Development variables:

```env
NODE_ENV=development
PORT=3000
FRONTEND_PORT=3001
MONGO_URI=mongodb://...
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
DNS_SERVERS=1.1.1.1,8.8.8.8
DB_AUTO_INDEX=true
JSON_BODY_LIMIT=1mb
URLENCODED_BODY_LIMIT=1mb
UPLOAD_MAX_IMAGE_BYTES=5mb
UPLOAD_MAX_BATCH_FILES=10
UPLOAD_ALLOW_SVG=false
```

For team development, point `MONGO_URI` at a shared MongoDB Atlas development database, not the production database.
`DNS_SERVERS` is optional, but useful when a local network resolver fails MongoDB Atlas SRV/TXT lookups.

Production variables:

```env
PORT=8080
NGINX_HTTP_PORT=80
NODE_ENV=production
APP_IMAGE=<dockerhub-username>/skydecor-dubai-backend:latest
FRONTEND_IMAGE=<dockerhub-username>/skydecor-dubai-frontend:latest
TRUST_PROXY=1
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/skydecor?retryWrites=true&w=majority
ALLOWED_ORIGINS=http://skydecor.me,http://www.skydecor.me,https://skydecor.me,https://www.skydecor.me
DB_AUTO_INDEX=false
DB_MIN_POOL_SIZE=2
DB_MAX_POOL_SIZE=20
DB_SERVER_SELECTION_TIMEOUT_MS=10000
DB_SOCKET_TIMEOUT_MS=45000
DB_HEARTBEAT_FREQUENCY_MS=10000
DB_MAX_IDLE_TIME_MS=30000
JSON_BODY_LIMIT=1mb
URLENCODED_BODY_LIMIT=1mb
UPLOAD_MAX_IMAGE_BYTES=5mb
UPLOAD_MAX_BATCH_FILES=10
UPLOAD_ALLOW_SVG=false
```

## Install Dependencies

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd forntend
npm install
```

## Run Locally

### Backend API

From `backend/`:

```bash
npm run dev
```

The API defaults to `http://localhost:8000` in development, unless `PORT` is changed.

Health endpoints:

- `GET /health`
- `GET /ready`

API base path:

- `/api/v1`

Detailed backend docs:

- [Backend overview](docs/docs.md)
- [Swagger API documentation](docs/SWAGGER_API_DOCUMENTATION.md)
- [MongoDB setup](docs/MONGODB_SETUP.md)

QR code endpoints:

- `GET /scan/:code` - scan QR, increment count, redirect to PDF
- `GET /scan/qr-code/:productType/:productCode` - scan QR, increment count, redirect to PDF
- `GET /api/v1/qrcodes`
- `POST /api/v1/qrcodes`
- `GET /api/v1/qrcodes/stats`
- `GET /api/v1/qrcodes/scan/:code` - scan QR, increment count, redirect to PDF
- `POST /api/v1/qrcodes/scan/:productType/:productCode`
- `GET /api/v1/qrcodes/:id`
- `PATCH /api/v1/qrcodes/:id`
- `DELETE /api/v1/qrcodes/:id`

### Frontend

From `forntend/`:

```bash
npm run dev
```

Open the URL printed by Next.js, usually `http://localhost:3000`.

The Docker development backend is published on `http://localhost:8000` by default so it does not conflict with the frontend.
The frontend proxies `/api/v1/*` to the backend API. If the shop shows only the 40 static fallback products, the backend API is not reachable from the frontend.

## Docker Development

From the repo root:

```bash
docker compose --env-file .env.development --profile dev up -d
```

Services:

- Frontend: `http://localhost:3000`
- API: `http://localhost:8000`

The API connects to the MongoDB Atlas database configured in `.env.development`.

Stop containers:

```bash
docker compose --env-file .env.development --profile dev down
```

## Docker Production

For the GitHub Actions, Docker Hub, and EC2 deployment setup, see [EC2_DEPLOYMENT.md](EC2_DEPLOYMENT.md).

From the repo root:

```bash
APP_IMAGE=<dockerhub-username>/skydecor-dubai-backend:latest FRONTEND_IMAGE=<dockerhub-username>/skydecor-dubai-frontend:latest docker compose -f docker-compose.prod.yaml --env-file .env.production up -d
```

Production uses MongoDB Atlas through `MONGO_URI`; `docker-compose.prod.yaml` does not start a MongoDB container.

Production traffic flow:

```text
browser -> Nginx :80 on skydecor.me -> frontend:3000 or app:8080 on the Docker network
```

Only Nginx publishes a host port. The frontend and backend are reachable only on the internal Docker network. Nginx forwards `X-Real-IP`, `X-Forwarded-For`, `X-Forwarded-Proto`, and `X-Forwarded-Host`; the backend uses `TRUST_PROXY=1` so Express and rate limiting see the real client IP.

Stop production containers:

```bash
docker compose -f docker-compose.prod.yaml --env-file .env.production down
```

## Kubernetes Deployment

Kubernetes manifests are not currently included in this repository. For a production Kubernetes setup, add manifests or Helm charts for:

- Backend API Deployment and Service
- Frontend Deployment and Service
- MongoDB Atlas or another managed MongoDB database
- ConfigMaps for non-secret runtime configuration
- Secrets for database credentials, API keys, and production environment values
- Ingress for public routing and TLS termination
- HorizontalPodAutoscaler for API/frontend scaling

Recommended namespace:

```bash
kubectl create namespace skydecor
```

Typical deployment flow after manifests are added:

```bash
kubectl apply -n skydecor -f k8s/
kubectl get pods -n skydecor
kubectl get services -n skydecor
```

## AWS Deployment

This project can be deployed on AWS using a container-based architecture:

- Docker Hub for Docker image storage
- Amazon EKS for Kubernetes workloads
- AWS Load Balancer Controller for public ingress
- AWS Secrets Manager or SSM Parameter Store for secrets
- Amazon Route 53 for DNS
- AWS Certificate Manager for TLS certificates
- MongoDB Atlas or a managed/self-hosted MongoDB option for the database

Typical Docker Hub image flow:

```bash
docker build -t skydecor-dubai-backend ./backend
docker tag skydecor-dubai-backend:latest <dockerhub-username>/skydecor-dubai-backend:latest
docker push <dockerhub-username>/skydecor-dubai-backend:latest

docker build -t skydecor-dubai-frontend ./forntend
docker tag skydecor-dubai-frontend:latest <dockerhub-username>/skydecor-dubai-frontend:latest
docker push <dockerhub-username>/skydecor-dubai-frontend:latest
```

## CI/CD Pipeline

The GitHub Actions workflow in `.github/workflows/ci.yaml` validates the Node projects, builds the backend and frontend production Docker images, pushes them to Docker Hub, then SSHes into an EC2 instance to pull and restart `docker-compose.prod.yaml`.

Each deployment pushes both a mutable `latest` tag and an immutable GitHub commit SHA tag. EC2 deploys the SHA tag, so rollback can target a known-good commit image instead of guessing what `latest` currently points to.

Required GitHub repository secrets:

```env
# Docker Hub
DOCKERHUB_USERNAME=devil4035
DOCKERHUB_TOKEN=your-dockerhub-access-token
DOCKERHUB_IMAGE=devil4035/skydecor-dubai-backend
DOCKERHUB_FRONTEND_IMAGE=devil4035/skydecor-dubai-frontend

# EC2 SSH target
EC2_HOST=your-ec2-public-ip-or-domain
EC2_SSH_KEY=-----BEGIN OPENSSH PRIVATE KEY-----
EC2_HOST_FINGERPRINT=SHA256:your-ec2-host-fingerprint

# Production app config
PROD_NGINX_HTTP_PORT=80
PROD_MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/skydecor?retryWrites=true&w=majority
PROD_ALLOWED_ORIGINS=https://skydecor.me,https://www.skydecor.me
```

Add these in GitHub at **Repository Settings -> Secrets and variables -> Actions -> New repository secret**. Do not commit the real values to the repository.

The EC2 instance must have Docker and Docker Compose installed. The deploy workflow writes `.env.production` into `EC2_APP_DIR`, logs in to Docker Hub, pulls the new image, and restarts the production compose stack.

This deployment has no user login, admin account creation, content-management endpoints, or image-upload endpoints. It serves public website data and accepts public enquiries and job applications. The separate admin server manages content and accounts against the same database.

Pipeline stages:

```text
checkout
backend lint
frontend build
docker build
docker push to Docker Hub
copy production compose files
ec2 docker compose pull/up
health-check
```

Rollback example on EC2:

```bash
make prod-rollback \
  BACKEND_IMAGE=<dockerhub-username>/skydecor-dubai-backend:<good-github-sha> \
  FRONTEND_IMAGE=<dockerhub-username>/skydecor-dubai-frontend:<good-github-sha>
```

## Seed Data

The backend includes seed data in `backend/src/data/`.

From `backend/`:

```bash
npm run seed:db
```

There is also a QR-code-specific script alias:

```bash
npm run seed:qrcode
```

## Scripts

Backend scripts:

```bash
npm run dev
npm run start
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run seed:db
```

Frontend scripts:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Useful Docs

- `docs/DOCKERFILE.md`
- `docs/MONGODB_SETUP.md`
- `docs/docs.md`

## Git Notes

This repository ignores local dependencies, build outputs, logs, environment files, local database files, and editor/tooling artifacts. Commit `package-lock.json` files so installs stay reproducible.

### Blog, catalogue and certificate content

From `backend`, run `NODE_ENV=development npm run seed:site-content` to insert the
provided blogs, catalogues and certificates into the development database. The
seed adds missing records by blog slug or library key and does not overwrite
existing content. For production, run the same command with
`NODE_ENV=production` in the backend environment after deploying the new code.
The seed also inserts the existing homepage slides, events, and Design Ideas pages. The public website reads blogs from
`/api/v1/blogs`, catalogues from `/api/v1/catalogs`, certificates from
`/api/v1/certificates`, events from `/api/v1/events`, Design Ideas from
`/api/v1/design-ideas`, and active homepage slides from `/api/v1/home-slides`.
The separately hosted admin server manages these records directly in the shared
database; this website only reads the public content endpoints. See `/api-docs`
for the public endpoint fields. Slide image paths support desktop,
tablet and mobile images; sort order and active status control their display.
Event records support a separate `coverImage`, an `images` gallery, SEO metadata,
and multiple JSON-LD objects in `seo.structuredData`. Public event pages load
published events by slug; content changes are handled by the separate admin
server through the shared database.
Design Ideas use the same SEO fields, a lead image and a gallery of images with
alternative text. Public pages load published records by slug; unpublished
records are managed by the separate admin server.

### Page banners

Inner-page banners are managed through `/api/v1/page-banners`. Each banner uses the full page path, such as `/about-us` or `/products/design-master`; paths are case-insensitive and do not include query parameters. Set `desktop` to an HTTPS image URL or a local `/images/` path. Optional `tablet` and `mobile` images fall back to the larger image when omitted. Existing page artwork remains the default when no record exists or the API is unavailable. Pages without an existing banner display the configured image above their content.

The public `GET /api/v1/page-banners/lookup?path=%2Fabout-us` endpoint serves banner data to the website. Banner records and images are managed by the separate admin server against the shared database. The `/api-docs` page describes the public lookup endpoint.

For example, `POST /api/v1/page-banners` accepts:

```json
{
  "path": "/about-us",
  "desktop": "https://example.com/about-desktop.webp",
  "tablet": "https://example.com/about-tablet.webp",
  "mobile": "https://example.com/about-mobile.webp",
  "breadcrumbs": [
    { "label": "Home", "href": "/" },
    { "label": "About Us" }
  ]
}
```

Breadcrumbs are optional and appear in the supplied order. Use internal paths for links; the final item is displayed as the current page. An omitted or empty array retains the page's existing breadcrumbs. The same `breadcrumbs` field can be supplied when updating a banner.

Production disables automatic MongoDB index creation by default. Before using page-banner data in an environment with `DB_AUTO_INDEX=false`, ensure the shared database has the unique page-path index by running the following in the backend environment:

```sh
NODE_ENV=production npm run db:index-page-banners
```
