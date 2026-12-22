export const skillGroups = ['Core', 'Pipelines', 'Warehouses', 'Platform', 'Analytics'] as const
export type SkillGroup = typeof skillGroups[number]

type Skill = { name: string; group: SkillGroup; logo: string; color: string; use: string; level: string; featured?: boolean; light?: boolean }

export const skills: Skill[] = [
  { name: 'Python', group: 'Core', logo: 'python', color: '#ffd552', use: 'Use Python for programming and data work.', level: 'Advanced', featured: true },
  { name: 'SQL', group: 'Core', logo: 'sql', color: '#aebcff', use: 'Query, join and transform relational data.', level: 'Intermediate', featured: true },
  { name: 'PostgreSQL', group: 'Core', logo: 'postgresql', color: '#80bbf0', use: 'Work with relational databases and SQL.', level: 'Intermediate', featured: true },
  { name: 'Microsoft Forms', group: 'Analytics', logo: 'microsoft', color: '#80baff', use: 'Support structured operational data capture.', level: 'Advanced' },
  { name: 'Apache Kafka', group: 'Pipelines', logo: 'apachekafka', color: '#e9e6f3', use: 'Understand event streaming and Kafka-based pipelines.', level: 'Beginner', featured: true, light: true },
  { name: 'Apache Airflow', group: 'Pipelines', logo: 'apacheairflow', color: '#8bebd5', use: 'Learn and apply workflow orchestration concepts.', level: 'Beginner', featured: true },
  { name: 'Kafka Connect', group: 'Pipelines', logo: 'apachekafka', color: '#e9e6f3', use: 'Understand connector-based data movement.', level: 'Awareness' },
  { name: 'Debezium / CDC', group: 'Pipelines', logo: 'debezium', color: '#f4a5c7', use: 'Understand change data capture patterns.', level: 'Awareness' },
  { name: 'Apache Spark / PySpark', group: 'Pipelines', logo: 'apachespark', color: '#ff9e71', use: 'Understand distributed data processing concepts.', level: 'Awareness' },
  { name: 'dbt', group: 'Warehouses', logo: 'dbt', color: '#ff9b83', use: 'Build and organise SQL transformation models.', level: 'Beginner', featured: true },
  { name: 'Databricks', group: 'Warehouses', logo: 'databricks', color: '#ff9485', use: 'Explore lakehouse and data engineering workloads.', level: 'Beginner' },
  { name: 'Snowflake', group: 'Warehouses', logo: 'snowflake', color: '#77dfff', use: 'Understand cloud data warehouse concepts.', level: 'Awareness' },
  { name: 'Data Warehousing', group: 'Warehouses', logo: 'database', color: '#9ab7ff', use: 'Understand warehouse architecture and workloads.', level: 'Beginner' },
  { name: 'Data Modelling', group: 'Warehouses', logo: 'database', color: '#b99aff', use: 'Design data structures and models for analytics.', level: 'Advanced', featured: true },
  { name: 'Docker', group: 'Platform', logo: 'docker', color: '#75beff', use: 'Package and run applications in containers.', level: 'Intermediate', featured: true },
  { name: 'Microsoft Fabric', group: 'Platform', logo: 'microsoft', color: '#e7c86e', use: 'Work with the Microsoft Fabric analytics platform.', level: 'Intermediate', featured: true },
  { name: 'Microsoft Excel', group: 'Analytics', logo: 'microsoft', color: '#80d4a5', use: 'Build operational trackers, models and reports.', level: 'Advanced', featured: true },
  { name: 'Power Query', group: 'Analytics', logo: 'powerquery', color: '#b8a1ed', use: 'Clean and transform data for reporting.', level: 'Intermediate' },
  { name: 'Power BI', group: 'Analytics', logo: 'powerbi', color: '#ffdc66', use: 'Build dashboards, semantic models and reports.', level: 'Expert', featured: true },
  { name: 'DAX', group: 'Analytics', logo: 'dax', color: '#e6bd65', use: 'Create measures and calculations in Power BI.', level: 'Advanced' },
  { name: 'Data Quality', group: 'Analytics', logo: 'database', color: '#8de5d5', use: 'Check data accuracy, consistency and completeness.', level: 'Advanced' },
  { name: 'Microsoft Power Automate', group: 'Analytics', logo: 'microsoft', color: '#80baff', use: 'Automate operational workflows and reminders.', level: 'Intermediate' },
  { name: 'SharePoint', group: 'Analytics', logo: 'sharepoint', color: '#a6c8f0', use: 'Support shared data capture and collaboration.', level: 'Intermediate' },
]
