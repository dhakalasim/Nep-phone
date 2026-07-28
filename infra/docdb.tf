resource "aws_docdb_subnet_group" "this" {
  name       = "${var.project}-docdb"
  subnet_ids = data.aws_subnets.default.ids
}

resource "aws_docdb_cluster" "this" {
  cluster_identifier     = "${var.project}-docdb"
  engine                 = "docdb"
  master_username        = var.docdb_master_username
  master_password        = var.docdb_master_password
  db_subnet_group_name   = aws_docdb_subnet_group.this.name
  vpc_security_group_ids = [aws_security_group.docdb.id]
  storage_encrypted      = true
  skip_final_snapshot    = true
  apply_immediately      = true
}

resource "aws_docdb_cluster_instance" "this" {
  identifier         = "${var.project}-docdb-0"
  cluster_identifier = aws_docdb_cluster.this.id
  instance_class     = var.docdb_instance_class
}
