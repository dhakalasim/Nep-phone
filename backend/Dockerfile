FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app ./app

# Amazon DocumentDB requires TLS; this is the CA bundle needed to verify
# it. Unused (and harmless) when MONGODB_URI points at a plain mongod,
# e.g. in docker-compose local dev.
ADD https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem /app/global-bundle.pem

EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
