window.WHEEL_ELEMENTS = [
  {
    label: "Halo2Shell",
    description: "Unauthenticated RCE chain (CVE-2026-160777) in HaloPSA, actively exploited within a day of a public PoC on Dec 27. Attackers gain SYSTEM-level shell access and can reset admin passwords. Hosted instances are patched; self-hosted operators must apply the fix and check IoCs.",
    reference: "https://www.securityweek.com/halopsa-zero-day-halo2shell-exploited-one-day-after-disclosure/"
  },
  {
    label: "CVE-2026-152654",
    description: "Authentication bypass (CVSS 9.8) in SonicWall SMA 1000 management interface, added to CISA KEV on Dec 28. Unauthenticated attackers with interface access can read configuration, change security settings and take over the OS if SSH is reachable. Patches available.",
    reference: "https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html"
  },
  {
    label: "CVE-2026-139968",
    description: "Unauthenticated Perl code injection (CVSS 9.3) in Six Apart Movable Type, added to CISA KEV on Dec 28. Six Apart confirmed active exploitation; JPCERT/CC reported in-the-wild attacks on Dec 24. Patch and block access to mt-wizard.cgi.",
    reference: "https://securityaffairs.com/206828/security/u-s-cisa-adds-sonicwall-sma1000-six-apart-movable-type-and-rocket-flaws-to-its-known-exploited-vulnerabilities-catalog.html"
  },
  {
    label: "CVE-2026-155261",
    description: "Missing authentication in Rocket Terminal Emulator Web Edition allows unauthenticated attackers to abuse the app as a proxy for arbitrary WebSocket/TCP connections. CISA added it to KEV on Dec 28 after reported exploitation. Fix in RTE Web 10.3.1.5.",
    reference: "https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html"
  },
  {
    label: "CVE-2026-161211",
    description: "Command injection in Nu.Validator checker web service: unauthenticated attackers can supply a malicious schema for arbitrary command execution. CISA added it to KEV on Dec 29 with a federal patch deadline of Jan 1, 2027.",
    reference: "https://www.ipcrime.com/2026/12/29/cisa-kev-2026-12-29-4-exploited-vulnerabilities/"
  },
  {
    label: "GLPI GenericObject",
    description: "PHP code injection via locale files in the GLPI GenericObject plugin, observed chained with an authorization weakness for unauthenticated RCE. Added to CISA KEV on Dec 29; federal deadline Jan 1, 2027.",
    reference: "https://www.ipcrime.com/2026/12/29/cisa-kev-2026-12-29-4-exploited-vulnerabilities/"
  },
  {
    label: "CVE-2026-149358",
    description: "Weak, predictable credentials for a built-in privileged account in CAREL boss supervisors expose refrigeration and HVAC management interfaces to administrative takeover. Added to CISA KEV on Dec 29 amid confirmed exploitation; OT-relevant exposure.",
    reference: "https://www.ipcrime.com/2026/12/29/cisa-kev-2026-12-29-4-exploited-vulnerabilities/"
  },
  {
    label: "PaperCut Zero-Days",
    description: "PaperCut patched seven flaws in NG/MF (26.0.8, 25.0.15) after attackers chained up to four as zero-days for RCE on internet-facing servers. PaperCut and Anthropic describe AI-assisted development of complex multi-step attacks. Update immediately.",
    reference: "https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/"
  },
  {
    label: "Trellix HX Zero-Day",
    description: "Three critical Trellix HX flaws (CVE-2026-13403 SSRF/RCE, CVE-2026-107105 and CVE-2026-107101 auth bypass); Trellix confirmed zero-day exploitation on Dec 5 via unauthenticated remote takeover of internet-facing appliances. Patches shipped Dec 7-12; ENISA lists all three as exploited.",
    reference: "https://www.securityweek.com/critical-trellix-vulnerabilities-linked-to-zero-day-attacks/"
  },
  {
    label: "Citrix Endpoint Mgmt",
    description: "Citrix confirmed data theft from its Endpoint Management cloud service and urged all customers of the service to rotate credentials. Scope and actor attribution remain unconfirmed; disclosed Dec 29.",
    reference: "https://www.ipcrime.com/2026/12/29/cisa-kev-2026-12-29-4-exploited-vulnerabilities/"
  }
];

window.WHEEL_TARGET = "Halo2Shell";
