window.WHEEL_ELEMENTS = [
  {
    label: "CVE-2026-160619",
    description: "PaperCut patched seven flaws in NG/MF (26.0.8 / 25.0.15) after attackers chained up to four as zero-days for unauthenticated RCE on internet-facing print servers. Lead flaw is Java deserialization (CVSS 9.2); CVE-2026-160620 is a Unicode-handling privilege escalation. Patch immediately; 24.x has no fix path except 26.0.8.",
    reference: "https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/"
  },
  {
    label: "Halo2Shell",
    description: "Unauthenticated RCE chain (CVE-2026-160777) in HaloPSA, actively exploited within a day of the public PoC on Dec 27; attackers gain SYSTEM access and reach MSP client credentials. Halo patched hosted instances; self-hosted servers remain targets and Halo urged taking them offline until patched.",
    reference: "https://www.huntress.com/blog/halo2shell-halopsa"
  },
  {
    label: "CVE-2026-145693",
    description: "Critical XSS (CVSS 9.3) in Outlook on the web for on-premises Exchange Server SE, exploited in the wild since early December; a crafted email run in OWA lets attackers act as the victim. No permanent patch yet; Microsoft's emergency mitigation applies automatically to up-to-date Exchange SE, verify it is enabled.",
    reference: "https://www.infosecurity-magazine.com/news/microsoft-exchange-server/"
  },
  {
    label: "CVE-2026-161211",
    description: "Command injection (CVSS 9.8) in the Nu HTML Checker web service, used in the W3C breach of Dec 19-20 that exposed credentials, databases, emails and source code. CISA added it to KEV on Dec 29; anyone self-hosting the checker must update.",
    reference: "https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html"
  },
  {
    label: "Google Gemini 4 Breach",
    description: "Google disclosed that an intruder used an employee-credential vulnerability to steal code of Gemini 4 Hydrogen and Gemini 4 Carbon from a testing platform on Dec 24-25. Both models are publicly available; no access to unreleased models seen. Investigation with law enforcement ongoing.",
    reference: "https://apnews.com/article/google-ai-hack-cyber-a51f30e04f8287febea1b03cefcbf938"
  },
  {
    label: "Ivanti ITSM ARTEX",
    description: "Ivanti took all cloud ITSM environments offline Dec 21 after an automated AI-tooling attack (including ARTEX) abused legitimate functionality and reached a database of customer-shared credentials; a core infrastructure rebuild is under way. Ivanti says no zero-day was used; customers should rotate shared secrets.",
    reference: "https://www.techradar.com/pro/security/ivanti-forced-to-take-down-itsm-cloud-environments-after-microsoft-flags-attackers-using-artex-hacks"
  },
  {
    label: "CVE-2026-152654",
    description: "Authentication bypass (CVSS 9.8) in SonicWall SMA 1000 management, added to CISA KEV on Dec 28. Unauthenticated attackers with interface access can read configuration, change settings and take over the OS if SSH is reachable. Patches available; restrict management exposure.",
    reference: "https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/"
  },
  {
    label: "CVE-2026-139968",
    description: "Unauthenticated Perl code injection (CVSS 9.3) in Six Apart Movable Type, added to CISA KEV on Dec 28 after confirmed in-the-wild attacks. Patch and block access to mt-wizard.cgi.",
    reference: "https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog"
  },
  {
    label: "CVE-2026-149358",
    description: "Weak built-in privileged credentials in CAREL boss supervisors expose refrigeration and HVAC management to takeover; vendor confirmed zero-day exploitation first seen in November. Added to CISA KEV on Dec 29; OT-heavy exposure, rotate credentials and restrict access.",
    reference: "https://tldrdailynews.com/news/cybersecurity/cybersecurity/cisa-adds-four-exploited-flaws-to-kev-catalog-after-w3c-breach-tkt0puadp6"
  },
  {
    label: "iPhone Stealer Campaign",
    description: "ReconX and iVerify report a widespread iPhone malware campaign using DarkSword/Coruna exploit kits and hiding C2 exfiltration inside brand logo images; thousands of devices in 90+ countries affected by December. Attribution unconfirmed (moderate confidence). Avoid suspicious sites; patch iOS.",
    reference: "https://appleinsider.com/articles/26/12/30/iphone-malware-hides-data-in-company-logo-images"
  }
];

window.WHEEL_TARGET = "CVE-2026-160619";
