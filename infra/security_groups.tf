resource "aws_security_group" "alb" {
  name        = "${var.project}-alb"
  description = "Public HTTP in, forward to the API tasks"
  vpc_id      = data.aws_vpc.default.id

  ingress {
    description = "HTTP from anywhere (CloudFront origin-facing)"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_security_group" "ecs_tasks" {
  name        = "${var.project}-ecs-tasks"
  description = "API containers — only reachable from the ALB"
  vpc_id      = data.aws_vpc.default.id

  ingress {
    description     = "API port from the ALB only"
    from_port       = 8000
    to_port         = 8000
    protocol        = "tcp"
    security_groups = [aws_security_group.alb.id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_security_group" "docdb" {
  name        = "${var.project}-docdb"
  description = "MongoDB port — only reachable from the API tasks"
  vpc_id      = data.aws_vpc.default.id

  ingress {
    description     = "Mongo wire protocol from the API tasks only"
    from_port       = 27017
    to_port         = 27017
    protocol        = "tcp"
    security_groups = [aws_security_group.ecs_tasks.id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}
