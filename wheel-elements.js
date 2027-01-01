window.WHEEL_ELEMENTS = [
  {
    label: "Halo2Shell",
    description: "Unauthenticated RCE chain (CVE-2026-160777) in self-hosted HaloPSA, exploited within a day of a public PoC on Dec 27; attackers reach SYSTEM and can steal MSP client credentials. Hosted instances are patched; Halo urged self-hosted users to take servers offline until patched.",
    reference: "https://www.huntress.com/blog/halo2shell-halopsa"
  },
  {
    label: "PaperCut Zero-Days",
    description: "PaperCut patched seven flaws in NG/MF (26.0.8 / 25.0.15) after attackers chained up to four as zero-days for RCE on internet-facing print servers; lead flaw CVE-2026-160619 (CVSS 9.2). CISA added the exploited flaws to the KEV catalog on Dec 30.",
    reference: "https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/"
  },
  {
    label: "GHSA-cj62-77f8-5j8p",
    description: "Livewire 4.3.2 to 4.4.13 allowed unauthenticated RCE in Laravel apps exposing a WithPagination component; crafted type metadata led to arbitrary PHP execution. Fixed in 4.4.14; no exploitation confirmed at disclosure.",
    reference: "https://github.com/livewire/livewire/security/advisories/GHSA-cj62-77f8-5j8p"
  },
  {
    label: "CVE-2026-149118",
    description: "Critical unauthenticated RCE in Apache ActiveMQ Classic (5.14.0-5.19.12, 6.0.0-6.4.0) via the WebSocket connector, which many deployments enable. Fixed in 5.19.13 and 6.4.1; public PoC exists since late December, exploitation not yet confirmed.",
    reference: "https://www.redtigersecurity.com/advisory/apache-activemq-websocket-rce-cve-2026-149118"
  },
  {
    label: "KEV Trellix/vCenter",
    description: "CISA added eight actively exploited flaws to the KEV catalog on Dec 30, hitting Trellix HX Console, PaperCut NG/MF and VMware vCenter, with patch deadlines starting Jan 2. Federal agencies must remediate per BOD 22-01 timelines.",
    reference: "https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/"
  },
  {
    label: "CVE-2026-152654",
    description: "Authentication bypass (CVSS 9.8) in SonicWall SMA 1000 appliances, actively exploited; an attacker reaching the management REST API can read configuration and change settings without logging in. Added to CISA KEV on Dec 29 with a January deadline.",
    reference: "https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html"
  },
  {
    label: "Nu Checker Breach",
    description: "An unknown actor exploited a critical RCE in the W3C Nu Html Checker (GHSA-h42g-x9f9-rgvr) on Dec 19-20 to breach W3C infrastructure; CISA added the flaw plus GLPI and CAREL bugs to KEV on Dec 29.",
    reference: "https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html"
  },
  {
    label: "Google Gemini Theft",
    description: "Google disclosed that an attacker used a flaw tied to an employee credential to access a cloud testing environment on Dec 24-25 and copied code for the Gemini 4 Hydrogen and Carbon models. No signs of model tampering or customer-data access; law enforcement is investigating.",
    reference: "https://apnews.com/article/google-ai-hack-cyber-a51f30e04f8287febea1b03cefcbf938"
  },
  {
    label: "CVE-2026-81735",
    description: "Critical RCE in ByteDance's AI agent framework, fixed July 1, was added to CISA KEV on Dec 26 after VulnCheck observed active exploitation. Outdated, unpatched deployments remain targets.",
    reference: "https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-rce-flaw-in-bytedance-ai-agent/"
  },
  {
    label: "CVE-2026-145717",
    description: "F5 out-of-band patched a critical unauthenticated RCE (CVSS 9.8) in BIG-IP APM when a VDI profile is provisioned; F5 confirmed exploitation before the patch. Fixed version 10.160.5.1; CISA KEV deadline has passed, patching remains urgent.",
    reference: "https://my.f5.com/manage/s/article/K000163963"
  }
];

window.WHEEL_TARGET = "Halo2Shell";
