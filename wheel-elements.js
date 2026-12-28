window.WHEEL_ELEMENTS = [
  {
    label: "CVE-2026-131524",
    description: "Cisco confirms active exploitation of a CVSS 10.0 unauthenticated RCE (heap overflow) in the VPN web server of Secure Firewall ASA/FTD. Code runs as root; no workaround, patch immediately.",
    reference: "https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/"
  },
  {
    label: "CVE-2026-138442",
    description: "ServiceNow AI Platform sandbox escape (CVSS 9.3), exploited as zero-day before the fix. Unauthenticated attackers can execute arbitrary code; CISA KEV listing with deadline Dec 25.",
    reference: "https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/"
  },
  {
    label: "CVE-2026-156441",
    description: "Missing authentication in Quantum CatDV Server lets unauthenticated attackers create admin accounts; exploited as zero-day in a customer incident (CatDV 10.8.0). Fixed in 10.8.1, but rogue accounts persist after patching.",
    reference: "https://thehackernews.com/2026/12/hackers-exploit-two-quantum-catdv-zero.html"
  },
  {
    label: "CVE-2026-142383",
    description: "FortiWeb path traversal/admin bypass (CVSS 9.8) actively exploited: backdoor admin accounts and stolen config secrets survive patching. Fixed in 8.0.6/7.6.10/7.4.14/7.2.13; audit admin accounts.",
    reference: "https://www.decryptiondigest.com/blog/fortiweb-cve-2026-142383-auth-bypass-backdoor-admin"
  },
  {
    label: "Trellix HX Zero-Day",
    description: "Three critical Trellix HX appliance flaws, incl. SSRF leading to unauthenticated RCE (CVE-2026-13403), confirmed exploited as zero-days. ENISA lists all three as exploited; patches pushed automatically.",
    reference: "https://www.securityweek.com/critical-trellix-vulnerabilities-linked-to-zero-day-attacks/"
  },
  {
    label: "CVE-2026-125615",
    description: "OS command injection in Movable Type's mt-wizard.cgi (CVSS v4 9.3), unauthenticated remote RCE. KEV-listed alongside CVE-2026-144980; CVE-2026-139968 (9.3, unauth Perl code injection) also exploited.",
    reference: "https://thehackernews.com/2026/12/hackers-exploit-two-quantum-catdv-zero.html"
  },
  {
    label: "Adminer Pre-Auth RCE",
    description: "Adminer 6.3.4 fixes a critical (9.8) pre-auth RCE via PostgreSQL connection handling; PoC public. Official Docker image still shipped 6.3.2 with the vulnerable build, exposing many deployments.",
    reference: "https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html"
  },
  {
    label: "CVE-2026-149118",
    description: "Critical unauthenticated RCE in Apache ActiveMQ Classic (5.14.0-5.19.12, 6.0.0-6.4.0) when a WebSocket connector is enabled and reachable. Fixed in 5.19.13 and 6.4.1.",
    reference: "https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html"
  },
  {
    label: "CVE-2026-145459",
    description: "Apple patches MobileBackup flaw in iOS 27.3 that may have been exploited in extremely sophisticated attacks on specific targeted individuals. Reported by Citizen Lab; mercenary spyware suspected.",
    reference: "https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html"
  },
  {
    label: "Vodafone UK Cyberattack",
    description: "Vodafone's UK digital business hit by a cyberattack (Dec 27); extent unclear. Follows a series of UK incidents; ICO data suggests Britain heading for its worst year for cyberattacks.",
    reference: "https://news-ap-20261227-18d1065e"
  }
];

window.WHEEL_TARGET = "CVE-2026-131524";
