# Reuses the account's default VPC to keep this deployable without a
# networking project first. Fine for a concept deploy; swap in a real
# VPC (private subnets + NAT) before this holds anything you'd miss.

data "aws_vpc" "default" {
  default = true
}

data "aws_subnets" "default" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.default.id]
  }
}
