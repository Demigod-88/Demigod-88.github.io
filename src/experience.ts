export type ExperienceItem = {
  id: string
  role: string
  organisation: string
  period: string
  type: string
  summary: string
  tools: string[]
  projects?: { title: string; summary: string; status: string; tools: string[] }[]
}

export const experience: ExperienceItem[] = [
  {
    id: 'tullow', role: 'Well Engineering Trainee', organisation: 'Tullow Ghana Limited', period: 'December 2025 – Present', type: 'Employment',
    summary: 'Support well engineering delivery through inventory control, engineering data management, reporting, equipment QA/QC and digitalisation initiatives. Work with senior drilling and completions engineers on data validation, cleaning and analysis.',
    tools: ['Excel', 'Power BI', 'Power Automate', 'Microsoft Forms', 'SharePoint'],
    projects: [
      { title: 'Well Engineering Dashboard (Management and Operations Views)', summary: 'Consolidating well engineering information from PDFs and Excel files into a dashboard with management and operational views.', status: 'In progress', tools: ['Power BI', 'Excel', 'SharePoint'] },
      { title: 'Environment Performance Dashboard', summary: 'Developed a Power BI dashboard for the Environment team to track fuel, solar, food waste and grid electricity, with Excel and SharePoint supporting data capture.', status: 'Done', tools: ['Power BI', 'Excel', 'SharePoint'] },
      { title: 'Drilling and Completions Inventory Review (SAP)', summary: 'Analysed drilling and completion inventory across Tullow and service-company warehouses, including stock value and items held in the system for more than 15 years.', status: 'Done', tools: ['SAP', 'Power BI', 'Excel'] },
      { title: 'Completion Equipment Cost Configurator', summary: 'Built an Excel configurator to estimate completion equipment costs across well types from well schematics, with breakdowns by equipment type and vendor.', status: 'Done', tools: ['Excel', 'SharePoint'] },
      { title: 'Mandatory Trainings Workflow', summary: 'Automated tracking and reminders for BOSIET and offshore medical renewals.', status: 'Done', tools: ['Power Automate', 'Excel', 'SharePoint'] },
      { title: 'Front Desk Operations Dashboard', summary: 'Developed a Power BI dashboard for correspondence, visitors, stationery receipts and issues, temporary entry passes, and facilities inductions.', status: 'Done', tools: ['Power BI', 'Excel', 'SharePoint'] },
      { title: 'Offshore Completion and Drilling Chemical Inventory Tracker', summary: 'Redesigned a chemical inventory tracker for offshore completion and drilling chemicals, recording usage and estimating quantities needed for future wells.', status: 'Done', tools: ['Excel', 'Power Automate', 'SharePoint'] },
      { title: 'Accommodation Contracts, Spend and Occupancy Tracker', summary: 'Built a tracker using Power BI and Microsoft Lists to monitor hotel accommodation contracts and spend, plus monthly room occupancy.', status: 'Done', tools: ['Power BI', 'Microsoft Lists'] },
    ],
  },
  {
    id: 'total', role: 'Fuel Supply Operations Analyst', organisation: 'TotalEnergies Ghana', period: 'September 2023 – December 2023', type: 'Employment',
    summary: 'Worked with fuel market and pricing data including Platts reports; supported operational reporting across 12+ distribution nodes; developed dashboards and reporting tools; and supported bitumen sample testing.',
    tools: ['Excel', 'Power BI'],
  },
  {
    id: 'educ8', role: 'SOC Analyst', organisation: 'Educ8Africa', period: 'May 2024 – November 2024', type: 'Part-time',
    summary: 'Performed Level 1 SOC activities including SIEM monitoring, alert triage, log analysis, incident identification and escalation, phishing analysis, vulnerability reporting, endpoint and network monitoring, and ticket documentation.',
    tools: ['SIEM', 'Log Analysis', 'Incident Triage'],
  },

]
