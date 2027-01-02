window.WHEEL_ELEMENTS = [
  {
    label: "Halo2Shell",
    description: "Unauthenticated exploit chain (CVE-2026-160777) in self-hosted HaloPSA, exploited within a day of a public PoC on Dec 27; attackers reach SYSTEM level. CISA added it to KEV on Dec 31 with an emergency deadline of Jan 3, 2027; Halo urged self-hosted users to take servers offline until patched.",
    reference: "https://mlq.ai/news/cisa-sets-jan-3-emergency-deadline-for-halopsa-halo2shell-zero-day/"
  },
  {
    label: "Trellix HX Zero-Days",
    description: "Three chained zero-days in Trellix HX Console, led by CVSS 10.0 RCE CVE-2026-13403, were exploited as zero-days in early December and added to CISA KEV on Dec 30 with a federal deadline of Jan 2, 2027. HX Console 10.0.5 and earlier are affected; Trellix has issued mitigations.",
    reference: "https://forethreat.com/news/trellix-hx-zero-day-exploited-cve-2026-13403/"
  },
  {
    label: "CVE-2026-149566",
    description: "Authenticated command injection in the VMware vCenter sendmail workflow, fixed by Broadcom on Dec 17 and exploited in the wild within two weeks; CISA added it to KEV on Dec 30. Fixed in vCenter 8.0 U3n, 9.0.2.0400 and 9.1.2.0100. It is the third exploited vCenter flaw in two months.",
    reference: "https://www.securityweek.com/third-vmware-vcenter-flaw-flagged-as-exploited-in-two-months/"
  },
  {
    label: "PaperCut Zero-Days",
    description: "PaperCut patched seven flaws in NG/MF (26.0.8 / 25.0.15, released Dec 29) after attackers chained up to four as zero-days for RCE on internet-facing print servers in AI-assisted attacks. Some of the exploited flaws were added to CISA KEV on Dec 30.",
    reference: "https://www.bleepingcomputer.com/news/security/papercut-patches-seven-flaws-exploited-in-zero-day-attacks/"
  },
  {
    label: "CVE-2026-90436",
    description: "Pre-auth RCE in Citrix Endpoint Management XenMobile Server (via Apache Axis 1.4) under active exploitation; an attacker used it on Dec 24 to access Citrix's cloud service and copy customer data including stored credentials. Fixed in XenMobile 10.15 RP15 / 10.16 RP10; affected customers should rotate API keys and tokens.",
    reference: "https://support.citrix.com/external/article/CTX697472/citrix-security-advisory-for-impact-of-c.html"
  },
  {
    label: "CVE-2026-152654",
    description: "Authentication bypass (CVSS 9.8) in SonicWall SMA 1000 management REST API, actively exploited; an unauthenticated attacker reaching the management interface can read configuration and hijack the OS when SSH is reachable. Added to CISA KEV on Dec 28; patch per SonicWall SNWLID-2026-0024.",
    reference: "https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/"
  },
  {
    label: "Nu Checker Breach",
    description: "An unknown actor exploited a critical flaw in the W3C Nu Html Checker (CVE-2026-161211) to breach W3C infrastructure and copy password hashes; W3C reset all account passwords. CISA added the flaw, plus GLPI and CAREL boss CVE-2026-149358, to the KEV catalog on Dec 29.",
    reference: "https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html"
  },
  {
    label: "Google Gemini Theft",
    description: "Google disclosed that an attacker used a flaw tied to an employee credential to access a cloud testing environment on Dec 24-25 and copied code for the Gemini 4 Hydrogen and Carbon models. No signs of model tampering or customer-data access; law enforcement is investigating.",
    reference: "https://apnews.com/article/google-ai-hack-cyber-a51f30e04f8287febea1b03cefcbf938"
  },
  {
    label: "ZeroTier Breach",
    description: "ZeroTier disclosed an intrusion into Legacy Central between Dec 18 and 22 via a suspected zero-day; hosted controller keys may have been accessed, allowing network topology changes. Users are urged to recreate their networks and reset MFA; ZeroTier has rotated keys and patched the flaw.",
    reference: "https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html"
  },
  {
    label: "CVE-2026-139968",
    description: "Critical RCE (CVSS 9.8) in Six Apart Movable Type, actively exploited; CISA added it to KEV on Dec 28. Patch immediately and check internet-facing Movable Type instances for compromise.",
    reference: "https://vinish.dev/movable-type-cve-2026-139968-exploited"
  }
];

window.WHEEL_TARGET = "Halo2Shell";
