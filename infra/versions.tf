terraform {
  required_version = ">= 1.5"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }

  # Uncomment and point at an S3 bucket + DynamoDB table once this stops
  # being a solo experiment — local state is fine until then.
  # backend "s3" {
  #   bucket         = "himal-terraform-state"
  #   key            = "himal/terraform.tfstate"
  #   region         = "ap-south-1"
  #   dynamodb_table = "himal-terraform-locks"
  # }
}

provider "aws" {
  region = var.aws_region
}
