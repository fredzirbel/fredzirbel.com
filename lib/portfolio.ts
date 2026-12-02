export const projects = [
  {
    slug: 'soc-box',
    name: 'SOC Box',
    subtitle: "The SOC analyst's toolbox",
    repository: 'https://github.com/fredzirbel/SOCBox',
    description:
      'A containerized investigation workspace for URL detonation, multi-source IP enrichment, and Defender XDR/Sentinel KQL generation.',
    tags: ['Python', 'FastAPI', 'Playwright', 'KQL'],
  },
  {
    slug: 'sigil',
    name: 'SIGIL',
    subtitle: 'Detection-as-code for Sigma rules',
    repository: 'https://github.com/fredzirbel/SIGIL',
    description:
      'A pipeline that validates, converts, tests, and maps Sigma detections before they reach production SIEMs.',
    tags: ['Python', 'Sigma', 'MITRE ATT&CK', 'CI/CD'],
  },
  {
    slug: 'homesoc',
    name: 'HomeSOC',
    subtitle: 'Live homelab detection engineering',
    repository: 'https://github.com/fredzirbel/homesoc-platform',
    description:
      'A Proxmox-hosted ELK detection platform that routes OPNsense and Proxmox telemetry through Logstash into Elasticsearch, Kibana, and analyst-ready alerts.',
    tags: ['ELK Stack', 'Proxmox', 'OPNsense', 'Detection'],
  },
] as const;

export const roles = [
  {
    title: 'Principal Security Analyst',
    period: 'Jul 2026 - Present',
    bullets: [
      {
        lead: '16-min average time to investigation.',
        text: '300+ alerts monthly, using an in-house AI platform for triage, correlation, and documentation, with every finding validated against source telemetry.',
      },
      {
        lead: 'Incident response across 200+ environments.',
        text: 'Correlate evidence from 30+ EDR, SIEM, identity, and network products (Cortex XDR, CrowdStrike Falcon, Defender XDR, SentinelOne) to establish scope and root cause.',
      },
      {
        lead: 'Live containment.',
        text: 'Host isolation, credential resets, session revocation, email purge, and file quarantine through a dual-authorization workflow.',
      },
      {
        lead: 'Stakeholder briefings and mentorship.',
        text: 'Communicate findings and remediation to customers during high-priority incidents, and train L1 analysts on investigation workflow and client-ready documentation.',
      },
    ],
  },
  {
    title: 'Senior Security Analyst',
    period: 'Jul 2025 - Jul 2026',
    bullets: [
      {
        lead: '500+ suppression filters.',
        text: 'Built with KVP logic and regex, eliminating thousands of recurring false positives and improving analyst signal quality.',
      },
      {
        lead: 'Attack reconstruction in KQL.',
        text: 'Traced URL clicks, file downloads, and process activity across endpoint, identity, and email telemetry to establish scope and root cause.',
      },
      {
        lead: 'Cross-customer campaign correlation.',
        text: 'Linked IOCs across environments to identify shared phishing and malware campaigns.',
      },
      {
        lead: '3 to 5 high-priority incident calls weekly.',
        text: 'Briefed customer stakeholders on findings, attribution, and remediation.',
      },
    ],
  },
  {
    title: 'Security Analyst',
    period: 'Oct 2024 - Jul 2025',
    bullets: [
      {
        lead: 'Multi-platform triage.',
        text: 'Identity, phishing, malware, and endpoint alerts across 4 EDR and SIEM platforms, escalated with clear scope to senior responders.',
      },
      {
        lead: 'Custom KQL in Sentinel and Defender.',
        text: 'Queries across identity, endpoint, and email telemetry to speed up incident scoping and detection.',
      },
    ],
  },
] as const;

export const earnedCertifications = [
  { name: 'CompTIA SecurityX (CASP+)', org: 'comptia', href: 'https://www.credly.com/badges/c4409a6b-cbc3-440c-ba25-13d478bd55e5' },
  { name: 'CompTIA CySA+', org: 'comptia', href: 'https://www.credly.com/badges/169e383d-80ba-4a0a-b12b-b1cf447bac8e' },
  { name: 'CompTIA PenTest+', org: 'comptia', href: 'https://www.credly.com/badges/8ed7f32d-6a82-4aab-9079-8fec5bcef846/public_url' },
  { name: 'CompTIA Security+', org: 'comptia', href: 'https://www.credly.com/badges/9283e8db-5d15-40a4-af14-5b44b5fcc42c' },
] as const;

export const capabilityGroups = [
  { heading: 'Investigation', items: ['Microsoft Defender XDR', 'CrowdStrike Falcon', 'Palo Alto Networks Cortex XDR', 'SentinelOne Singularity', 'Sumo Logic'] },
  { heading: 'Detection', items: ['Kusto Query Language (KQL)', 'Sigma', 'Microsoft Sentinel', 'Splunk Enterprise Security', 'MITRE ATT&CK'] },
  { heading: 'Engineering', items: ['Python', 'FastAPI', 'Docker', 'GitHub Actions', 'Elastic Stack (ELK)'] },
] as const;
