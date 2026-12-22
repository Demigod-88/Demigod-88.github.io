export const projects = [
  {
    id: '01', title: 'Atlas Oil & Gas', category: 'Energy Analytics', status: 'Live', art: 'rig',
    color: '#b59aff', dark: '#26174d', glow: '#511ca4', tools: ['Python', 'SQL', 'Power BI'],
    description: 'An end-to-end pipeline that turns fragmented oil and gas production data into a well-level analytics dashboard.',
    flow: ['Production files', 'Validate and normalize', 'Model well-level output', 'Dashboard'],
    repository: 'https://github.com/search?q=atlas+oil+gas&type=repositories',
  },
  {
    id: '02', title: 'Commerce Stream', category: 'Real-time Streaming', status: 'In progress', art: 'cart',
    color: '#59ebd7', dark: '#083d38', glow: '#077264', tools: ['Kafka', 'Spark', 'PostgreSQL'],
    description: 'A streaming pipeline concept that joins orders and inventory events to surface sales and stock changes in near real time.',
    flow: ['Order events', 'Kafka topics', 'Windowed aggregations', 'Live sales metrics'],
  },
  {
    id: '03', title: 'Warehouse Foundry', category: 'Data Modeling', status: 'Planned', art: 'cube',
    color: '#83bbff', dark: '#132b58', glow: '#153f92', tools: ['dbt', 'Snowflake', 'Airflow'],
    description: 'A warehouse blueprint for turning messy source tables into tested, documented models for reporting.',
    flow: ['Source extracts', 'Staging models', 'Tested dbt models', 'Reporting marts'],
  },
  {
    id: '04', title: 'Signal Monitor', category: 'Data Observability', status: 'Planned', art: 'signal',
    color: '#ffb784', dark: '#482a25', glow: '#803a32', tools: ['Python', 'Great Expectations', 'Grafana'],
    description: 'An observability prototype for spotting freshness gaps, anomalous volumes, and schema drift before downstream reports are affected.',
    flow: ['Table checks', 'Capture quality metrics', 'Evaluate thresholds', 'Send alerts'],
  },
] as const

export type Project = typeof projects[number]