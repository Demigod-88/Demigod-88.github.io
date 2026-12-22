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
    id: 'tullow', role: 'Well Engineering Trainee', organisation: 'Tullow Ghana Limited', period: 'December 2025 – Present', type: 'National Service',
    summary: 'Support well engineering delivery through inventory control, engineering data management, reporting, equipment QA/QC and digitalisation initiatives. Work with senior drilling and completions engineers on data validation, cleaning and analysis.',
    tools: ['Excel', 'Power BI', 'Power Automate', 'Microsoft Forms', 'SharePoint'],
    projects: [
      { title: 'Well Engineering Dashboard', summary: 'Consolidating well engineering information from PDF and Excel sources into management and operational dashboard views.', status: 'In progress', tools: ['Power BI', 'Excel', 'SharePoint'] },
      { title: 'Environment Performance Dashboard', summary: 'Power BI reporting for fuel, solar, food waste and grid electricity, supported by Excel and SharePoint data capture.', status: 'Done', tools: ['Power BI', 'Excel', 'SharePoint'] },
      { title: 'Drilling and Completions Inventory Review', summary: 'Reviewed SAP inventory across Tullow and service-company warehouses, including stock value and long-held items for use or disposal.', status: 'Done', tools: ['SAP', 'Power BI', 'Excel'] },
      { title: 'Completion Equipment Cost Configurator', summary: 'Excel configurator to estimate completion equipment costs by well type, equipment category and vendor.', status: 'Done', tools: ['Excel', 'SharePoint'] },
      { title: 'Mandatory Trainings Workflow', summary: 'Automated tracking and reminders for BOSIET and offshore medical renewals.', status: 'Done', tools: ['Power Automate', 'Excel', 'SharePoint'] },
      { title: 'Front Desk Operations Dashboard', summary: 'Dashboard covering correspondence, visitors, stationery, temporary entry passes and facilities inductions.', status: 'Done', tools: ['Power BI', 'Excel', 'SharePoint'] },
      { title: 'Offshore Chemical Inventory Tracker', summary: 'Tracker for offshore completion and drilling chemicals, including usage and estimated requirements for future wells.', status: 'Done', tools: ['Excel', 'Power Automate', 'SharePoint'] },
      { title: 'Accommodation Contracts and Occupancy Tracker', summary: 'Power BI and Microsoft Lists reporting for hotel contracts, spend and monthly room occupancy.', status: 'Done', tools: ['Power BI', 'Microsoft Lists'] },
    ],
  },
  {
    id: 'total', role: 'Fuel Supply Operations Analyst', organisation: 'TotalEnergies Ghana', period: 'September 2023 – December 2023', type: 'Employment',
    summary: 'Worked with fuel market and pricing data, supported operational reporting across 12+ distribution nodes, developed dashboards and reporting tools, and supported bitumen sample testing.',
    tools: ['Excel', 'Power BI'],
  },
  {
    id: 'educ8', role: 'SOC Analyst', organisation: 'Educ8Africa', period: 'May 2024 – November 2024', type: 'Part-time',
    summary: 'Performed Level 1 SOC activities including SIEM monitoring, alert triage, log analysis, incident escalation, phishing analysis, vulnerability reporting and ticket documentation.',
    tools: ['SIEM', 'Log Analysis', 'Incident Triage'],
  },
  {
    id: 'petromind', role: 'Co-founder / Facilitator', organisation: 'PetroMind Learning Series · Tullow Ghana Limited', period: 'March 2026 – August 2026', type: 'Volunteer',
    summary: 'Facilitated peer learning sessions on offshore drilling and completions.',
    tools: ['Peer Learning', 'Drilling', 'Completions'],
  },
  {
    id: 'harlequin', role: 'Mechanical / Hydraulic Intern', organisation: 'Harlequin Oil and Gas Ltd', period: 'September 2022 – December 2022', type: 'Internship',
    summary: 'Supported stripping, assembly and pressure testing of hydraulic cylinders, plus maintenance of pumps, motors and pneumatic systems in a workshop environment.',
    tools: ['Hydraulics', 'Pneumatics', 'Workshop QA'],
  },
  {
    id: 'knust', role: 'Chair, IT and Digitization Committee', organisation: 'Association of Petrochemical Engineering Students · KNUST', period: 'August 2023 – July 2024', type: 'Volunteer',
    summary: 'Supported peer training and technical enablement in Python, MATLAB, Excel and AutoCAD, including software setup and practical technical support.',
    tools: ['Python', 'MATLAB', 'Excel', 'AutoCAD'],
  },
  {
    id: 'community', role: 'Community Health Volunteer', organisation: 'Beahu, Western Region', period: '2019 – 2022', type: 'Volunteer',
    summary: 'Supported polio immunisation campaigns, malaria prevention education and rural clinic activities.',
    tools: ['Community Outreach', 'Health Education'],
  },
]
