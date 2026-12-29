window.WHEEL_ELEMENTS = [
  {
    label: "Halo2Shell",
    description: "Unauthenticated RCE (CVE-2026-160777) in self-hosted HaloPSA, actively exploited since Dec 27; chain bypasses auth, creates admin API keys and elevates to SYSTEM. Halo pulled hosted platforms in six regions offline for emergency patching; self-hosted operators were told to take instances offline.",
    reference: "https://gazewire.com/technology-innovation/cybersecurity/halopsa-warns-self-hosted-customers-to-shut-down-servers-as-zero-day-is-exploited"
  },
  {
    label: "PaperCut Zero-Days",
    description: "AI-assisted multi-step exploit chains are actively targeting internet-facing PaperCut NG/MF servers; vendor warned Dec 24. Fixed releases 26.0.8 and 25.0.15 shipped Dec 28/29 after pre-patch exploitation.",
    reference: "https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/"
  },
  {
    label: "SonicWall SMA1000 KEV",
    description: "CISA added an actively exploited SonicWall SMA1000 flaw to the KEV catalog on Dec 28. Canada's Cyber Centre (AV26-1289) flags models 6210, 7210 and 8200v before hotfix 12.4.3-04052; patch or take appliances offline.",
    reference: "https://www.ipcrime.com/2026/12/28/cisa-kev-2026-12-28-3-exploited-vulnerabilities/"
  },
  {
    label: "CVE-2026-139968",
    description: "Movable Type unauthenticated Perl code injection (CVSS 9.3) is exploited; CISA KEV-listed several Movable Type flaws (incl. CVE-2026-125615) on Dec 23. Unpatched CMS deployments face pre-auth RCE; update per Six Apart advisory.",
    reference: "https://cve.socradar.io/cve/CVE-2026-139968"
  },
  {
    label: "Trellix HX Zero-Day",
    description: "Three critical Trellix HX appliance flaws, incl. SSRF leading to unauthenticated RCE (CVE-2026-13403), confirmed exploited as zero-days against internet-accessible appliances. ENISA lists all three as exploited; patches pushed automatically.",
    reference: "https://www.securityweek.com/critical-trellix-vulnerabilities-linked-to-zero-day-attacks/"
  },
  {
    label: "CVE-2026-138442",
    description: "ServiceNow AI Platform unsafe-reflection sandbox escape, exploited as zero-day; unauthenticated remote code execution. CISA KEV-listed Dec 22 with a three-day patch deadline that passed Dec 27 - verify all instances are patched and rotate credentials.",
    reference: "https://shattered.io/servicenow-zero-day-cve-2026-138442-three-day-deadline-passed-dec-27/"
  },
  {
    label: "CVE-2026-147577",
    description: "Fortinet confirms exploitation of an authentication bypass in FortiManager/FortiAnalyzer; attackers can create rogue admin accounts. Stolen config secrets and backdoor accounts can persist after patching - audit admins and rotate secrets.",
    reference: "https://cvewire.com/news/ivanti-itsm-virtual-traffic-manager-critical-rce-auth-bypass"
  },
  {
    label: "LiteLLM Credential Theft",
    description: "Broadcom's 'Mooncrack' campaign targeted internet-facing LiteLLM AI gateways and MCP endpoints via SSRF, Python code injection and SQL injection to steal cloud credentials. In one case attackers stole a master key via CVE-2026-42208 and minted a virtual key with a $1M budget.",
    reference: "https://thehackernews.com/2026/12/react2shell-attacker-steals-litellm.html"
  },
  {
    label: "NHG Health Breach",
    description: "Singapore's public healthcare group NHG Health and IT provider Synapxe disclosed attackers breached a cloud-hosted CRM system three times. Healthcare data exposure is under investigation; additional details remain unconfirmed.",
    reference: "https://patchwire.news/p/584ea72c12e47ea5-attacker-uses-react2shell-to-steal-litellm-master-key-and-ta.html"
  },
  {
    label: "Cacti Admin Creation",
    description: "Critical (CVSS 9.8) flaw in Cacti 1.2.0-1.2.31 behind nginx/PHP-FPM lets unauthenticated visitors create admin accounts; advisory GHSA-qpc4-... published Dec 27 with no patch yet. Restrict access to the web UI and monitor for new admin users.",
    reference: "https://techbytes.app/posts/cacti-flaw-cvss-98-unauthenticated-visitor-creates-an-admin-account/"
  }
];

window.WHEEL_TARGET = "Halo2Shell";
