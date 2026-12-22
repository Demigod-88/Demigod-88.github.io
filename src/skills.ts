export const skillGroups = ['Core', 'Pipelines', 'Warehouses', 'Platform', 'Analytics'] as const
export type SkillGroup = typeof skillGroups[number]

type Skill = { name: string; group: SkillGroup; logo: string; color: string; use: string; featured?: boolean; light?: boolean }
export const skills: Skill[] = [
  { name: 'Python', group: 'Core', logo: 'python', color: '#ffd552', use: 'Extract data from APIs, validate incoming records, and automate repeatable pipeline tasks.', featured: true },
  { name: 'SQL', group: 'Core', logo: 'sql', color: '#aebcff', use: 'Join and aggregate data, model business logic, and inspect data quality close to the source.', featured: true },
  { name: 'PostgreSQL', group: 'Core', logo: 'postgresql', color: '#80bbf0', use: 'Store relational data with explicit schemas and query it with indexes, joins, and window functions.', featured: true },
  { name: 'pandas', group: 'Core', logo: 'pandas', color: '#eac2f8', use: 'Profile, clean, and reshape tabular datasets during ingestion and exploratory analysis.' },
  { name: 'Git', group: 'Core', logo: 'git', color: '#ff967e', use: 'Version pipeline code and models so changes are reviewable and reproducible.' },
  { name: 'Apache Kafka', group: 'Pipelines', logo: 'apachekafka', color: '#e9e6f3', use: 'Decouple producers and consumers with durable, replayable event streams.', featured: true, light: true },
  { name: 'Apache Spark', group: 'Pipelines', logo: 'apachespark', color: '#ff9e71', use: 'Transform large datasets in parallel for batch processing or structured streaming.', featured: true },
  { name: 'Apache Airflow', group: 'Pipelines', logo: 'apacheairflow', color: '#8bebd5', use: 'Orchestrate jobs as dependency graphs with schedules, retries, and backfills.', featured: true },
  { name: 'Apache Flink', group: 'Pipelines', logo: 'apacheflink', color: '#ff9ed9', use: 'Compute stateful, event-time aggregations on continuously arriving data.' },
  { name: 'Apache Beam', group: 'Pipelines', logo: 'apachebeam', color: '#ffb46b', use: 'Express batch and streaming transformations in a portable pipeline model.' },
  { name: 'dbt', group: 'Warehouses', logo: 'dbt', color: '#ff9b83', use: 'Build tested, documented SQL models with clear dependencies from staging to reporting marts.', featured: true },
  { name: 'Snowflake', group: 'Warehouses', logo: 'snowflake', color: '#77dfff', use: 'Run SQL transformations and analytics on a cloud warehouse with independently scalable compute.', featured: true },
  { name: 'BigQuery', group: 'Warehouses', logo: 'bigquery', color: '#9ab7ff', use: 'Analyze large datasets with serverless SQL, partitioning, and clustering.', featured: true },
  { name: 'Databricks', group: 'Warehouses', logo: 'databricks', color: '#ff9485', use: 'Build lakehouse workloads that share governed tables across data engineering and analytics.' },
  { name: 'DuckDB', group: 'Warehouses', logo: 'duckdb', color: '#ffe36f', use: 'Run analytical SQL directly on local Parquet and CSV files without running a database server.' },
  { name: 'Docker', group: 'Platform', logo: 'docker', color: '#75beff', use: 'Package pipelines and their dependencies so they run consistently in development and deployment.', featured: true },
  { name: 'Kubernetes', group: 'Platform', logo: 'kubernetes', color: '#8bb0ff', use: 'Deploy and scale containerized jobs and services with repeatable configuration.' },
  { name: 'Terraform', group: 'Platform', logo: 'terraform', color: '#b99aff', use: 'Review and provision data infrastructure as code across environments.' },
  { name: 'Amazon Web Services', group: 'Platform', logo: 'amazonwebservices', color: '#ffc66c', use: 'Combine object storage, compute, and managed services to host data workloads.' },
  { name: 'Microsoft Azure', group: 'Platform', logo: 'azure', color: '#7dceff', use: 'Host and manage cloud storage, compute, and analytics workloads.' },
  { name: 'Google Cloud', group: 'Platform', logo: 'googlecloud', color: '#9ac0ff', use: 'Connect cloud storage, managed processing, and warehouse services.' },
  { name: 'Power BI', group: 'Analytics', logo: 'powerbi', color: '#ffdc66', use: 'Build semantic models and interactive reports that tie business measures to source data.', featured: true },
  { name: 'Tableau', group: 'Analytics', logo: 'tableau', color: '#a6d1ff', use: 'Explore curated datasets visually and publish dashboards for stakeholders.' },
  { name: 'Apache Superset', group: 'Analytics', logo: 'apachesuperset', color: '#7ae2df', use: 'Build and share SQL-backed dashboards with a browser-based analytics interface.' },
  { name: 'Grafana', group: 'Analytics', logo: 'grafana', color: '#ffba73', use: 'Visualize operational metrics and alert on pipeline or data-quality failures.', featured: true },
  { name: 'Great Expectations', group: 'Analytics', logo: 'greatexpectations', color: '#ffad89', use: 'Define and run data-quality checks against downstream expectations for completeness and types.' },
]