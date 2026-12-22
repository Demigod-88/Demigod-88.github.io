export type Project = {
  id: string
  title: string
  category: string
  status: 'In progress' | 'Pending'
  art: 'rig' | 'mesh' | 'wave' | 'cart' | 'signal' | 'cube'
  color: string
  dark: string
  glow: string
  projectType: 'Simulated'
  description: string
  scope: string[]
  tools: string[]
}

export const projects: Project[] = [
  {
    id: '01', title: 'Atlas Energy', category: 'Upstream Oil & Gas Lakehouse', status: 'In progress', art: 'rig',
    color: '#b59aff', dark: '#26174d', glow: '#511ca4', projectType: 'Simulated',
    description: 'A flagship simulated upstream oil and gas data platform. The design brings fragmented operational data into a lakehouse for analytics across wells and production processes.',
    scope: ['Change data capture (CDC)', 'Slowly changing dimensions (SCD Type 2)', 'Data quality checks', 'Upstream operational analytics'],
    tools: ['Microsoft Fabric', 'Google Cloud', 'Kafka', 'Debezium', 'PySpark', 'dbt', 'Power BI'],
  },
  {
    id: '02', title: 'Fallowmesh', category: 'Data Mesh Platform', status: 'Pending', art: 'mesh',
    color: '#59ebd7', dark: '#083d38', glow: '#077264', projectType: 'Simulated',
    description: 'A simulated six-domain data mesh platform with schema registry, master data management/entity resolution and feature-store concepts.',
    scope: ['Six-domain data mesh concept', 'Schema registry', 'Master data management and entity resolution', 'Feature-store concepts'],
    tools: [],
  },
  {
    id: '03', title: 'Castellane Financial', category: 'Fraud Analytics Lakehouse', status: 'Pending', art: 'wave',
    color: '#83bbff', dark: '#132b58', glow: '#153f92', projectType: 'Simulated',
    description: 'A simulated financial-services lakehouse that explores change data capture and fraud analytics patterns for financial transaction data.',
    scope: ['Financial-services lakehouse concept', 'Change data capture (CDC)', 'Fraud analytics'],
    tools: [],
  },
  {
    id: '04', title: 'Galactacuz', category: 'Omnichannel Retail Lakehouse', status: 'Pending', art: 'cart',
    color: '#ffb784', dark: '#482a25', glow: '#803a32', projectType: 'Simulated',
    description: 'A simulated omnichannel retail lakehouse that brings together retail data and explores event-driven ingestion and reverse ETL patterns.',
    scope: ['Omnichannel retail data', 'Microsoft Fabric Eventstream concepts', 'Reverse ETL concepts'],
    tools: ['Microsoft Fabric', 'Eventstream'],
  },
  {
    id: '05', title: 'Dragonforge Online', category: 'Streaming & Game Analytics', status: 'Pending', art: 'signal',
    color: '#d8a5ff', dark: '#321b48', glow: '#743ca1', projectType: 'Simulated',
    description: 'A simulated game telemetry platform for streaming player events and building analytics around player activity and platform operations.',
    scope: ['Game telemetry and player analytics', 'Streaming event processing', 'Failure-injection scenarios', 'Operational runbook concepts'],
    tools: ['Kafka', 'Airflow', 'dbt', 'PostgreSQL', 'Docker'],
  },
  {
    id: '06', title: 'Wyrmhail Rideshare', category: 'Dispatch Streaming & Analytics', status: 'Pending', art: 'cube',
    color: '#8de5d5', dark: '#123c3b', glow: '#167b70', projectType: 'Simulated',
    description: 'A simulated rideshare data platform for dispatch streaming and analytics, designed around a containerised data stack and cloud warehouse technologies.',
    scope: ['Rideshare dispatch events', 'Streaming and analytics backbone', 'Containerised platform concept'],
    tools: ['Docker', 'Databricks', 'Snowflake'],
  },
]
