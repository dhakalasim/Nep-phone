# HIMAL — a concept phone for Nepal

Nepalese phone that's smart. A design study for a smartphone shaped around
Nepal — hardware, "Lokta OS" software concept, and now a small full stack
around it: an Angular frontend, a Python API, MongoDB, and an AWS deployment
to put it on.

`index.html` is the original single-file static version of the concept
site. Everything below is the same content and design, rebuilt as a real
three-tier app.

## Layout

```
frontend/   Angular app (fetches content from the API, has the waitlist form)
backend/    FastAPI + Motor (async MongoDB driver)
infra/      Terraform for an AWS deployment (ECS Fargate, DocumentDB, S3/CloudFront)
docker-compose.yml   Local dev: mongo + api + web, one command
```

The split: static narrative copy (hero, design language, sustainability,
closing) lives in the Angular templates. Things that are genuinely
data — colourways, the spec sheet, Lokta OS's five pillars, and the
"reserve a colourway" waitlist — live in MongoDB behind the API. Reserving
a colourway is a real write; nothing is billed, it just gets stored.

## Run it locally

The fastest path — Docker Compose builds and runs all three services:

```bash
docker compose up -d mongo api web
docker compose run --rm seed   # populates colourways / specs / pillars
```

Open **http://localhost:8081**. The API is at `http://localhost:8000/api`,
Mongo at `localhost:27017`.

### Running each piece by hand instead

```bash
# 1. MongoDB
docker run -d --name himal-mongo -p 27017:27017 mongo:7

# 2. Backend
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python -m app.seed          # one-time
uvicorn app.main:app --reload --port 8000

# 3. Frontend
cd frontend
npm install
npm start                    # ng serve on http://localhost:4200
```

`frontend/public/env.js` sets the API base URL the Angular app reads at
runtime (`window.__env.apiBaseUrl`) — it defaults to
`http://localhost:8000/api`, which matches both paths above.

## Deploying to AWS

`infra/` is Terraform for a small but real deployment:

- **ECS Fargate** runs the FastAPI container behind an **ALB**.
- **DocumentDB** (Mongo-compatible) holds the data, reachable only from the
  API's security group.
- **S3 + CloudFront** serves the Angular build. CloudFront also proxies
  `/api/*` to the ALB, so the site and the API share one HTTPS domain —
  no CORS, no mixed-content issues, no certificate to provision yourself.
- Region defaults to `ap-south-1` (Mumbai) — closest AWS region to Nepal.

```bash
# Build & push the API image
cd backend
aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.ap-south-1.amazonaws.com
docker build -t <account-id>.dkr.ecr.ap-south-1.amazonaws.com/himal-api:latest .
docker push <account-id>.dkr.ecr.ap-south-1.amazonaws.com/himal-api:latest

# Provision everything
cd infra
cp terraform.tfvars.example terraform.tfvars   # set a real docdb password
terraform init
terraform apply

# Build the frontend, point it at the CloudFront domain, and upload it
cd ../frontend
npm run build -- --configuration production
echo "window.__env = { apiBaseUrl: '/api' };" > dist/frontend/browser/env.js
aws s3 sync dist/frontend/browser s3://$(terraform -chdir=../infra output -raw frontend_bucket_name) --delete

# Seed the database once (run from anywhere with network access to DocumentDB —
# e.g. an ECS exec session into the running API task — since DocumentDB has no
# public endpoint)
```

The Terraform doesn't create an ECR image for you on first apply — build
and push the image first, or the ECS service will fail to start until an
image with the `latest` tag exists.

**Cost note:** DocumentDB is the expensive part of this (~$0.29/hr for the
smallest instance, always on). For a cheaper demo deployment, swap
`MONGODB_URI` for a free-tier [MongoDB Atlas](https://www.mongodb.com/atlas)
cluster instead of the `aws_docdb_cluster` in `infra/docdb.tf` — the API
code doesn't care which one it's talking to.

State is local (`infra/*.tfstate`, gitignored) — fine solo, but move to an
S3 backend (commented out in `infra/versions.tf`) before anyone else touches
this.
