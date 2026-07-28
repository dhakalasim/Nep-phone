output "ecr_repository_url" {
  value = aws_ecr_repository.backend.repository_url
}

output "alb_dns_name" {
  value = aws_lb.api.dns_name
}

output "cloudfront_domain_name" {
  description = "The single public URL for both the site and /api/* — this is what you visit."
  value       = aws_cloudfront_distribution.frontend.domain_name
}

output "frontend_bucket_name" {
  value = aws_s3_bucket.frontend.bucket
}

output "docdb_endpoint" {
  value     = aws_docdb_cluster.this.endpoint
  sensitive = true
}
