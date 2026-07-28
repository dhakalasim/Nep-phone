variable "aws_region" {
  description = "ap-south-1 (Mumbai) is the closest AWS region to Nepal — lowest latency for the actual audience."
  type        = string
  default     = "ap-south-1"
}

variable "project" {
  type    = string
  default = "himal"
}

variable "backend_image_tag" {
  description = "Tag pushed to ECR for the FastAPI image (see README for the build/push commands)."
  type        = string
  default     = "latest"
}

variable "docdb_master_username" {
  type    = string
  default = "himal_admin"
}

variable "docdb_master_password" {
  description = "Set via TF_VAR_docdb_master_password or a terraform.tfvars file that is not committed."
  type        = string
  sensitive   = true
}

variable "docdb_instance_class" {
  description = "Smallest DocumentDB instance class; still ~$0.29/hr on-demand in ap-south-1 at time of writing."
  type        = string
  default     = "db.t4g.medium"
}
