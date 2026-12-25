export type ProjectSlug = "barracuda" | "ai-threat-detection" | "oracle-db-security";

export interface Project {
  slug: ProjectSlug;
  title: string;
  meta: string;
  imageAlt: string;
  photo: string;
  depthMap: string;
  signal: string;
  environment: string;
  outcome: string;
  severity: "High" | "Medium" | "Low";
  detectionLogic: {
    observe: string;
    investigate: string;
    respond: string;
  };
  impact: string[];
  summary: string;
  tags: string[];
  source?: string;
  details: string[];
  caseStudy: {
    problem: string;
    environment: string[];
    actions: string[];
    result: string;
    learned: string;
  };
}

export const projects: Project[] = [
  {
    slug: "barracuda",
    title: "Barracuda WAF Security Lab",
    meta: "Feb 2025 – Apr 2025 • Individual Researcher",
    photo: "/images/work-waf-network.jpg",
    depthMap: "/images/depth-waf.jpg",
    imageAlt: "Hexagonal firewall shield grid deflecting incoming attack traffic",
    signal: "Web attack telemetry",
    environment: "DVWA + Barracuda WAF + SMTP alerting",
    outcome: "Repeatable WAF tuning and evidence collection flow",
    severity: "High",
    detectionLogic: {
      observe: "HTTP request pattern, WAF rule hit, source IP behavior",
      investigate: "Validate attack type, target path, request frequency, and block evidence",
      respond: "Tune WAF policy, forward notable events, document recommended action",
    },
    impact: ["Blocked simulated web attacks", "Built email alerting", "Practiced on-prem WAF tuning"],
    summary:
      "Deployed DVWA behind a Barracuda Web Application Firewall and tuned WAF rules to detect and block simulated attacks.",
    tags: ["Barracuda WAF", "DVWA", "DDoS", "XSS", "SMTP", "On-Prem"],
    details: [
      "Deployed DVWA (Damn Vulnerable Web App) behind Barracuda Web Application Firewall",
      "Simulated real-world attacks: DDoS, XSS, file upload bypass, and more",
      "Configured WAF rules to detect and block attacks",
      "Integrated an alert system to send real-time notifications via email using Python SMTP (port 587, 465)",
      "Developed automated Python scripts to send alerts via API and monitor suspicious activities",
      "Understood on-premise WAF setup, alert forwarding, and security policy tuning",
    ],
    caseStudy: {
      problem: "Practice how a SOC analyst validates web attack attempts behind a WAF instead of only trusting a block count.",
      environment: ["DVWA target", "Barracuda Web Application Firewall", "SMTP alerting", "On-prem style lab"],
      actions: [
        "Placed DVWA behind Barracuda WAF and tuned policies for simulated DDoS, XSS, and upload-bypass attempts",
        "Generated attack traffic, reviewed WAF events, and mapped alert context to attack type",
        "Built Python SMTP alerting so notable activity could be forwarded quickly",
      ],
      result: "Produced a repeatable lab flow for WAF policy tuning, alert verification, and evidence collection.",
      learned: "A useful alert needs context: request pattern, rule triggered, source behavior, and recommended next action.",
    },
  },
  {
    slug: "ai-threat-detection",
    title: "AI-based Unsupervised Threat Detection",
    meta: "Jul 2025 – Sep 2025 • R&D Lead (Capstone, FPT University)",
    photo: "/images/work-ai-detection.jpg",
    depthMap: "/images/depth-ml.jpg",
    imageAlt: "Network graph of events with one glowing pink anomaly node",
    signal: "Authentication and SQLi anomalies across 4+ telemetry sources",
    environment: "Wazuh SIEM + pfSense IPS + Python ML + Flask dashboard",
    outcome: "ROC-AUC 0.92 unsupervised detection with real-time alert visualization",
    severity: "High",
    detectionLogic: {
      observe: "Ingested events from 4+ security data sources via Wazuh SIEM and pfSense IPS",
      investigate: "Engineered behavioral features and scored anomalies with Isolation Forest & Autoencoder models",
      respond: "Surfaced brute-force and SQLi patterns in a real-time Flask monitoring dashboard for analyst triage",
    },
    impact: ["Reached ROC-AUC 0.92 without labeled data", "Ingested 4+ security data sources", "Built real-time Flask anomaly dashboard"],
    summary:
      "Detected brute-force and SQL injection attacks without labeled data using Isolation Forest and Autoencoder models (ROC-AUC 0.92), backed by Wazuh SIEM, pfSense IPS, and a Flask dashboard.",
    tags: ["Python", "Scikit-learn", "Pandas", "Isolation Forest", "Autoencoder", "Wazuh SIEM", "pfSense IPS", "Flask"],
    source: "https://github.com/TuanSOC/ProJect-AI-Unsupervised",
    details: [
      "Designed and implemented an end-to-end R&D capstone project detecting Brute-Force and SQL Injection (SQLi) attacks without labeled training data",
      "Trained and evaluated Isolation Forest and Autoencoder models, achieving ROC-AUC 0.92",
      "Ingested security events from 4+ data sources via Wazuh SIEM and pfSense IPS and engineered features using Python and Pandas",
      "Built a Flask web dashboard for real-time anomaly monitoring, scoring inspection, and alert visualization",
      "Demonstrated practical ML-assisted detection paired with analyst-readable context to minimize false positives",
    ],
    caseStudy: {
      problem: "Detect brute-force and SQL injection attacks when labeled attack datasets are unavailable or incomplete in real environments.",
      environment: ["Wazuh SIEM", "pfSense IPS", "Python", "Pandas", "Scikit-learn", "Isolation Forest", "Autoencoder", "Flask"],
      actions: [
        "Ingested and normalized telemetry from 4+ security data sources across Wazuh SIEM and pfSense IPS",
        "Engineered behavioral features and trained unsupervised Isolation Forest and Autoencoder models",
        "Built a Flask dashboard to visualize real-time anomaly scores and alert context for investigation",
      ],
      result: "Achieved ROC-AUC 0.92 on unlabeled brute-force and SQLi detection with an operational monitoring dashboard.",
      learned: "Effective security R&D pairs statistical anomaly models with clean telemetry engineering and analyst-readable triage context.",
    },
  },
  {
    slug: "oracle-db-security",
    title: "Oracle SQL Database Security",
    meta: "Security Lab • On-Prem",
    photo: "/images/work-db-hardening.jpg",
    depthMap: "/images/depth-db.jpg",
    imageAlt: "Locked database cylinder rejecting unauthorized query attempts",
    signal: "Database access risk",
    environment: "Oracle SQL + auditing + injection test cases",
    outcome: "Least-privilege and audit visibility improvements",
    severity: "Medium",
    detectionLogic: {
      observe: "User privileges, audit records, SQL injection test behavior",
      investigate: "Review excessive access, query activity, and control gaps",
      respond: "Apply least privilege, enable auditing, document hardening actions",
    },
    impact: ["Enforced least privilege", "Enabled auditing", "Tested SQL injection risk"],
    summary:
      "Hardened Oracle SQL access controls and auditing to reduce risk from SQL injection and unauthorized queries.",
    tags: ["Oracle SQL", "SQL Injection", "Least Privilege", "Auditing", "Hardening"],
    details: [
      "Implemented database-level security controls on Oracle SQL",
      "Configured user access management, roles, and privileges to enforce least-privilege principle",
      "Enabled auditing of user activities and DML/DQL events",
      "Tested for SQL injection vulnerabilities and applied best practices for hardening",
      "Simulated unauthorized access attempts and monitored logs for anomalies",
      "Compared with MySQL to understand cross-platform security configurations",
    ],
    caseStudy: {
      problem: "Reduce database risk from excessive privileges, weak auditing, and SQL injection testing scenarios.",
      environment: ["Oracle SQL", "Role-based access", "Auditing", "SQL injection test cases", "On-prem lab"],
      actions: [
        "Created role-based access controls and reviewed user privileges against least-privilege principles",
        "Enabled auditing for key user actions and query activity",
        "Tested SQL injection scenarios and documented hardening recommendations",
      ],
      result: "Improved database security posture through clearer access boundaries and audit visibility.",
      learned: "Database hardening is strongest when access design, query testing, and audit review are treated together.",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
