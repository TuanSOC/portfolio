export interface PipelineNode {
  id: string;
  stage: string;
  title: string;
  stack: string;
  metric: string;
  summary: string;
  sampleLog: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  category: 'R&D & AI' | 'Infrastructure' | 'Database & LLM' | 'Network & WAF' | 'SOC & IR';
  title: string;
  period: string;
  role: string;
  headlineMetric: string;
  summary: string;
  tags: string[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  sourceUrl?: string;
  severity?: 'High' | 'Medium';
  signal: string;
  environment: string;
  outcome: string;
  flow: {
    observe: string;
    investigate: string;
    respond: string;
  };
  problem: string;
  actions: string[];
  evidenceSnippet?: string;
  learned: string;
}

export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  focus: string;
  highlights: string[];
  outcomes: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface CredentialItem {
  index: string;
  title: string;
  issuer: string;
  year: string;
  href: string;
}

export const PROFILE = {
  name: 'Pham Minh Tuan',
  nativeName: 'Phạm Minh Tuấn',
  role: 'System & Security Engineer',
  location: 'Ho Chi Minh City, Vietnam',
  availability: 'Available for Full-Time Roles',
  email: 'tinyly90891@gmail.com',
  phone: '+84 981 052 217',
  phoneHref: 'tel:+84981052217',
  cvUrl: '/Pham-Minh-Tuan-CV.pdf',
  github: 'https://github.com/TuanSOC',
  linkedin: 'https://www.linkedin.com/in/tuan-pham-8abb3a335/',
  credly: 'https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url',
  heroSummary:
    'IT engineer with production experience in system administration, virtualization, monitoring and access management, paired with SOC SIEM triage, log analysis, and AI-driven security automation.',
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ai-threat-detection',
    index: '01',
    category: 'R&D & AI',
    title: 'AI-Based Unsupervised Threat Detection',
    period: 'Jul 2025 – Sep 2025',
    role: 'Capstone Lead · FPT University',
    headlineMetric: '0.92 ROC-AUC',
    summary:
      'Detected brute-force and SQL injection attacks without labeled data using Isolation Forest and Autoencoder models across 4+ Wazuh SIEM and pfSense IPS feeds, paired with a Flask monitoring dashboard.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Isolation Forest', 'Autoencoder', 'Wazuh', 'pfSense', 'Flask'],
    featured: true,
    image: '/images/anomaly-topology.jpg',
    imageAlt: 'Isometric minimalist network telemetry topology highlighting a cobalt anomaly cluster',
    sourceUrl: 'https://github.com/TuanSOC/ProJect-AI-Unsupervised',
    severity: 'High',
    signal: 'Authentication bursts and SQLi payloads across 4+ security data sources',
    environment: 'Wazuh SIEM + pfSense IPS + Python ML pipeline + Flask real-time dashboard',
    outcome: 'ROC-AUC 0.92 unsupervised detection with live analyst alert visualization',
    flow: {
      observe: 'Ingested and normalized telemetry from 4+ security data sources via Wazuh SIEM and pfSense IPS.',
      investigate: 'Engineered behavioral request features and scored outliers with Isolation Forest & Autoencoder.',
      respond: 'Surfaced real-time anomaly scores and raw request context in a Flask monitoring dashboard.',
    },
    problem:
      'Security operations rarely have clean labeled attack datasets for shifting brute-force and SQLi behavior, while static signature rules miss novel patterns.',
    actions: [
      'Ingested events from 4+ security data sources via Wazuh SIEM and pfSense IPS and engineered features in Pandas.',
      'Trained and evaluated unsupervised Isolation Forest and Autoencoder models reaching ROC-AUC 0.92.',
      'Built a Flask dashboard for real-time anomaly monitoring and alert visualization.',
    ],
    evidenceSnippet: `$ python evaluate_models.py --dataset wazuh_pfsense_4feeds.parquet
[IsolationForest] ROC-AUC: 0.921 | Unlabeled Brute-Force & SQLi
[Autoencoder]     ROC-AUC: 0.914 | Reconstruction Threshold: 0.043
[Flask Dashboard] Streaming live anomaly alerts -> github.com/TuanSOC/ProJect-AI-Unsupervised`,
    learned:
      'Unsupervised anomaly models become operational only when paired with clean telemetry feature engineering and analyst-readable triage context.',
  },
  {
    id: 'cosigma-telemetry-pam',
    index: '02',
    category: 'Infrastructure',
    title: 'Production Virtualization, Kafka Logging & Teleport PAM',
    period: 'Feb 2026 – Nov 2026',
    role: 'System Administrator · Cosigma',
    headlineMetric: 'Zero-Exposure',
    summary:
      'Operated Proxmox VMs and Docker workloads in production, engineered high-throughput Kafka/RabbitMQ log pipelines into Grafana Alloy + Loki and Zabbix, and secured servers with Teleport PAM, Traefik, and Pangolin tunnels.',
    tags: ['Proxmox', 'Docker', 'Kafka', 'RabbitMQ', 'Grafana Loki', 'Zabbix', 'Teleport PAM', 'Traefik'],
    image: '/images/infra-rack.jpg',
    imageAlt: 'Minimalist modular aluminum and graphite server cluster enclosure with cobalt fiber routing',
    severity: 'High',
    signal: 'Proxmox VM metrics, container streams, and privileged server audit trails',
    environment: 'Proxmox VE + Docker + Kafka/RabbitMQ + Grafana Alloy/Loki + Zabbix + Teleport PAM + Traefik/Pangolin',
    outcome: 'Centralized observability, tuned log throughput, RBAC session recording, and zero directly exposed ports',
    flow: {
      observe: 'Streamed host, VM, and app logs through Kafka topics, RabbitMQ queues, and Grafana Alloy.',
      investigate: 'Monitored node health and anomalous VM metrics through Grafana and Zabbix alert rules.',
      respond: 'Enforced Teleport PAM session recording and published internal services exclusively via Traefik + Pangolin.',
    },
    problem:
      'Fragmented host logs and directly exposed production ports slowed incident investigation and widened the external attack surface.',
    actions: [
      'Managed full Proxmox VM lifecycle and containerized production services on Docker.',
      'Designed Kafka/RabbitMQ topic & queue layouts, consumer groups, and tuned pipeline throughput.',
      'Centralized logging with Grafana Alloy + Loki and built Grafana & Zabbix anomaly alert rules.',
      'Deployed Teleport PAM (RBAC, session recording, audit trail) and Traefik TLS + Pangolin zero-exposure tunnels.',
    ],
    evidenceSnippet: `# Production Architecture (Cosigma · Feb 2026 – Nov 2026)
[Proxmox VMs + Docker] -> [Kafka / RabbitMQ + Alloy] -> [Grafana Loki + Zabbix Alerts]
[External Traffic]     -> [Traefik TLS + Pangolin]   -> [Zero Direct Port Exposure]
[Admin Access]         -> [Teleport PAM RBAC]        -> [Full Session Recording & Audit]`,
    learned:
      'Baking observability, least-privilege PAM, and zero-exposure ingress into infrastructure turns firefighting into structured operations.',
  },
  {
    id: 'oracle-llm-audit',
    index: '03',
    category: 'Database & LLM',
    title: 'Oracle Database Audit Monitoring with LLM',
    period: 'Apr 2025 – Jun 2025',
    role: 'Security Automation Project',
    headlineMetric: 'Teams Real-Time',
    summary:
      'Collected and parsed Oracle Database audit logs in Python, applied an LLM to analyze user privileges and recommend least-privilege policies, and sent real-time anomaly alerts to Microsoft Teams via webhook.',
    tags: ['Oracle Database', 'Python', 'LLM', 'Microsoft Teams Webhook', 'Least Privilege'],
    severity: 'High',
    signal: 'Oracle audit trail anomalies, privilege escalation, and irregular query patterns',
    environment: 'Oracle Database + Python log parser + LLM analyzer + Microsoft Teams Webhook',
    outcome: 'Automated least-privilege account review and instant Teams alerting on anomalous DB behavior',
    flow: {
      observe: 'Collected and parsed Oracle audit logs capturing user activity, role grants, and access patterns.',
      investigate: 'Fed structured audit summaries to an LLM to review account privileges and flag abnormal behavior.',
      respond: 'Generated least-privilege recommendations and pushed real-time anomaly alerts to Microsoft Teams.',
    },
    problem:
      'Manual review of verbose Oracle audit logs rarely catches over-privileged service accounts or off-hours anomalous queries in time.',
    actions: [
      'Built a Python collector and parser extracting user sessions, privileges, and access patterns from Oracle audit logs.',
      'Integrated an LLM review workflow evaluating account permissions and producing concrete least-privilege recommendations.',
      'Connected anomaly detection outputs to Microsoft Teams webhooks for real-time operational notifications.',
    ],
    evidenceSnippet: `[ORACLE-AUDIT-PARSER] user=SVC_REPORTING action=ALTER_USER_PRIVILEGE off_hours=true
[LLM-REVIEW] finding="Excessive DBA role on read-only reporting account"
             recommendation="Revoke DBA; grant SELECT on REPORTING_VIEWS only"
[TEAMS-WEBHOOK] 200 OK -> Security Ops channel alerted in 1.4s`,
    learned:
      'Combining deterministic log parsing with LLM reasoning makes continuous database privilege governance practical at small-team scale.',
  },
  {
    id: 'barracuda-waf-lab',
    index: '04',
    category: 'Network & WAF',
    title: 'Barracuda WAF Security & Alerting Lab',
    period: 'Feb 2025 – Apr 2025',
    role: 'Independent Security Researcher',
    headlineMetric: 'WAF + SMTP',
    summary:
      'Deployed DVWA behind an on-prem Barracuda WAF, simulated DDoS, XSS, and upload-bypass attacks, tuned mitigation policies, and built Python SMTP/API alerting scripts.',
    tags: ['Barracuda WAF', 'DVWA', 'XSS', 'DDoS', 'Python SMTP'],
    severity: 'High',
    signal: 'Malicious HTTP payloads, WAF signature triggers, and burst request floods',
    environment: 'DVWA + Barracuda Web Application Firewall + Python SMTP (ports 587/465)',
    outcome: 'Repeatable on-prem WAF rule tuning, attack verification, and automated alert forwarding',
    flow: {
      observe: 'Captured simulated DDoS, XSS, and file-upload bypass attempts hitting Barracuda WAF.',
      investigate: 'Validated triggered rule IDs, target endpoints, and source IP behavior against logs.',
      respond: 'Tuned WAF blocking rules and dispatched contextual alerts via Python SMTP & API scripts.',
    },
    problem:
      'Trusting WAF block counts alone fails to confirm whether custom policies properly catch evasion payloads or generate analyst-ready context.',
    actions: [
      'Deployed DVWA behind Barracuda WAF and ran structured XSS, DDoS, and file-upload bypass tests.',
      'Tuned security policies and validated block evidence across WAF telemetry.',
      'Built automated Python SMTP/API alerting scripts forwarding attack metadata.',
    ],
    evidenceSnippet: `[WAF-EVENT] rule=XSS-SCRIPT-INJECT action=BLOCKED src=192.168.56.104
target=/dvwa/vulnerabilities/xss_r/ method=GET
[SMTP-DISPATCH] alert forwarded via TLS:587 -> soc-inbox@lab.local`,
    learned:
      'Every useful security alert needs request pattern, rule ID, source behavior, and a concrete verification path.',
  },
  {
    id: 'incident-triage-report',
    index: '05',
    category: 'SOC & IR',
    title: 'SSH Brute-Force Incident Triage Playbook',
    period: 'SOC Sample · INC-2026-0630-114',
    role: 'SOC Analyst Triage & Handoff',
    headlineMetric: '12m Containment',
    summary:
      'End-to-end shift-handoff report correlating 14 failed SSH attempts across pfSense and Wazuh rule 5710 into verified perimeter containment and Teleport PAM hardening.',
    tags: ['Wazuh Rule 5710', 'pfSense', 'Log Correlation', 'Incident Response'],
    severity: 'Medium',
    signal: '14 failed SSH logins for user admin within 3 minutes from 203.0.113.44',
    environment: 'pfSense perimeter firewall + Wazuh SIEM + Teleport PAM remediation',
    outcome: 'Verified zero compromise, blocked source IP at perimeter, and set 24h account watch',
    flow: {
      observe: 'pfSense logged 5 denies; Wazuh rule 5710 fired at 14 failed logins in 3 minutes (T+00:03).',
      investigate: 'Checked source geolocation against VPN egress and verified zero successful auth (T+00:09).',
      respond: 'Blocked 203.0.113.44 at perimeter firewall and enforced 24h watch + Teleport PAM (T+00:12).',
    },
    problem:
      'SSH brute-force alerts require fast, disciplined verification to prove no credential compromise occurred before closing or escalating.',
    actions: [
      'T+00:00 — Identified 5 failed logins for user admin from 203.0.113.44 in pfSense logs.',
      'T+00:03 — Correlated 14 attempts in 180s triggering Wazuh rule 5710 (alert level 10).',
      'T+00:09 — Confirmed zero successful authentication events followed the burst.',
      'T+00:12 — Blocked source IP at perimeter firewall and recommended Teleport PAM key-only access.',
    ],
    evidenceSnippet: `$ grep "203.0.113.44" /var/log/auth/pfsense.log | tail -3
2026-06-30T21:14:02Z deny tcp 203.0.113.44:51322 -> 10.0.4.8:22
2026-06-30T21:14:05Z deny tcp 203.0.113.44:51330 -> 10.0.4.8:22
2026-06-30T21:14:09Z deny tcp 203.0.113.44:51341 -> 10.0.4.8:22

$ wazuh-logtest --rule 5710
alert.level: 10 | srcip: 203.0.113.44 | user: admin | count: 14`,
    learned:
      'Clear timestamps, raw command evidence, and explicit proof of non-compromise make incident handoffs immediately actionable.',
  },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'cosigma',
    period: 'Feb 2026 – Nov 2026',
    role: 'System Administrator',
    organization: 'Cosigma',
    location: 'Ho Chi Minh City',
    focus: 'Production Virtualization, Kafka/Loki Telemetry & Zero-Exposure Access',
    outcomes: [
      'Proxmox & Docker Production Ops',
      'Tuned Kafka / RabbitMQ Log Streaming',
      'Teleport PAM + Traefik / Pangolin',
    ],
    highlights: [
      'Managed the VM lifecycle on Proxmox and ran containerized services on Docker in production.',
      'Built Kafka and RabbitMQ pipelines to collect, normalize, and stream logs and events; designed topic/queue layouts, consumer groups, and tuned throughput.',
      'Centralized logging with Grafana Alloy + Loki; built Grafana and Zabbix dashboards and alert rules for node health, VM metrics, and anomalous behavior.',
      'Deployed Teleport for privileged access management: role-based access, session recording, and audit trails for production servers.',
      'Reduced external attack surface with Traefik (TLS termination, DNS-based routing) and Pangolin tunnels, publishing internal services without exposing them directly.',
    ],
    stack: [
      'Proxmox',
      'Docker',
      'Kafka',
      'RabbitMQ',
      'Grafana Alloy + Loki',
      'Zabbix',
      'Teleport PAM',
      'Traefik',
      'Pangolin',
    ],
  },
  {
    id: 'sws',
    period: 'Sep 2024 – Dec 2024',
    role: 'SOC & Security Research Intern',
    organization: 'South Wave Solution (SWS)',
    location: 'Ho Chi Minh City',
    focus: 'SIEM Monitoring, Alert Triage, CIS Hardening & Perimeter Firewalls',
    outcomes: [
      'ELK & Graylog Alert Triage',
      'CIS Benchmarks Linux Hardening',
      'pfSense & Barracuda Firewall Ops',
    ],
    highlights: [
      'Monitored and analyzed security and network logs in ELK/Kibana and Graylog; triaged and categorized SIEM alerts separating likely threats from false positives.',
      'Audited and hardened Linux servers against CIS Benchmarks.',
      'Configured and maintained firewall rules on pfSense and Barracuda.',
    ],
    stack: ['ELK / Kibana', 'Graylog', 'SIEM Triage', 'CIS Benchmarks', 'Linux', 'pfSense', 'Barracuda'],
  },
  {
    id: 'fpt',
    period: '2021 – 2025',
    role: 'B.Sc. Information Assurance',
    organization: 'FPT University',
    location: 'Ho Chi Minh City',
    focus: 'Network Security, System Hardening, Digital Forensics & ML Threat Detection',
    outcomes: ['ROC-AUC 0.92 Capstone', 'Oracle + LLM Audit Project'],
    highlights: [
      'Completed core coursework in Network Security, System Hardening, OS Security, Web Security, Digital Forensics, and Vulnerability Assessment.',
      'Built unsupervised ML web attack detection (Isolation Forest & Autoencoder) and Oracle Database audit monitoring with LLM + Teams alerts.',
    ],
    stack: ['Network Security', 'OS Security', 'Digital Forensics', 'Vulnerability Assessment'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Systems, Virtualization & Access',
    description: 'Production Linux operations, container orchestration, and audited privileged access.',
    items: ['Linux (Ubuntu, Kali)', 'Windows', 'Proxmox', 'VMware', 'Docker', 'Teleport PAM', 'RBAC & Audit'],
  },
  {
    title: 'Monitoring, Streaming & Databases',
    description: 'High-throughput telemetry pipelines, alerting dashboards, and database security.',
    items: ['Kafka', 'RabbitMQ', 'Grafana & Loki', 'Zabbix', 'Oracle Database', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Security, SOC & Networking',
    description: 'SIEM correlation, incident triage, perimeter firewalls, and packet investigation.',
    items: ['ELK / Wazuh / Graylog', 'Incident Response', 'Digital Forensics', 'TCP/IP · VPN · DNS', 'Traefik & TLS', 'pfSense & Barracuda'],
  },
  {
    title: 'Security Tooling & AI Automation',
    description: 'Offensive/defensive inspection tooling and AI-assisted scripting workflows.',
    items: ['Wireshark & Nmap', 'Burp Suite', 'Metasploit', 'Python & ML', 'LLM Audit Pipelines', 'Claude Code / Codex CLI'],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    index: '01',
    title: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    href: 'https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url',
  },
  {
    index: '02',
    title: 'ISC2 SSCP Specialization',
    issuer: 'ISC2 · Coursera',
    year: '2025',
    href: 'https://www.coursera.org/account/accomplishments/specialization/A569L1FT9TZH',
  },
  {
    index: '03',
    title: 'Core Java Specialization',
    issuer: 'LearnQuest · Coursera',
    year: '2025',
    href: 'https://www.coursera.org/account/accomplishments/specialization/RT4PZTRQAUC3',
  },
  {
    index: '04',
    title: 'Applied Cryptography Specialization',
    issuer: 'University of Colorado · Coursera',
    year: '2024',
    href: 'https://www.coursera.org/account/accomplishments/specialization/RT4PZTRQAUC3',
  },
  {
    index: '05',
    title: 'CyberOps Associate',
    issuer: 'Cisco Networking Academy',
    year: '2023',
    href: 'https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url',
  },
  {
    index: '06',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    year: '2023',
    href: 'https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url',
  },
];
