export type ProjectEntry = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  external: boolean;
  status: string;
  note: string;
  group?: string;
  side: "red" | "blue" | "reverse" | "other";
};

export type SkillCategory = {
  title: string;
  summary: string;
  items: string[];
};

export type ArticleEntry = {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  date: string;
  excerpt: string;
  focus: string;
};

export type CveEntry = {
  id: string;
  title: string;
  product: string;
  productLogo: string;
  productRepo: string;
  productStars: number;
  severity: "low" | "medium" | "high" | "critical";
  cvss: number;
  cvssVector: string;
  cwe: string;
  date: string;
  affected: string;
  description: string;
  descriptionEn: string;
  advisoryUrl: string;
  references: Array<{ label: string; href: string }>;
};

export type WriteupType = "htb" | "ctf" | "prolab";
export type HTBDifficulty = "Easy" | "Medium" | "Hard" | "Insane";
export type MachineOS = "Linux" | "Windows";

export type WriteupEntry = {
  slug: string;
  title: string;
  type: WriteupType;
  platform: string;
  date: string;
  excerpt: string;
  focus: string;
  spoiler?: boolean;
  // HTB specific
  difficulty?: HTBDifficulty;
  os?: MachineOS;
  // CTF specific
  ctfEvent?: string;
  // ProLab specific (tier/track HTB, ex: "Red Team Operator I")
  tier?: string;
};

export type NavigationItem = {
  href?: string;
  label: string;
  description?: string;
  badge?: string;
  children?: NavigationItem[];
};

export type RailLink = {
  href: string;
  label: string;
};

export type RailFact = {
  label: string;
  value: string;
};

export type RailContext = {
  eyebrow: string;
  title: string;
  summary: string;
  anchors: RailLink[];
  facts: RailFact[];
  related: Array<RailLink & { meta: string }>;
};

export const siteProfile = {
  name: "Killian '0xbbuddha' Prin-Abeil",
  handle: "0xbbuddha",
  tagline:
    "Base de connaissances personnelle autour de la sécu offensive, du tooling, des writeups et des notes de terrain.",
  intro:
    "Étudiant en Mastère cybersécurité à Oteria et alternant en Offensive Security chez Almond. J'y range mes projets, mes retours d'expérience et ce que j'apprends en construisant des outils.",
  currentStudy: "Mastère cybersécurité @ Oteria",
  currentRole: "Offensive Security @ Almond",
  territory: "France",
  focus: [
    "Red / Purple Team tooling",
    "SOC & détection",
    "Active Directory",
    "Labs & writeups",
  ],
};

export const socialLinks = [
  {
    kind: "github" as const,
    label: "GitHub",
    href: "https://github.com/0xbbuddha",
  },
  {
    kind: "linkedin" as const,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/killianprinabeil",
  },
];

export const projects: ProjectEntry[] = [
  // ── Red Team ──────────────────────────────────────────────────────────────
  {
    title: "rpcclient-ng",
    description:
      "Client MS-RPC offensif pour l'Active Directory (recon + abuse), réécriture Go de rpcclient : SAMR/LSA/srvsvc, sweep et write ops en binaire statique.",
    tags: ["Active Directory", "Go", "MS-RPC", "Red Team"],
    href: "https://github.com/0xbbuddha/rpcclient-ng",
    external: true,
    status: "AD MS-RPC client",
    note: "Reprendre rpcclient et le repenser pour l'offensif : fallback automatique, flags décodés et rapport de recon en une commande.",
    side: "red",
  },
  {
    title: "BashHound-CE",
    description:
      "Collecteur Active Directory pour BloodHound Community Edition, écrit entièrement en Bash.",
    tags: ["BloodHound", "AD", "Bash", "Red Team"],
    href: "https://github.com/0xbbuddha/BashHound-CE",
    external: true,
    status: "AD collector",
    note: "Une exploration technique sur LDAP, ASN.1 et les graphes AD sans dépendance lourde.",
    side: "red",
  },
  {
    title: "GoFenrir",
    description:
      "Framework d'énumération et d'attaque Active Directory en Go, inspiré de NetExec et distribué en binaire unique via Manticore.",
    tags: ["Active Directory", "Go", "Red Team"],
    href: "https://github.com/0xbbuddha/GoFenrir",
    external: true,
    status: "AD framework",
    note: "Portable et sans dépendances - un binaire unique pour couvrir l'essentiel de la reconnaissance AD.",
    side: "red",
  },
  {
    title: "Bashket",
    description:
      "Bibliothèque réseau offensive en Bash pur - sans binaire, sans compilation - ciblant Active Directory et les opérations red team.",
    tags: ["Red Team", "Bash", "Active Directory"],
    href: "https://github.com/0xbbuddha/Ensh",
    external: true,
    status: "Bash offensive lib",
    note: "Reproduire des comportements réseau AD offensifs en Bash pur pour des contextes sans compilation.",
    side: "red",
  },
  {
    title: "Aphrodite",
    description:
      "Agent Mythic C2 cross-platform écrit en Nim, tournant sur Linux et Windows. Hephaestus (loader Nim dédié) reçoit le shellcode via donut, le chiffre et l'injecte en mémoire.",
    tags: ["Mythic C2", "Nim", "Red Team"],
    href: "https://github.com/0xbbuddha/Aphrodite",
    external: true,
    status: "Mythic agent",
    note: "Loader dédié Hephaestus (https://github.com/0xbbuddha/Hephaestus) - projet orienté design d'implant et internals du protocole C2.",
    side: "red",
  },
  {
    title: "Notion",
    description:
      "Profile Mythic C2 utilisant l'API Notion comme canal covert - Living off Trusted Sites intégré à Mythic.",
    tags: ["Mythic C2", "LoTS", "Python"],
    href: "https://github.com/0xbbuddha/Notion",
    external: true,
    status: "C2 profile",
    note: "Détourner un SaaS de confiance comme transport C2 pour passer sous les radars réseau.",
    group: "Profiles C2 Mythic",
    side: "red",
  },
  {
    title: "Chess.com",
    description:
      "Profile Mythic C2 utilisant Chess.com comme canal covert - payloads encodés en positions FEN stockés en parties PGN, impersonation TLS Chrome via curl_cffi.",
    tags: ["Mythic C2", "LoTS", "Python"],
    href: "https://github.com/0xbbuddha/Chess.com",
    external: true,
    status: "C2 profile",
    note: "Encoder les payloads en positions FEN pour cacher les communications C2 dans du trafic chess légitime.",
    group: "Profiles C2 Mythic",
    side: "red",
  },
  {
    title: "Mugen",
    description:
      "Framework C2 de post-exploitation open-source, fork communautaire de Havoc (GPL-3.0) : teamserver Go, agent Demon (Windows) et Tengu (Linux).",
    tags: ["C2", "Post-Exploitation", "Go", "Red Team"],
    href: "https://github.com/MugenFramework/Mugen",
    external: true,
    status: "C2 framework",
    note: "Reprise communautaire de Havoc après son passage en licence commerciale.",
    side: "red",
  },
  {
    title: "Nihil",
    description:
      "Environnement de pentest complet avec images Docker et stack de labo pour tests d'intrusion reproductibles.",
    tags: ["Pentest", "Docker", "Python"],
    href: "https://github.com/TheNullPigeons",
    external: true,
    status: "Pentest lab",
    note: "Pensé pour prototyper vite, casser vite, reconstruire proprement.",
    side: "red",
  },
  {
    title: "PantheonLab",
    description:
      "Lab immersif AD + Linux sur le thème de la mythologie grecque, avec déploiement Ansible/Vagrant et documentation.",
    tags: ["Lab", "Active Directory", "Vagrant", "Ansible"],
    href: "https://0xbbuddha.github.io/pantheon-lab.github.io/index.html",
    external: true,
    status: "Training lab",
    note: "Un terrain de jeu pour documenter des chaînes d'attaque crédibles sans perdre la reproductibilité.",
    side: "other",
  },
  {
    title: "FreeMalwares",
    description:
      "Projet en C dédié à l'étude pédagogique de techniques d'obfuscation et d'évasion en environnement contrôlé.",
    tags: ["C", "Maldev", "Educatif"],
    href: "https://github.com/FreeMalwares",
    external: true,
    status: "Maldev research",
    note: "Approche strictement éducative pour comprendre les mécanismes, pas pour les industrialiser.",
    side: "other",
  },
  {
    title: "ArchimedeaOS",
    description:
      "Distribution Arch Linux orientée Purple Team pour disposer d'un environnement cohérent pendant les exercices red/blue.",
    tags: ["Purple Team", "Arch Linux", "Distribution"],
    href: "https://github.com/ArchimedeaOS-Development",
    external: true,
    status: "Purple Team OS",
    note: "Base d'outillage unifiée pour labs et expérimentations offensives.",
    side: "other",
  },
  // ── Blue Team ─────────────────────────────────────────────────────────────
  {
    title: "Wazuh-cli",
    description:
      "CLI et dashboard TUI temps réel pour l'API REST Wazuh - gestion d'agents, alertes, vulnérabilités et réponses actives depuis le terminal.",
    tags: ["SOC", "Wazuh", "Go"],
    href: "https://github.com/0xbbuddha/Wazuh-cli",
    external: true,
    status: "SIEM CLI",
    note: "Gérer un environnement Wazuh complet en ligne de commande sans passer par l'interface web.",
    side: "blue",
  },
  {
    title: "WazuhHound",
    description:
      "Collecteur OpenGraph BloodHound CE pour Wazuh - mappe agents, groupes, nœuds de cluster, RBAC et utilisateurs OpenSearch depuis l'API REST Wazuh dans un graphe compatible BloodHound, exposant chemins d'escalade de privilèges et topologie d'infrastructure.",
    tags: ["SOC", "Wazuh", "BloodHound", "OpenGraph"],
    href: "https://github.com/0xbbuddha/WazuhHound",
    external: true,
    status: "BloodHound collector",
    note: "Auditer l'infrastructure Wazuh/OpenSearch avec des requêtes Cypher - même workflow que BloodHound AD.",
    side: "blue",
  },
  // ── Reverse ───────────────────────────────────────────────────────────────
  {
    title: "c0ffee-audio",
    description:
      "Reverse-engineering du protocole BLE/GATT des enceintes Bluetooth Marshall pour les piloter sous Linux (ANC, EQ, batterie).",
    tags: ["Reverse", "BLE", "Bluetooth", "Go"],
    href: "https://github.com/c0ffee-audio",
    external: true,
    status: "Hardware RE",
    note: "Rendre le matériel audio Marshall contrôlable hors des apps officielles, protocole documenté.",
    side: "reverse",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "SOC & Détection",
    summary:
      "Construire des signaux utiles, faire remonter les alertes pertinentes et garder un niveau de lisibilité correct côté analyste.",
    items: ["Wazuh", "CrowdSec", "SIEM", "Alerting", "Incident Response"],
  },
  {
    title: "Pentest & Offensive Web",
    summary:
      "Reconnaissance, énumération, exploitation et restitution avec un souci constant du pourquoi, pas seulement du comment.",
    items: ["Reconnaissance", "Enumeration", "Exploitation", "Post-exploitation"],
  },
  {
    title: "Pentest & Offensive AD",
    summary:
      "Chaînes d'attaque Active Directory, abuse paths, privilèges et pivots après accès initial.",
    items: ["Reconnaissance", "Enumeration AD", "Acces initial", "Privesc", "Persistance"],
  },
  {
    title: "Systeme & Réseau",
    summary:
      "Infra de labo, outillage système, déploiement et hygiène de build pour pouvoir tester vite sans perdre la maîtrise.",
    items: ["Linux", "Shell", "Docker", "Vagrant", "Ansible", "Reseau"],
  },
  {
    title: "Langages & Outils",
    summary:
      "Construire les briques soi-même quand il faut descendre d'un niveau pour comprendre ou adapter le workflow.",
    items: ["Python", "C", "Bash", "PowerShell", "Go", "CMake", "Git"],
  },
];

export const cves: CveEntry[] = [
  {
    id: "CVE-2026-155918",
    title: "Privilege Escalation via SSSD Defaults Query Failure",
    product: "Sudo",
    productLogo: "/sudo-logo.png",
    productRepo: "https://github.com/sudo-project/sudo",
    productStars: 1759,
    severity: "high",
    cvss: 7.3,
    cvssVector: "CVSS:4.0/AV:L/AC:H/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N",
    cwe: "CWE-636 Not Failing Securely ('Failing Open')",
    date: "2026-12-18",
    affected: "sudo >= 1.8.6, <= 1.9.17p2",
    description:
      "Contournement des Defaults locaux : sudo_sss_getdefs() traite une requête SSSD cn=defaults en échec comme non fatale. Un utilisateur avec une règle sudo SSSD peut geler son process sudo via le freezer cgroup v2 jusqu'à ce que sssd_sudo droppe la connexion, perdre runas_default et exécuter des commandes en root.",
    descriptionEn:
      "Local Defaults bypass: sudo_sss_getdefs() treats a failed SSSD cn=defaults query as non-fatal. A user with an SSSD sudo rule can freeze their sudo process via the cgroup v2 freezer until sssd_sudo drops the connection, losing runas_default and running commands as root.",
    advisoryUrl:
      "https://www.vulncheck.com/advisories/sudo-1.8.6-through-1.9-17p2-privilege-escalation-via-sssd-defaults-query-failure",
    references: [
      {
        label: "Commit 202323b",
        href: "https://github.com/sudo-project/sudo/commit/202323bcec3d0b150a24e0f50873ffc98e55ee74",
      },
      {
        label: "Commit f18a2a7",
        href: "https://github.com/sudo-project/sudo/commit/f18a2a7479d03cb101b9850ac7cec35c42ac3a3b",
      },
    ],
  },
  {
    id: "CVE-2026-155025",
    title: "Double Free via DSO-Based Intercept Cleanup",
    product: "Sudo",
    productLogo: "/sudo-logo.png",
    productRepo: "https://github.com/sudo-project/sudo",
    productStars: 1759,
    severity: "high",
    cvss: 7.3,
    cvssVector: "CVSS:4.0/AV:L/AC:H/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N",
    cwe: "CWE-415 Double Free",
    date: "2026-12-17",
    affected: "sudo >= 1.9.9, <= 1.9.17p2",
    description:
      "Double free dans l'implémentation DSO d'intercept (exec_intercept.c). Un utilisateur local sous politique intercept ou log_subcmds peut sauter l'échange InterceptHello pour déclencher un use-after-free puis un double free, corrompre le heap et crasher sudo.",
    descriptionEn:
      "Double free in the DSO-based command intercept implementation (exec_intercept.c). Local users under intercept or log_subcmds policies can skip the InterceptHello exchange to trigger use-after-free and double free, corrupting heap memory and crashing sudo.",
    advisoryUrl:
      "https://www.vulncheck.com/advisories/sudo-1.9.9-through-1.9-17p2-double-free-via-dso-based-intercept-cleanup",
    references: [
      {
        label: "Commit 508b567",
        href: "https://github.com/sudo-project/sudo/commit/508b5673d73d3caece10ccc3ab46297e34337763",
      },
    ],
  },
  {
    id: "CVE-2026-149763",
    title: "NULL Pointer Dereference in sudo_logsrvd via RestartMessage",
    product: "Sudo",
    productLogo: "/sudo-logo.png",
    productRepo: "https://github.com/sudo-project/sudo",
    productStars: 1759,
    severity: "high",
    cvss: 8.7,
    cvssVector: "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N",
    cwe: "CWE-476 NULL Pointer Dereference",
    date: "2026-12-10",
    affected: "Sudo >= 1.9.8, <= 1.9.17p2",
    description:
      "Déréférencement de pointeur NULL non authentifié dans sudo_logsrvd. Un attaquant distant peut obtenir un log_id, se reconnecter avec un RestartMessage puis un ExitMessage pour déclencher do_syslog_sudo(), crasher le serveur de logs, dropper les sessions et bloquer les clients sudo.",
    descriptionEn:
      "Unauthenticated NULL pointer dereference in sudo_logsrvd. A remote attacker can obtain a log_id, reconnect with a RestartMessage then an ExitMessage to trigger do_syslog_sudo(), crash the log server, drop sessions and block sudo clients.",
    advisoryUrl:
      "https://www.vulncheck.com/advisories/sudo-1.9.8-through-1.9-17p2-null-pointer-dereference-in-sudo-logsrvd-via-restartmessage",
    references: [
      {
        label: "Commit 63745aa",
        href: "https://github.com/sudo-project/sudo/commit/63745aa5fbdaf808525c088ec314e5075508c1f3",
      },
      {
        label: "Commit 8ca2fba",
        href: "https://github.com/sudo-project/sudo/commit/8ca2fba5d7a6db539987452c6c8a0bca13b182db",
      },
    ],
  },
  {
    id: "CVE-2026-146587",
    title: "Use-After-Free via Data API Cardinality Limit",
    product: "Netdata",
    productLogo: "/netdata-logo.svg",
    productRepo: "https://github.com/netdata/netdata",
    productStars: 81843,
    severity: "medium",
    cvss: 6.9,
    cvssVector: "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:N/VA:L/SC:N/SI:N/SA:N",
    cwe: "CWE-416 Use After Free",
    date: "2026-12-07",
    affected: "netdata <= 2.13.0",
    description:
      "Use-after-free non authentifié dans le formatage des résultats de requêtes de l'agent Netdata. Une requête crafted sur /api/v2/data ou /api/v3/data avec un cardinality_limit bas et options=details permet de lire de la mémoire heap libérée ou de crash un agent durci.",
    descriptionEn:
      "Unauthenticated use-after-free in Netdata Agent query result formatting. A crafted /api/v2/data or /api/v3/data request with a low cardinality_limit and options=details can leak freed heap contents or crash hardened agents.",
    advisoryUrl:
      "https://www.vulncheck.com/advisories/netdata-through-2.13.0-use-after-free-via-data-api-cardinality-limit",
    references: [
      {
        label: "Fix PR #24897",
        href: "https://github.com/netdata/netdata/pull/24897",
      },
      {
        label: "Commit 4c26962",
        href: "https://github.com/netdata/netdata/commit/4c269621f489d6ab398988c4f73efb856ac3e473",
      },
    ],
  },
];

export const articles: ArticleEntry[] = [
  {
    slug: "sudo-sssd-cve-2026-155918",
    title: "CVE-2026-155918: freeze sudo, lose the rules",
    category: "Vulnerability Research",
    tags: ["sudo", "SSSD", "LDAP", "cgroups", "LPE"],
    date: "2026-12-18",
    excerpt:
      "sudo fetches the site's Defaults and your rules from SSSD in two requests, and quietly ignored a failed first one. Freeze your own sudo with the cgroup freezer for 90 seconds and a rule meant to run as bob runs as root.",
    focus: "Local privilege escalation",
  },
  {
    slug: "sudo-intercept-double-free",
    title: "CVE-2026-155025: freed twice in sudo's intercept mode",
    category: "Vulnerability Research",
    tags: ["sudo", "intercept", "C", "CVE", "double free"],
    date: "2026-12-16",
    excerpt:
      "Two pointers to one closure, a command that hangs up too early, and sudo's root front end reads freed memory and frees it a second time. How a 2023 memory-leak fix turned into a use-after-free.",
    focus: "Memory safety",
  },
  {
    slug: "sudo-logsrvd-cve-2026-149763",
    title: "CVE-2026-149763: when sudo_logsrvd loses its memory",
    category: "Vulnerability Research",
    tags: ["sudo", "sudo_logsrvd", "C", "CVE", "DoS"],
    date: "2026-12-14",
    excerpt:
      "A session restart that leaves an empty record, a new_logline() that returns true without writing anything, and sudo's audit server goes down in two connections, no authentication needed. From the code to the fix.",
    focus: "Network DoS",
  },
  {
    slug: "marshall-ble-re",
    title: "Reverse engineering du protocole BLE Marshall",
    category: "Reverse Engineering",
    tags: ["BLE", "GATT", "Go", "Wails", "BlueZ"],
    date: "2026-06-07",
    excerpt:
      "De l'APK Android a une appli Linux fonctionnelle : decompilation Kotlin, authentification BLE Just Works, encodage EQ en 3 octets, et gestion multi-appareils par detection de caracteristiques.",
    focus: "Protocol RE",
  },
  {
    slug: "dirty-frag-pagecache",
    title: "Dirty Frag : quand le noyau Linux ecrit dans ses propres fichiers",
    category: "Kernel Security",
    tags: ["Linux", "LPE", "Kernel", "XFRM", "RxRPC", "CVE"],
    date: "2026-06-01",
    excerpt:
      "Quatre CVE 2026, quatre chemins differents, un seul primitif : splice() + dechiffrement en place = ecriture arbitraire dans le page cache de n'importe quel fichier lisible. Analyse de la famille dirty frag.",
    focus: "Kernel LPE",
  },
  {
    slug: "aphrodite",
    title: "J'ai codé mon propre agent Mythic en Nim",
    category: "Red Team",
    tags: ["Mythic", "C2", "Nim", "Agent"],
    date: "2026-04-07",
    excerpt:
      "Comprendre de l'intérieur comment un agent C2 fonctionne vraiment, en partant d'un design natif et cross-platform orienté Mythic.",
    focus: "Agent design",
  },
  {
    slug: "notion-c2",
    title: "Quand Notion devient un canal C2",
    category: "Red Team",
    tags: ["Mythic", "C2", "LoTS", "Python"],
    date: "2026-03-20",
    excerpt:
      "Détourner l'API Notion comme transport covert, avec une logique Living off Trusted Sites intégrée à Mythic.",
    focus: "Covert channel",
  },
  {
    slug: "bashhound",
    title: "Et si on recodait un collecteur AD en pur Bash ?",
    category: "Tools",
    tags: ["Active Directory", "BloodHound", "Bash"],
    date: "2026-03-18",
    excerpt:
      "Reconstruction d'un collecteur AD avec Bash pur, LDAP, parsing ASN.1 et export JSON compatible BloodHound.",
    focus: "AD tooling",
  },
];

export const writeups: WriteupEntry[] = [
  {
    slug: "failstation",
    title: "FailStation",
    type: "htb",
    platform: "HackTheBox",
    difficulty: "Medium",
    os: "Linux",
    date: "2026-12-21",
    excerpt:
      "Unsandboxed Lua 5.4 in the FSSV save handler on fsn.failstation.htb gives RCE as www-data (io.popen + error() as the read channel). From there a Jinja2 SSTI in the internal fs-leaderboard (player_name field) lands fs-leaderboard, which is in the fs-svcs group. The two services run with systemd PrivateTmp, so the firmware bundle is delivered over loopback into updates/incoming, where a root incron fires fw-verify. Its manifest signature is SHA512(key||manifest) instead of HMAC, so a SHA-512 length extension (98-byte stripped manifest, 16-byte key) forges a post_install that runs as root.",
    focus: "Lua RCE / Jinja2 SSTI / SHA-512 length extension",
    spoiler: true,
  },
  {
    slug: "layover",
    title: "Layover",
    type: "htb",
    platform: "HackTheBox",
    difficulty: "Medium",
    os: "Linux",
    date: "2026-10-06",
    excerpt:
      "Assumed breach RDP sur un jumpbox LXD, jonction d'un WiFi ouvert puis sniffing passif (groupe wireshark) pour capter des creds en clair, RCE authentifiée sur Craft CMS 5.9.8 (GHSA-9c4j-cjw3-r3xx) via le pivot, déchiffrement d'un mot de passe SMTP avec la security key, et enfin LPE CUPS 2.4.16 (CVE-2026-34990) par race condition vers sudoers.",
    focus: "WiFi pivot / Craft RCE / CUPS LPE",
    spoiler: true,
  },
  {
    slug: "breizh-kybeurre-demi-sel",
    title: "Kybeurre demi-sel",
    type: "ctf",
    platform: "BreizhCTF 2026",
    ctfEvent: "BreizhCTF 2026",
    date: "2026-05-22",
    excerpt:
      "Secret binaire dans {0,1}^50 et bruit negligeable : l'embedding de Kannan + LLL retrouve le secret en quelques secondes depuis 50 echantillons LWE.",
    focus: "Crypto / Lattice",
  },
  {
    slug: "breizh-kvmillesime",
    title: "KVMillesime - Mise en fut",
    type: "ctf",
    platform: "BreizhCTF 2026",
    ctfEvent: "BreizhCTF 2026",
    date: "2026-05-22",
    excerpt:
      "Hyperviseur KVM modifie qui compte les borrows d'une soustraction bit a bit et renvoie le total en telemetrie. 75 requetes pour reconstruire la cle 128 bits.",
    focus: "Crypto / Side-channel",
  },
  {
    slug: "breizh-tremendous-2",
    title: "Tremendous 2",
    type: "ctf",
    platform: "BreizhCTF 2026",
    ctfEvent: "BreizhCTF 2026",
    date: "2026-05-22",
    excerpt:
      "RSA textbook + oracle de parite via /api/verify. Dichotomie sur 1024 bits pour retrouver le mot de passe admin sans connaitre la cle privee.",
    focus: "Crypto / RSA oracle",
  },
  {
    slug: "breizh-trust-issues",
    title: "Trust Issues",
    type: "ctf",
    platform: "BreizhCTF 2026",
    ctfEvent: "BreizhCTF 2026",
    date: "2026-05-22",
    excerpt:
      "APK Android avec cle HMAC hardcodee dans le binaire et verification PIN uniquement cote client. jadx + 30 lignes de Python pour appeler /admin/flag directement.",
    focus: "Mobile / APK reverse",
  },
  {
    slug: "pipehop",
    title: "PipeHop",
    type: "ctf",
    platform: "Hack'In 2K26",
    ctfEvent: "Hack'In 2K26",
    date: "2026-04-11",
    excerpt:
      "Chaîne d'exploitation autour d'une instance Gitea ouverte, de faux actions/* et d'un runner partagé qui fuit un token privé.",
    focus: "CI/CD abuse",
  },
  {
    slug: "hardback",
    title: "Hardback",
    type: "ctf",
    platform: "Hack'In 2K26",
    ctfEvent: "Hack'In 2K26",
    date: "2026-04-11",
    excerpt:
      "Depuis une simple lecture MariaDB jusqu'à un shell root, en passant par un vieux log, un rôle migration et PAM.",
    focus: "Linux privesc",
  },
  {
    slug: "insomnihack-escape",
    title: "Escape",
    type: "ctf",
    platform: "Insomni'hack 2K26",
    ctfEvent: "Insomni'hack 2K26",
    date: "2026-03-21",
    excerpt:
      "Writeup pwn autour d'un bypass seccomp, d'une fuite mémoire pré-filtre et d'un oracle aveugle bâti au timeout.",
    focus: "Pwn / seccomp",
  },
  {
    slug: "eighteen",
    title: "Eighteen",
    type: "htb",
    platform: "HackTheBox",
    difficulty: "Easy",
    os: "Windows",
    date: "2025-12-16",
    excerpt:
      "MSSQL impersonation pour extraire un hash Flask depuis une DB interne, crack et spray WinRM, puis BadSuccessor pour hériter des credentials Administrator via un dMSA.",
    focus: "MSSQL / dMSA BadSuccessor",
  },
  {
    slug: "signed",
    title: "Signed",
    type: "htb",
    platform: "HackTheBox",
    difficulty: "Medium",
    os: "Windows",
    date: "2026-02-18",
    excerpt:
      "Capture NTLM via xp_dirtree, crack d'un compte MSSQL et Silver Ticket pour reprendre la main sur la machine.",
    focus: "Windows / MSSQL",
  },
  {
    slug: "pirate",
    title: "Pirate",
    type: "htb",
    platform: "HackTheBox",
    difficulty: "Hard",
    os: "Windows",
    date: "2026-05-10",
    excerpt:
      "Cinq techniques AD enchaînées : Pre2k sur MS01$, extraction gMSA, RBCD via NTLM relay, S4U2Proxy sur WEB01 pour récupérer a.white, puis WriteSPN + altservice pour obtenir un ticket CIFS/DC01 en tant qu'Administrator.",
    focus: "Pre2k / gMSA / RBCD / WriteSPN",
  },
  {
    slug: "overwatch",
    title: "Overwatch",
    type: "htb",
    platform: "HackTheBox",
    difficulty: "Medium",
    os: "Windows",
    date: "2026-02-17",
    excerpt:
      "SMB guest, linked server MSSQL, capture de credentials par DNS et exécution PowerShell dans un service SOAP.",
    focus: "AD path",
  },
  {
    slug: "abducted",
    title: "Abducted",
    type: "htb",
    platform: "HackTheBox",
    difficulty: "Medium",
    os: "Linux",
    date: "2026-06-22",
    excerpt:
      "CVE-2026-4480 : injection de commande dans le print subsystem Samba via le pipe spoolss, sans credentials. Mot de passe rclone décodé et réutilisé, puis force user + wide links SMB pour planter une clé SSH. Privesc via drop-in systemd et polkit.",
    focus: "CVE-2026-4480 / rclone / wide links / polkit",
  },
  {
    slug: "pingpong",
    title: "PingPong",
    type: "htb",
    platform: "HackTheBox",
    difficulty: "Insane",
    os: "Windows",
    date: "2026-06-23",
    excerpt:
      "Dual-forest AD Insane : ESC13 (OID issuance policy) pour injecter un SID de groupe dans le PAC et obtenir WinRM, tunnel Ligolo-ng vers DC2, ownership cross-forest pour lire le blob gMSA, RBCD S4U2Proxy vers MSSQL, GodPotato SYSTEM, VSS ntds.dit, puis ESC4+ESC1 cross-forest sur un template ADCS pour devenir Administrator.",
    focus: "ESC13 / ESC4+ESC1 / gMSA / RBCD / Cross-forest",
    spoiler: true,
  },
  {
    slug: "mythical",
    title: "Mythical",
    type: "prolab",
    platform: "HackTheBox ProLabs",
    tier: "Red Team Operator I",
    date: "2026-06-16",
    excerpt:
      "Opération red team à travers un C2 Mythic déjà en place : flag Backup via un partage rsync, ESC4→ESC1 avec bypass du Full Enforcement Mode (extension SID) pour le flag Certified, pivot cross-forest et abus MSSQL TRUSTWORTHY jusqu'au flag Mythical Master sur le second domaine.",
    focus: "C2 / ADCS / Cross-forest",
  },
  {
    slug: "unintended",
    title: "Unintended",
    type: "prolab",
    platform: "HackTheBox Mini ProLabs",
    tier: "Red Team Operator I",
    date: "2026-07-18",
    excerpt:
      "Secrets oubliés dans l'historique Gitea, pivot SOCKS via SFTP jusqu'à MySQL et PostgreSQL/Mattermost, credentials réutilisés entre Gitea/Mattermost/domaine, privesc Docker triviale sur BACKUP, forensic d'un backup Samba AD hors-ligne jusqu'au Domain Admin, et abus d'une instance Duplicati live pour lire un fichier root sans jamais shell root.",
    focus: "Gitea / Pivoting / Docker / Samba AD forensics / Duplicati",
  },
  {
    slug: "tengu",
    title: "Tengu",
    type: "prolab",
    platform: "HackTheBox Mini ProLabs",
    tier: "Red Team Operator I",
    date: "2026-07-18",
    excerpt:
      "RCE Node-RED non authentifiée en réécrivant un flow, secret de chiffrement en clair pour des creds MSSQL, pivot ligolo-ng vers un AD interne, hash MSSQL cracké via CrackStation, abus d'un gMSA par délégation contrainte, GodPotato pour SYSTEM sur SQL, puis LaZagne/DPAPI et Kerberos jusqu'à un compte Tier-0 protégé pour prendre le Domain Controller.",
    focus: "Node-RED RCE / ligolo-ng / gMSA / Delegation contrainte / DPAPI",
  },
];

export const htbWriteups = writeups.filter((w) => w.type === "htb");
export const ctfWriteups = writeups.filter((w) => w.type === "ctf");
export const prolabWriteups = writeups.filter((w) => w.type === "prolab");

export type NavigationGroup = {
  titleKey: string;
  items: NavigationItem[];
};

function buildHTBTree(): NavigationItem[] {
  const DIFFICULTIES: HTBDifficulty[] = ["Easy", "Medium", "Hard", "Insane"];
  const OS_ORDER: MachineOS[] = ["Linux", "Windows"];

  return DIFFICULTIES.flatMap((diff): NavigationItem[] => {
    const byDiff = htbWriteups.filter((w) => w.difficulty === diff);
    if (!byDiff.length) return [];

    const osChildren = OS_ORDER.flatMap((os): NavigationItem[] => {
      const machines = byDiff.filter((w) => w.os === os);
      if (!machines.length) return [];
      return [{
        label: os,
        children: machines.map((w): NavigationItem => ({
          href: `/writeups/${w.slug}`,
          label: w.title,
        })),
      }];
    });

    return [{ label: diff, children: osChildren }];
  });
}

function buildCTFTree(): NavigationItem[] {
  const events = [...new Set(ctfWriteups.map((w) => w.ctfEvent ?? w.platform))];
  return events.map((event): NavigationItem => ({
    label: event,
    children: ctfWriteups
      .filter((w) => (w.ctfEvent ?? w.platform) === event)
      .map((w): NavigationItem => ({
        href: `/writeups/${w.slug}`,
        label: w.title,
      })),
  }));
}

function buildProlabTree(): NavigationItem[] {
  const tiers = [...new Set(prolabWriteups.map((w) => w.tier ?? w.platform))];
  return tiers.map((tier): NavigationItem => ({
    label: tier,
    children: prolabWriteups
      .filter((w) => (w.tier ?? w.platform) === tier)
      .map((w): NavigationItem => ({
        href: `/writeups/${w.slug}`,
        label: w.title,
      })),
  }));
}

export const navigationGroups: NavigationGroup[] = [
  {
    titleKey: "startHere",
    items: [
      { href: "/", label: "README", badge: "00" },
      { href: "/search", label: "Search" },
    ],
  },
  {
    titleKey: "writeups",
    items: [
      {
        href: "/writeups/htb",
        label: "HackTheBox",
        badge: String(htbWriteups.length).padStart(2, "0"),
        children: buildHTBTree(),
      },
      {
        href: "/writeups/ctf",
        label: "CTF",
        badge: String(ctfWriteups.length).padStart(2, "0"),
        children: buildCTFTree(),
      },
      {
        href: "/writeups/prolab",
        label: "ProLab",
        badge: String(prolabWriteups.length).padStart(2, "0"),
        children: buildProlabTree(),
      },
    ],
  },
  {
    titleKey: "redTeam",
    items: [{
      href: "/red-team",
      label: "Red Team Notes",
      children: [
        {
          href: "/red-team/ad-exploit",
          label: "AD Exploit",
          children: [
            {
              href: "/red-team/ad-exploit/information-gathering",
              label: "Enumeration",
              children: [
                { href: "/red-team/ad-exploit/information-gathering/netexec", label: "nxc" },
                { href: "/red-team/ad-exploit/information-gathering/bloodyad", label: "bloodyAD" },
                { href: "/red-team/ad-exploit/information-gathering/bloodhound", label: "BloodHound" },
                { href: "/red-team/ad-exploit/information-gathering/password-misconfigs", label: "Exposed Secrets" },
                { href: "/red-team/ad-exploit/information-gathering/laps-enum", label: "LAPS" },
                { href: "/red-team/ad-exploit/information-gathering/kerberos-auth", label: "Kerberos" },
                { href: "/red-team/ad-exploit/information-gathering/linux-ad", label: "Linux/Unix in AD" },
                { href: "/red-team/ad-exploit/information-gathering/pre-win2000", label: "Pre-Win2000" },
              ],
            },
            {
              href: "/red-team/ad-exploit/pre-exploitation",
              label: "Pre-Exploitation",
              children: [
                { href: "/red-team/ad-exploit/pre-exploitation/relay-attacks", label: "NTLM Relay" },
                { href: "/red-team/ad-exploit/pre-exploitation/phishing", label: "Initial Access" },
                { href: "/red-team/ad-exploit/pre-exploitation/network-attacks", label: "Network Attacks" },
                { href: "/red-team/ad-exploit/pre-exploitation/wsus", label: "WSUS" },
                { href: "/red-team/ad-exploit/pre-exploitation/password-misconfigs", label: "GPP & Secrets" },
                { href: "/red-team/ad-exploit/pre-exploitation/coercion", label: "Coercion" },
                { href: "/red-team/ad-exploit/pre-exploitation/exchange", label: "Exchange" },
              ],
            },
            {
              href: "/red-team/ad-exploit/exploitation",
              label: "Exploitation",
              children: [
                { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Cred Dump" },
                { href: "/red-team/ad-exploit/exploitation/kerberos-attacks", label: "Kerberos" },
                { href: "/red-team/ad-exploit/exploitation/delegation-attacks", label: "Delegation" },
                { href: "/red-team/ad-exploit/exploitation/dollar-ticket", label: "Dollar Ticket" },
                { href: "/red-team/ad-exploit/exploitation/domain-privesc", label: "Domain PrivEsc" },
                { href: "/red-team/ad-exploit/exploitation/bloodyad-attacks", label: "bloodyAD" },
                {
                  href: "/red-team/ad-exploit/exploitation/acl-gpo",
                  label: "ACL & GPO",
                  children: [
                    { href: "/red-team/ad-exploit/exploitation/acl-gpo/acl-abuse", label: "ACL" },
                    { href: "/red-team/ad-exploit/exploitation/acl-gpo/adcs-attacks", label: "ADCS" },
                  ],
                },
                { href: "/red-team/ad-exploit/exploitation/mssql-attacks", label: "MSSQL" },
                { href: "/red-team/ad-exploit/exploitation/laps-abuse", label: "LAPS" },
                { href: "/red-team/ad-exploit/exploitation/process-injection", label: "Injection" },
                { href: "/red-team/ad-exploit/exploitation/account-operators", label: "Account Operators" },
                { href: "/red-team/ad-exploit/exploitation/ad-recycle-bin", label: "AD Recycle Bin" },
                { href: "/red-team/ad-exploit/exploitation/gpo-abuse", label: "GPO" },
                { href: "/red-team/ad-exploit/exploitation/misc-cves", label: "Notable CVEs" },
              ],
            },
            {
              href: "/red-team/ad-exploit/post-exploitation",
              label: "Post-Exploitation",
              children: [
                { href: "/red-team/ad-exploit/post-exploitation/lateral-movement", label: "Lateral Movement" },
                { href: "/red-team/ad-exploit/post-exploitation/procedures", label: "Persistence & Cleanup" },
                { href: "/red-team/ad-exploit/post-exploitation/forest-trust-attacks", label: "Forest & Trust" },
                { href: "/red-team/ad-exploit/post-exploitation/pass-the-hash", label: "Pass-the-Hash" },
                { href: "/red-team/ad-exploit/post-exploitation/pass-the-ticket", label: "Pass-the-Ticket" },
                { href: "/red-team/ad-exploit/post-exploitation/dpapi", label: "DPAPI" },
                {
                  href: "/red-team/ad-exploit/post-exploitation/win-privesc",
                  label: "Windows PrivEsc",
                  children: [
                    { href: "/red-team/ad-exploit/post-exploitation/win-privesc/potato-attacks", label: "Potatoes" },
                    { href: "/red-team/ad-exploit/post-exploitation/win-privesc/credential-dumping", label: "Cred Dump" },
                    { href: "/red-team/ad-exploit/post-exploitation/win-privesc/local-privesc", label: "Local PrivEsc" },
                    { href: "/red-team/ad-exploit/post-exploitation/win-privesc/server-operators", label: "Server Operators" },
                    { href: "/red-team/ad-exploit/post-exploitation/win-privesc/ad-recycle-bin", label: "AD Recycle Bin" },
                  ],
                },
              ],
            },
          ],
        },
        {
          href: "/red-team/privesc-windows",
          label: "Privesc Windows",
          children: [
            { href: "/red-team/privesc-windows/local-enum", label: "Local Enum" },
            {
              href: "/red-team/privesc-windows/credential-access",
              label: "Credential Access",
              children: [
                { href: "/red-team/privesc-windows/credential-dumping", label: "Credential Dumping" },
              ],
            },
            {
              href: "/red-team/privesc-windows/privilege-abuse",
              label: "Privilege Abuse",
              children: [
                { href: "/red-team/privesc-windows/service-abuse", label: "Service Abuse" },
              ],
            },
          ],
        },
        {
          href: "/red-team/privesc-linux",
          label: "Privesc Linux",
          children: [
            {
              href: "/red-team/privesc-linux/privilege-paths",
              label: "Privilege Paths",
              children: [
                { href: "/red-team/privesc-linux/sudo-suid", label: "Sudo / SUID" },
                { href: "/red-team/privesc-linux/capabilities-cron", label: "Capabilities / Cron" },
                { href: "/red-team/privesc-linux/docker-privesc", label: "Docker" },
              ],
            },
          ],
        },
        {
          href: "/red-team/esc",
          label: "ESC",
          children: [
            {
              href: "/red-team/esc/abuse-paths",
              label: "Abuse Paths",
              children: [
                { href: "/red-team/esc/esc1-esc2", label: "ESC1 / ESC2" },
                { href: "/red-team/esc/shadow-credentials", label: "Shadow Credentials" },
              ],
            },
          ],
        },
        {
          href: "/red-team/pivoting",
          label: "Pivoting",
          children: [
            { href: "/red-team/pivoting/ligolo", label: "Ligolo-NG" },
            { href: "/red-team/pivoting/multi-hop", label: "Multi-Hop" },
            { href: "/red-team/pivoting/chisel", label: "Chisel" },
            { href: "/red-team/pivoting/sliver", label: "Sliver C2" },
          ],
        },
        {
          href: "/red-team/c2",
          label: "C2",
          children: [
            {
              href: "/red-team/c2/mythic",
              label: "Mythic",
              children: [
                {
                  href: "/red-team/c2/mythic/agents",
                  label: "Agents",
                  children: [
                    { href: "/red-team/c2/mythic/agents/aphrodite", label: "Aphrodite" },
                  ],
                },
              ],
            },
          ],
        },
        {
          href: "/red-team/defense-evasion",
          label: "Defense Evasion",
          children: [
            { href: "/red-team/defense-evasion/disable-av", label: "Disable AV" },
            {
              href: "/red-team/defense-evasion/cobalt-strike",
              label: "Evading with Cobalt Strike",
              children: [
                { href: "/red-team/defense-evasion/cobalt-strike/payload-bypass", label: "Payload Bypass" },
                { href: "/red-team/defense-evasion/cobalt-strike/memory-config", label: "Memory & Config" },
                { href: "/red-team/defense-evasion/cobalt-strike/process-opsec", label: "Process OPSEC" },
              ],
            },
          ],
        },
      ],
    }],
  },
  {
    titleKey: "pentestWeb",
    items: [{
      href: "/red-team/pentest-web",
      label: "Pentest Web Notes",
      children: [
        { href: "/red-team/pentest-web/unauth-rce", label: "Unauthenticated RCE" },
        { href: "/red-team/pentest-web/auth-bypass", label: "Auth Bypass" },
        { href: "/red-team/pentest-web/info-disclosure", label: "Info Disclosure" },
        { href: "/red-team/pentest-web/ssti", label: "SSTI" },
        { href: "/red-team/pentest-web/gitea-abuse", label: "Gitea Abuse" },
      ],
    }],
  },
  {
    titleKey: "archLinux",
    items: [{
      href: "/arch-linux",
      label: "Arch Linux Notes",
      children: [
        { href: "/arch-linux/pacman", label: "Pacman" },
        { href: "/arch-linux/zram", label: "Zram" },
        { href: "/arch-linux/grub-rescue", label: "GRUB Rescue" },
        { href: "/arch-linux/kernel-recovery", label: "Kernel Recovery" },
        { href: "/arch-linux/hp-printer", label: "HP Printer" },
        { href: "/arch-linux/kernel-setup", label: "Kernel Setup" },
        { href: "/arch-linux/fingerprint", label: "Fingerprint" },
      ],
    }],
  },
  {
    titleKey: "cheatsheets",
    items: [{
      href: "/cheatsheets",
      label: "Cheatsheets",
      children: [
        { href: "/cheatsheets/netexec", label: "NetExec" },
        { href: "/cheatsheets/bloodyad", label: "BloodyAD" },
        { href: "/cheatsheets/certipy", label: "Certipy" },
        {
          href: "/my-tools",
          label: "My Tools",
          children: [
            { href: "/my-tools/rpcclient-ng", label: "rpcclient-ng" },
            { href: "/my-tools/gofenrir", label: "GoFenrir" },
            { href: "/my-tools/bashhound-ce", label: "BashHound-CE" },
          ],
        },
      ],
    }],
  },
  {
    titleKey: "blog",
    items: [{ href: "/blog", label: "Blog", badge: String(articles.length).padStart(2, "0") }],
  },
  {
    titleKey: "misc",
    items: [
      { href: "/music", label: "Music" },
      { href: "/chess", label: "Chess" },
    ],
  },
];

const staticRailContexts: Record<string, RailContext> = {
  "/search": {
    eyebrow: "Search",
    title: "Recherche globale",
    summary: "Recherche par outil, commande, tag, writeup et article.",
    anchors: [],
    facts: [],
    related: [
      { href: "/cheatsheets", label: "Cheatsheets", meta: "Command references" },
      { href: "/my-tools", label: "My Tools", meta: "Personal tooling" },
    ],
  },
  "/": {
    eyebrow: "README",
    title: "0xbbuddha",
    summary: "Portfolio, projets, compétences et notes de terrain.",
    anchors: [
      { href: "#overview", label: "Overview" },
      { href: "#whoami", label: "whoami" },
      { href: "#formation", label: "Formation" },
      { href: "#experience", label: "Experience" },
      { href: "#projects", label: "Projects" },
      { href: "#skills", label: "Skills" },
      { href: "#certifications", label: "Certifications" },
      { href: "#cves", label: "CVEs" },
      { href: "#contributions", label: "Contributions" },
    ],
    facts: [],
    related: [
      { href: "/writeups/htb", label: "HackTheBox", meta: `${htbWriteups.length} machines` },
      { href: "/blog", label: "Blog", meta: `${articles.length} articles` },
      { href: "/#cves", label: "CVEs", meta: `${cves.length} advisories` },
    ],
  },
  "/red-team": {
    eyebrow: "Red Team Notes",
    title: "Notes offensives",
    summary: "Méthodologie, chaînes d'attaque et notes de terrain.",
    anchors: [],
    facts: [],
    related: [
      { href: "/cheatsheets", label: "Cheatsheets", meta: "Références rapides" },
      { href: "/my-tools", label: "My Tools", meta: "Outils perso" },
    ],
  },
  "/red-team/defense-evasion": {
    eyebrow: "Red Team Notes",
    title: "Defense Evasion",
    summary: "OPSEC artefacts, scripts, mémoire et comportement d'exécution.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/c2", label: "C2", meta: "Infrastructure et agents" },
      { href: "/red-team/pivoting", label: "Pivoting", meta: "Mouvement réseau" },
    ],
  },
  "/red-team/defense-evasion/disable-av": {
    eyebrow: "Defense Evasion",
    title: "Disable AV",
    summary: "Désactiver Windows Defender via PowerShell.",
    anchors: [
      { href: "#disable-defender", label: "Minimal" },
      { href: "#disable-full", label: "Complet" },
      { href: "#status", label: "Status" },
      { href: "#exclusions", label: "Exclusions" },
    ],
    facts: [],
    related: [
      { href: "/red-team/defense-evasion", label: "Defense Evasion", meta: "Vue d'ensemble" },
      { href: "/red-team/defense-evasion/cobalt-strike", label: "Cobalt Strike", meta: "OPSEC CS" },
    ],
  },
  "/red-team/defense-evasion/cobalt-strike": {
    eyebrow: "Defense Evasion",
    title: "Evading with Cobalt Strike",
    summary: "OPSEC Cobalt Strike : artefacts, scripts, mémoire, commandes, post-ex.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/defense-evasion", label: "Defense Evasion", meta: "Vue d'ensemble" },
      { href: "/red-team/c2", label: "C2", meta: "Infrastructure" },
    ],
  },
  "/red-team/defense-evasion/cobalt-strike/payload-bypass": {
    eyebrow: "Cobalt Strike",
    title: "Payload Bypass",
    summary: "Bypass AV/AMSI sur les payloads compilés et scripts PowerShell.",
    anchors: [
      { href: "#compiled", label: "Payloads compilés" },
      { href: "#script", label: "Script / AMSI" },
    ],
    facts: [],
    related: [
      { href: "/red-team/defense-evasion/cobalt-strike", label: "Cobalt Strike", meta: "Vue d'ensemble" },
      { href: "/red-team/defense-evasion/cobalt-strike/memory-config", label: "Memory & Config", meta: "Stage + Malleable C2" },
    ],
  },
  "/red-team/defense-evasion/cobalt-strike/memory-config": {
    eyebrow: "Cobalt Strike",
    title: "Memory & Config",
    summary: "OPSEC mémoire Beacon et blocs Malleable C2.",
    anchors: [
      { href: "#stage", label: "Stage" },
      { href: "#inject-config", label: "process-inject / post-ex" },
    ],
    facts: [],
    related: [
      { href: "/red-team/defense-evasion/cobalt-strike", label: "Cobalt Strike", meta: "Vue d'ensemble" },
      { href: "/red-team/defense-evasion/cobalt-strike/process-opsec", label: "Process OPSEC", meta: "PPID + spawnto" },
    ],
  },
  "/red-team/defense-evasion/cobalt-strike/process-opsec": {
    eyebrow: "Cobalt Strike",
    title: "Process OPSEC",
    summary: "PPID spoofing, spawnto et bypass des détections kernel.",
    anchors: [
      { href: "#blending", label: "Process blending" },
      { href: "#detections", label: "Détections & bypass" },
    ],
    facts: [],
    related: [
      { href: "/red-team/defense-evasion/cobalt-strike", label: "Cobalt Strike", meta: "Vue d'ensemble" },
      { href: "/red-team/defense-evasion/cobalt-strike/memory-config", label: "Memory & Config", meta: "Stage + Malleable C2" },
    ],
  },
  "/cheatsheets": {
    eyebrow: "Cheatsheets",
    title: "Références rapides",
    summary: "Commandes et syntaxes essentielles par outil.",
    anchors: [],
    facts: [],
    related: [
      { href: "/my-tools", label: "My Tools", meta: "Outils perso" },
      { href: "/red-team", label: "Red Team Notes", meta: "Méthodologie" },
    ],
  },
  "/my-tools": {
    eyebrow: "My Tools",
    title: "Documentation personnelle",
    summary: "Usage et notes techniques pour les outils que j'ai construits.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team", label: "Red Team Notes", meta: "Méthodologie" },
      { href: "/cheatsheets", label: "Cheatsheets", meta: "Références rapides" },
    ],
  },
  "/cheatsheets/netexec": {
    eyebrow: "Cheatsheets",
    title: "NetExec",
    summary: "Commandes nxc par protocole : SMB, LDAP, MSSQL, WinRM, SSH.",
    anchors: [
      { href: "#install", label: "Installation" },
      { href: "#syntax", label: "Syntax" },
      { href: "#auth", label: "Auth" },
      { href: "#smb", label: "SMB" },
      { href: "#ldap", label: "LDAP" },
      { href: "#mssql", label: "MSSQL" },
      { href: "#winrm", label: "WinRM" },
      { href: "#ssh", label: "SSH" },
    ],
    facts: [],
    related: [
      { href: "/cheatsheets/bloodyad", label: "BloodyAD", meta: "Cheatsheet" },
      { href: "/cheatsheets/certipy", label: "Certipy", meta: "Cheatsheet" },
    ],
  },
  "/cheatsheets/bloodyad": {
    eyebrow: "Cheatsheets",
    title: "BloodyAD",
    summary: "Énumération AD, ACL, Kerberos et exploitation depuis Linux.",
    anchors: [
      { href: "#install", label: "Installation" },
      { href: "#syntax", label: "Syntax" },
      { href: "#enum", label: "Enumeration" },
      { href: "#acl", label: "ACL" },
      { href: "#kerberos", label: "Kerberos" },
      { href: "#creds", label: "Credentials" },
      { href: "#group", label: "Groups" },
      { href: "#uac", label: "UAC" },
      { href: "#computer", label: "Computer" },
      { href: "#dns", label: "DNS" },
    ],
    facts: [],
    related: [
      { href: "/cheatsheets/netexec", label: "NetExec", meta: "Cheatsheet" },
      { href: "/cheatsheets/certipy", label: "Certipy", meta: "Cheatsheet" },
    ],
  },
  "/cheatsheets/certipy": {
    eyebrow: "Cheatsheets",
    title: "Certipy",
    summary: "Enumération et exploitation ADCS avec Certipy.",
    anchors: [],
    facts: [],
    related: [
      { href: "/cheatsheets/netexec", label: "NetExec", meta: "Cheatsheet" },
      { href: "/cheatsheets/bloodyad", label: "BloodyAD", meta: "Cheatsheet" },
    ],
  },
  "/my-tools/gofenrir": {
    eyebrow: "My Tools",
    title: "GoFenrir",
    summary: "Enumérateur AD/SMB Go : LDAP et SMB par section.",
    anchors: [
      { href: "#install", label: "Installation" },
      { href: "#syntax", label: "Syntax" },
      { href: "#ldap", label: "LDAP" },
      { href: "#smb", label: "SMB" },
    ],
    facts: [],
    related: [
      { href: "/my-tools/bashhound-ce", label: "BashHound-CE", meta: "My Tools" },
      { href: "/cheatsheets/netexec", label: "NetExec", meta: "Cheatsheet" },
    ],
  },
  "/my-tools/bashhound-ce": {
    eyebrow: "My Tools",
    title: "BashHound-CE",
    summary: "Collecteur AD BloodHound CE en Bash pur.",
    anchors: [
      { href: "#install", label: "Installation" },
      { href: "#syntax", label: "Syntax" },
      { href: "#mandatory", label: "Mandatory" },
      { href: "#optional", label: "Optional" },
      { href: "#collection", label: "Collection" },
    ],
    facts: [],
    related: [
      { href: "/my-tools/gofenrir", label: "GoFenrir", meta: "My Tools" },
      { href: "/cheatsheets/netexec", label: "NetExec", meta: "Cheatsheet" },
    ],
  },
  "/red-team/ad-exploit": {
    eyebrow: "Red Team Notes",
    title: "AD Exploit",
    summary: "Workflow AD de bout en bout : de la cartographie à la compromission.",
    anchors: [],
    facts: [],
    related: [
      { href: "/cheatsheets/netexec", label: "NetExec", meta: "Cheatsheet" },
      { href: "/cheatsheets/bloodyad", label: "BloodyAD", meta: "Cheatsheet" },
    ],
  },
  "/red-team/ad-exploit/information-gathering": {
    eyebrow: "AD Exploit",
    title: "Information Gathering",
    summary: "Cartographier le domaine avant d'agir : NetExec, BloodyAD, BloodHound et plus.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/pre-exploitation", label: "Pre-Exploitation", meta: "AD Exploit" },
      { href: "/cheatsheets/netexec", label: "NetExec", meta: "Cheatsheet" },
    ],
  },
  "/red-team/ad-exploit/pre-exploitation": {
    eyebrow: "AD Exploit",
    title: "Pre-Exploitation",
    summary: "Relay, coercition, phishing et abus réseau avant exploitation.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/information-gathering", label: "Information Gathering", meta: "AD Exploit" },
      { href: "/red-team/ad-exploit/exploitation", label: "Exploitation", meta: "AD Exploit" },
    ],
  },
  "/red-team/privesc-windows": {
    eyebrow: "Red Team Notes",
    title: "Privesc Windows",
    summary: "Escalade de privilèges sur Windows.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit", label: "AD Exploit", meta: "Red Team Notes" },
      { href: "/red-team/privesc-linux", label: "Privesc Linux", meta: "Red Team Notes" },
    ],
  },
  "/red-team/privesc-linux": {
    eyebrow: "Red Team Notes",
    title: "Privesc Linux",
    summary: "Escalade de privilèges sur Linux.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/privesc-windows", label: "Privesc Windows", meta: "Red Team Notes" },
      { href: "/red-team/pivoting", label: "Pivoting", meta: "Red Team Notes" },
    ],
  },
  "/red-team/privesc-linux/docker-privesc": {
    eyebrow: "Privesc Linux",
    title: "Docker Privesc",
    summary: "Groupe docker = root sur l'hôte via mount + chroot.",
    anchors: [
      { href: "#enum", label: "Enumeration" },
      { href: "#exploit", label: "Exploitation" },
    ],
    facts: [],
    related: [
      { href: "/red-team/privesc-linux/sudo-suid", label: "Sudo / SUID", meta: "Privesc Linux" },
      { href: "/red-team/privesc-linux/capabilities-cron", label: "Capabilities / Cron", meta: "Privesc Linux" },
    ],
  },
  "/red-team/esc": {
    eyebrow: "Red Team Notes",
    title: "ESC",
    summary: "Exploitation des mauvaises configurations ADCS.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit", label: "AD Exploit", meta: "Red Team Notes" },
      { href: "/cheatsheets/certipy", label: "Certipy", meta: "Cheatsheet" },
    ],
  },
  "/red-team/pivoting": {
    eyebrow: "Red Team Notes",
    title: "Pivoting",
    summary: "Tunnels, routing de subnets internes et double pivot.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/pivoting/ligolo", label: "Ligolo-NG", meta: "Pivoting" },
      { href: "/red-team/pivoting/multi-hop", label: "Multi-Hop", meta: "Pivoting" },
      { href: "/red-team/pivoting/chisel", label: "Chisel", meta: "Pivoting" },
      { href: "/red-team/pivoting/sliver", label: "Sliver C2", meta: "Pivoting" },
      { href: "/red-team/ad-exploit", label: "AD Exploit", meta: "Red Team Notes" },
    ],
  },
  "/red-team/pivoting/chisel": {
    eyebrow: "Pivoting",
    title: "Chisel",
    summary: "Tunnel HTTP/SOCKS quand ligolo n'est pas une option (pas de TUN, environnement restreint).",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/pivoting/ligolo", label: "Ligolo-NG", meta: "Pivoting" },
      { href: "/red-team/pivoting", label: "← Pivoting", meta: "Red Team Notes" },
    ],
  },
  "/red-team/pivoting/sliver": {
    eyebrow: "Pivoting",
    title: "Sliver C2",
    summary: "Pivoting via les implants Sliver : portfwd, SOCKS et mesh entre agents.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/pivoting/multi-hop", label: "Multi-Hop", meta: "Pivoting" },
      { href: "/red-team/pivoting", label: "← Pivoting", meta: "Red Team Notes" },
    ],
  },
  "/red-team/pivoting/multi-hop": {
    eyebrow: "Pivoting",
    title: "Multi-Hop",
    summary: "Double/triple pivot Ligolo-ng, Sliver, SSH et filtrage par IP source.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/pivoting/ligolo", label: "Ligolo-NG", meta: "Pivoting" },
      { href: "/red-team/pivoting", label: "← Pivoting", meta: "Red Team Notes" },
    ],
  },
  "/red-team/c2": {
    eyebrow: "Red Team Notes",
    title: "C2",
    summary: "Frameworks C2 et agents perso.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/c2/mythic", label: "Mythic", meta: "C2" },
      { href: "/blog/aphrodite", label: "Aphrodite", meta: "Blog" },
    ],
  },
  "/red-team/c2/mythic": {
    eyebrow: "C2",
    title: "Mythic",
    summary: "Agents Mythic perso : design et implémentation.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/c2/mythic/agents", label: "Agents", meta: "Mythic" },
      { href: "/blog/aphrodite", label: "Article blog", meta: "Blog" },
    ],
  },
  "/red-team/c2/mythic/agents": {
    eyebrow: "Mythic",
    title: "Agents",
    summary: "Agents Mythic que j'ai développés.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/c2/mythic/agents/aphrodite", label: "Aphrodite", meta: "Agents" },
      { href: "/red-team/c2/mythic", label: "Mythic", meta: "C2" },
    ],
  },
  "/red-team/c2/mythic/agents/aphrodite": {
    eyebrow: "Agents",
    title: "Aphrodite",
    summary: "Agent Mythic Linux en Nim.",
    anchors: [],
    facts: [],
    related: [
      { href: "/blog/aphrodite", label: "Article blog", meta: "Blog" },
      { href: "/red-team/c2/mythic", label: "Mythic", meta: "C2" },
    ],
  },
  "/red-team/pentest-web": {
    eyebrow: "Red Team Notes",
    title: "Pentest Web",
    summary: "Notes offensives web : RCE non authentifié, auth bypass, fuite d'infos.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/pentest-web/unauth-rce", label: "Unauthenticated RCE", meta: "Pentest Web" },
      { href: "/red-team/pentest-web/auth-bypass", label: "Auth Bypass", meta: "Pentest Web" },
      { href: "/red-team/pentest-web/info-disclosure", label: "Info Disclosure", meta: "Pentest Web" },
    ],
  },
  "/red-team/pentest-web/unauth-rce": {
    eyebrow: "Pentest Web",
    title: "Unauthenticated RCE",
    summary: "API admin exposées sans auth (Node-RED) et panels exécutant en root/SYSTEM (Webmin).",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/pentest-web/auth-bypass", label: "Auth Bypass", meta: "Pentest Web" },
      { href: "/red-team/pentest-web", label: "← Pentest Web", meta: "Red Team Notes" },
    ],
  },
  "/red-team/pentest-web/auth-bypass": {
    eyebrow: "Pentest Web",
    title: "Auth Bypass",
    summary: "Bypass de self-test loopback (WordPress) et rejeu de nonce (Duplicati).",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/pentest-web/unauth-rce", label: "Unauthenticated RCE", meta: "Pentest Web" },
      { href: "/red-team/pentest-web", label: "← Pentest Web", meta: "Red Team Notes" },
    ],
  },
  "/red-team/pentest-web/info-disclosure": {
    eyebrow: "Pentest Web",
    title: "Info Disclosure",
    summary: "Secrets qui survivent dans l'historique Git après un commit de suppression.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/pentest-web/unauth-rce", label: "Unauthenticated RCE", meta: "Pentest Web" },
      { href: "/red-team/pentest-web", label: "← Pentest Web", meta: "Red Team Notes" },
    ],
  },
  "/red-team/pentest-web/ssti": {
    eyebrow: "Pentest Web",
    title: "SSTI / Template Injection",
    summary: "Détection multi-moteurs et bypass du sandbox Handlebars par injection d'AST.",
    anchors: [
      { href: "#detect", label: "Detection" },
      { href: "#handlebars-ast", label: "Handlebars AST" },
      { href: "#other", label: "Other Engines" },
    ],
    facts: [],
    related: [
      { href: "/red-team/pentest-web/unauth-rce", label: "Unauthenticated RCE", meta: "Pentest Web" },
      { href: "/red-team/pentest-web", label: "← Pentest Web", meta: "Red Team Notes" },
    ],
  },
  "/red-team/pentest-web/gitea-abuse": {
    eyebrow: "Pentest Web",
    title: "Gitea Abuse",
    summary: "SPNEGO, reset de mot de passe sans ancien, bypass de branch protection et RCE via Actions.",
    anchors: [
      { href: "#spnego", label: "SPNEGO" },
      { href: "#password-reset", label: "Password Reset" },
      { href: "#pr-bypass", label: "PR Bypass" },
      { href: "#actions-rce", label: "Actions RCE" },
    ],
    facts: [],
    related: [
      { href: "/red-team/pentest-web/info-disclosure", label: "Info Disclosure", meta: "Pentest Web" },
      { href: "/red-team/pentest-web", label: "← Pentest Web", meta: "Red Team Notes" },
    ],
  },
  "/arch-linux": {
    eyebrow: "Arch Linux Notes",
    title: "Arch Linux Notes",
    summary: "Notes de configuration et de maintenance pour Arch Linux.",
    anchors: [],
    facts: [],
    related: [
      { href: "/arch-linux/pacman", label: "Pacman", meta: "Arch Linux" },
      { href: "/arch-linux/grub-rescue", label: "GRUB Rescue", meta: "Arch Linux" },
    ],
  },
  "/arch-linux/pacman": {
    eyebrow: "Arch Linux",
    title: "Pacman",
    summary: "Gestion des paquets, export et hooks automatiques.",
    anchors: [
      { href: "#export", label: "Export" },
      { href: "#hooks-setup", label: "Hooks Setup" },
      { href: "#paccache", label: "Paccache" },
      { href: "#orphans", label: "Orphans" },
      { href: "#list-packages", label: "List Packages" },
      { href: "#pacnew", label: "Pacnew" },
      { href: "#arch-audit", label: "Arch-Audit" },
    ],
    facts: [],
    related: [
      { href: "/arch-linux/kernel-recovery", label: "Kernel Recovery", meta: "Arch Linux" },
      { href: "/arch-linux/grub-rescue", label: "GRUB Rescue", meta: "Arch Linux" },
    ],
  },
  "/arch-linux/zram": {
    eyebrow: "Arch Linux",
    title: "Zram",
    summary: "Swap compressé en RAM avec zram-generator et zstd.",
    anchors: [
      { href: "#install", label: "Install" },
      { href: "#config", label: "Config" },
      { href: "#enable", label: "Enable" },
      { href: "#verify", label: "Verify" },
      { href: "#swappiness", label: "Swappiness" },
    ],
    facts: [],
    related: [
      { href: "/arch-linux/pacman", label: "Pacman", meta: "Arch Linux" },
      { href: "/arch-linux/kernel-recovery", label: "Kernel Recovery", meta: "Arch Linux" },
    ],
  },
  "/arch-linux/grub-rescue": {
    eyebrow: "Arch Linux",
    title: "GRUB Rescue",
    summary: "Réparer GRUB depuis le prompt rescue quand Windows écrase l'EFI.",
    anchors: [
      { href: "#find-partition", label: "Find Partition" },
      { href: "#load-grub", label: "Load GRUB" },
      { href: "#reinstall", label: "Reinstall" },
      { href: "#verify", label: "Verify" },
    ],
    facts: [],
    related: [
      { href: "/arch-linux/kernel-recovery", label: "Kernel Recovery", meta: "Arch Linux" },
      { href: "/arch-linux/pacman", label: "Pacman", meta: "Arch Linux" },
    ],
  },
  "/arch-linux/kernel-recovery": {
    eyebrow: "Arch Linux",
    title: "Kernel Recovery",
    summary: "Recovery depuis un live USB après une mise à jour qui casse le boot.",
    anchors: [
      { href: "#mount", label: "Mount Partitions" },
      { href: "#bind", label: "Bind Mounts" },
      { href: "#chroot", label: "Chroot" },
      { href: "#fix-pacman", label: "Fix Pacman" },
      { href: "#repair", label: "Repair Packages" },
      { href: "#initramfs", label: "Initramfs" },
      { href: "#boot", label: "Fix Boot" },
    ],
    facts: [],
    related: [
      { href: "/arch-linux/grub-rescue", label: "GRUB Rescue", meta: "Arch Linux" },
      { href: "/arch-linux/pacman", label: "Pacman", meta: "Arch Linux" },
    ],
  },
  "/arch-linux/fingerprint": {
    eyebrow: "Arch Linux",
    title: "Fingerprint",
    summary: "Lecteur ELAN 04f3:0c6e avec le driver elanpress, PAM et écran de verrouillage.",
    anchors: [
      { href: "#gestures", label: "Les deux règles" },
      { href: "#driver", label: "Driver" },
      { href: "#install", label: "Install" },
      { href: "#enroll", label: "Enrôlement" },
      { href: "#pam", label: "PAM" },
      { href: "#lock", label: "Lock screen" },
      { href: "#suspend", label: "Veille" },
      { href: "#debug", label: "Dépannage" },
    ],
    facts: [],
    related: [
      { href: "/arch-linux/kernel-setup", label: "Kernel Setup", meta: "Arch Linux" },
      { href: "/arch-linux/pacman", label: "Pacman", meta: "Arch Linux" },
    ],
  },
  "/arch-linux/hp-printer": {
    eyebrow: "Arch Linux",
    title: "HP Printer",
    summary: "Configurer une imprimante HP avec HPLIP et CUPS.",
    anchors: [
      { href: "#install", label: "Install" },
      { href: "#manage", label: "Manage" },
    ],
    facts: [],
    related: [
      { href: "/arch-linux/pacman", label: "Pacman", meta: "Arch Linux" },
      { href: "/arch-linux/zram", label: "Zram", meta: "Arch Linux" },
    ],
  },
  "/red-team/pivoting/ligolo": {
    eyebrow: "Pivoting",
    title: "Ligolo-NG",
    summary: "Tunnel TUN kernel-space, routing de subnets internes et double pivot.",
    anchors: [
      { href: "#setup", label: "Setup" },
      { href: "#proxy", label: "Proxy" },
      { href: "#agent", label: "Agent" },
      { href: "#session", label: "Session" },
      { href: "#routing", label: "Routing" },
      { href: "#doublepivot", label: "Double Pivot" },
    ],
    facts: [],
    related: [
      { href: "/red-team/pivoting", label: "← Pivoting", meta: "Red Team Notes" },
      { href: "/red-team/ad-exploit", label: "AD Exploit", meta: "Red Team Notes" },
    ],
  },
  "/red-team/ad-exploit/information-gathering/netexec": {
    eyebrow: "Information Gathering",
    title: "NetExec (nxc)",
    summary: "Enumération SMB, LDAP, utilisateurs et délégation via nxc.",
    anchors: [
      { href: "#access", label: "Access Check" },
      { href: "#users", label: "Users & Groups" },
      { href: "#deleg", label: "Delegation" },
      { href: "#shares", label: "Shares" },
    ],
    facts: [],
    related: [
      { href: "/cheatsheets/netexec", label: "NetExec", meta: "Cheatsheet" },
      { href: "/red-team/ad-exploit/information-gathering/bloodyad", label: "BloodyAD", meta: "Information Gathering" },
    ],
  },
  "/red-team/ad-exploit/information-gathering/bloodyad": {
    eyebrow: "Information Gathering",
    title: "BloodyAD",
    summary: "Enumération LDAP profonde via bloodyAD : domaine, users, délégation.",
    anchors: [
      { href: "#domain", label: "Domain Info" },
      { href: "#users", label: "Users" },
      { href: "#creds", label: "Credentials" },
      { href: "#deleg", label: "Delegation" },
    ],
    facts: [],
    related: [
      { href: "/cheatsheets/bloodyad", label: "BloodyAD", meta: "Cheatsheet" },
      { href: "/red-team/ad-exploit/information-gathering/netexec", label: "NetExec", meta: "Information Gathering" },
    ],
  },
  "/red-team/ad-exploit/information-gathering/bloodhound": {
    eyebrow: "Information Gathering",
    title: "BloodHound & SharpHound",
    summary: "Collecte BloodHound CE pour visualisation des chemins d'attaque.",
    anchors: [],
    facts: [],
    related: [
      { href: "/my-tools/bashhound-ce", label: "BashHound-CE", meta: "My Tools" },
      { href: "/red-team/ad-exploit/information-gathering/netexec", label: "NetExec", meta: "Information Gathering" },
    ],
  },
  "/red-team/ad-exploit/information-gathering/password-misconfigs": {
    eyebrow: "Information Gathering",
    title: "Password Misconfigs",
    summary: "GPP, descriptions, AutoLogon et shares pour trouver des credentials exposés.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/pre-exploitation/password-misconfigs", label: "Password Misconfigs", meta: "Pre-Exploitation" },
      { href: "/red-team/ad-exploit/information-gathering/netexec", label: "NetExec", meta: "Information Gathering" },
    ],
  },
  "/red-team/ad-exploit/information-gathering/laps-enum": {
    eyebrow: "Information Gathering",
    title: "LAPS Enum",
    summary: "Détection et lecture des mots de passe LAPS v1 et v2.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/laps-abuse", label: "LAPS Abuse", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/information-gathering/netexec", label: "NetExec", meta: "Information Gathering" },
    ],
  },
  "/red-team/ad-exploit/information-gathering/kerberos-auth": {
    eyebrow: "Information Gathering",
    title: "Kerberos Auth",
    summary: "Obtention de TGT, gestion ccache et vérification Kerberos.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/kerberos-attacks", label: "Kerberos Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/information-gathering/netexec", label: "NetExec", meta: "Information Gathering" },
    ],
  },
  "/red-team/ad-exploit/information-gathering/pre-win2000": {
    eyebrow: "Information Gathering",
    title: "Pre-Win2000",
    summary: "Abus du groupe Pre-Windows 2000 Compatible Access pour null session.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/information-gathering/netexec", label: "NetExec", meta: "Information Gathering" },
      { href: "/red-team/ad-exploit/exploitation/maq-abuse", label: "MAQ Abuse", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/information-gathering/maq-abuse": {
    eyebrow: "Information Gathering",
    title: "MAQ Abuse",
    summary: "Vérification et exploitation de la Machine Account Quota.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/maq-abuse", label: "MAQ Abuse", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/delegation-attacks", label: "Delegation Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/information-gathering/linux-ad": {
    eyebrow: "Information Gathering",
    title: "Linux in AD",
    summary: "Enumération depuis Linux : realm, keytab, ccache et tickets Kerberos.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/information-gathering/kerberos-auth", label: "Kerberos Auth", meta: "Information Gathering" },
      { href: "/red-team/ad-exploit/information-gathering/netexec", label: "NetExec", meta: "Information Gathering" },
    ],
  },
  "/red-team/ad-exploit/pre-exploitation/relay-attacks": {
    eyebrow: "Pre-Exploitation",
    title: "Relay Attacks",
    summary: "Repérer les cibles sans signing, capturer et relayer les hashes NTLM.",
    anchors: [
      { href: "#recon", label: "Recon" },
      { href: "#responder", label: "Responder" },
      { href: "#ntlmrelayx", label: "ntlmrelayx" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/pre-exploitation/network-attacks", label: "Network Attacks", meta: "Pre-Exploitation" },
      { href: "/red-team/ad-exploit/pre-exploitation/coercion", label: "Coercion", meta: "Pre-Exploitation" },
    ],
  },
  "/red-team/ad-exploit/pre-exploitation/phishing": {
    eyebrow: "Pre-Exploitation",
    title: "Phishing & Initial Access",
    summary: "HTA, macros Office et combinaisons avec relay pour accès initial.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/pre-exploitation/relay-attacks", label: "Relay Attacks", meta: "Pre-Exploitation" },
      { href: "/red-team/ad-exploit/pre-exploitation/network-attacks", label: "Network Attacks", meta: "Pre-Exploitation" },
    ],
  },
  "/red-team/ad-exploit/pre-exploitation/network-attacks": {
    eyebrow: "Pre-Exploitation",
    title: "Network Attacks",
    summary: "IPv6 takeover avec mitm6, LLMNR/NBT-NS poisoning et WPAD abuse.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/pre-exploitation/relay-attacks", label: "Relay Attacks", meta: "Pre-Exploitation" },
      { href: "/red-team/ad-exploit/pre-exploitation/coercion", label: "Coercion", meta: "Pre-Exploitation" },
    ],
  },
  "/red-team/ad-exploit/pre-exploitation/wsus": {
    eyebrow: "Pre-Exploitation",
    title: "WSUS Attack",
    summary: "Exploiter un WSUS mal configuré (HTTP) pour pousser de fausses mises à jour.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/pre-exploitation/relay-attacks", label: "Relay Attacks", meta: "Pre-Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/gpo-abuse", label: "GPO Abuse", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/pre-exploitation/exchange": {
    eyebrow: "Pre-Exploitation",
    title: "Exchange / Outlook Attacks",
    summary: "PrivExchange, ProxyShell et relay NTLM via Exchange.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/pre-exploitation/relay-attacks", label: "Relay Attacks", meta: "Pre-Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/pre-exploitation/password-misconfigs": {
    eyebrow: "Pre-Exploitation",
    title: "Password Misconfigs",
    summary: "GPP, descriptions et shares pour trouver des credentials exposés.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/information-gathering/password-misconfigs", label: "Password Misconfigs", meta: "Information Gathering" },
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/pre-exploitation/coercion": {
    eyebrow: "Pre-Exploitation",
    title: "Coercion",
    summary: "PetitPotam, PrinterBug et Coercer pour forcer des authentifications NTLM.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/pre-exploitation/relay-attacks", label: "Relay Attacks", meta: "Pre-Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/delegation-attacks", label: "Delegation Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation": {
    eyebrow: "AD Exploit",
    title: "Exploitation",
    summary: "Kerberos, délégation, ACL, ADCS et abus de groupes sensibles.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/pre-exploitation", label: "Pre-Exploitation", meta: "AD Exploit" },
      { href: "/red-team/ad-exploit/post-exploitation", label: "Post-Exploitation", meta: "AD Exploit" },
    ],
  },
  "/red-team/ad-exploit/exploitation/credential-attacks": {
    eyebrow: "Exploitation",
    title: "Credential Attacks",
    summary: "LAPS, gMSA, DCSync et secrets locaux.",
    anchors: [
      { href: "#managed", label: "LAPS & gMSA" },
      { href: "#dcsync", label: "DCSync" },
      { href: "#local", label: "SAM / LSA" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/kerberos-attacks", label: "Kerberos Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/credential-dumping", label: "Credential Dumping", meta: "Win PrivEsc" },
    ],
  },
  "/red-team/ad-exploit/exploitation/kerberos-attacks": {
    eyebrow: "Exploitation",
    title: "Kerberos Attacks",
    summary: "AS-REP, Kerberoasting, PTT et tickets forgés.",
    anchors: [
      { href: "#asrep", label: "AS-REP Roasting" },
      { href: "#kerb", label: "Kerberoasting" },
      { href: "#ptt", label: "Pass-the-Ticket" },
      { href: "#forged", label: "Forged Tickets" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/delegation-attacks", label: "Delegation Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation/delegation-attacks": {
    eyebrow: "Exploitation",
    title: "Delegation Attacks",
    summary: "Unconstrained, constrained et RBCD.",
    anchors: [
      { href: "#enum", label: "Enumeration" },
      { href: "#rbcd", label: "RBCD" },
      { href: "#constrained", label: "Constrained" },
      { href: "#unconstrained", label: "Unconstrained" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/kerberos-attacks", label: "Kerberos Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/acl-gpo/acl-abuse", label: "ACL Abuse", meta: "ACL & GPO" },
    ],
  },
  "/red-team/ad-exploit/exploitation/domain-privesc": {
    eyebrow: "Exploitation",
    title: "Domain Privilege Escalation",
    summary: "Groupes sensibles, AdminSDHolder et trust attacks.",
    anchors: [
      { href: "#groups", label: "Sensitive Groups" },
      { href: "#sdprop", label: "AdminSDHolder" },
      { href: "#trust", label: "Trust Attacks" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/acl-gpo/acl-abuse", label: "ACL Abuse", meta: "ACL & GPO" },
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation/bloodyad-attacks": {
    eyebrow: "Exploitation",
    title: "BloodyAD Attacks",
    summary: "Manipulation LDAP directe : objets, ACLs et persistance.",
    anchors: [
      { href: "#objects", label: "Objects" },
      { href: "#reads", label: "Sensitive Reads" },
      { href: "#deleg", label: "Delegation" },
    ],
    facts: [],
    related: [
      { href: "/cheatsheets/bloodyad", label: "BloodyAD", meta: "Cheatsheet" },
      { href: "/red-team/ad-exploit/exploitation/acl-gpo/acl-abuse", label: "ACL Abuse", meta: "ACL & GPO" },
    ],
  },
  "/red-team/ad-exploit/exploitation/acl-gpo": {
    eyebrow: "Exploitation",
    title: "ACL & GPO",
    summary: "ACL abuse et ADCS attacks pour escalade domaine.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/acl-gpo/acl-abuse", label: "ACL Abuse", meta: "ACL & GPO" },
      { href: "/red-team/ad-exploit/exploitation/acl-gpo/adcs-attacks", label: "ADCS Attacks", meta: "ACL & GPO" },
    ],
  },
  "/red-team/ad-exploit/exploitation/acl-gpo/acl-abuse": {
    eyebrow: "ACL & GPO",
    title: "ACL Abuse",
    summary: "GenericAll, WriteDacl, owner takeover, shadow credentials et chaînes d'attaque.",
    anchors: [
      { href: "#recon", label: "Recon" },
      { href: "#generic", label: "GenericAll" },
      { href: "#dacl", label: "WriteDacl" },
      { href: "#group", label: "AddMember" },
      { href: "#chains", label: "Attack Chains" },
    ],
    facts: [],
    related: [
      { href: "/cheatsheets/bloodyad", label: "BloodyAD", meta: "Cheatsheet" },
      { href: "/red-team/ad-exploit/exploitation/acl-gpo/adcs-attacks", label: "ADCS Attacks", meta: "ACL & GPO" },
    ],
  },
  "/red-team/ad-exploit/exploitation/acl-gpo/adcs-attacks": {
    eyebrow: "ACL & GPO",
    title: "ADCS Attacks",
    summary: "ESC1, ESC4, ESC8 et relay vers Web Enrollment.",
    anchors: [
      { href: "#enum", label: "Enumeration" },
      { href: "#esc1", label: "ESC1 & ESC2" },
      { href: "#esc4", label: "ESC4 & ESC6" },
      { href: "#esc8", label: "ESC8 Relay" },
    ],
    facts: [],
    related: [
      { href: "/cheatsheets/certipy", label: "Certipy", meta: "Cheatsheet" },
      { href: "/red-team/esc", label: "ESC", meta: "Red Team Notes" },
    ],
  },
  "/red-team/ad-exploit/exploitation/backup-operator": {
    eyebrow: "Exploitation",
    title: "Backup Operator",
    summary: "Extraire SAM, SYSTEM et ntds.dit via les droits Backup Operators.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/server-operators", label: "Server Operators", meta: "Win PrivEsc" },
    ],
  },
  "/red-team/ad-exploit/exploitation/mssql-attacks": {
    eyebrow: "Exploitation",
    title: "MSSQL Attacks",
    summary: "xp_cmdshell, capture de hash et pivot via linked servers.",
    anchors: [
      { href: "#enum", label: "Enumeration" },
      { href: "#exec", label: "Command Exec" },
      { href: "#pivot", label: "Hash & Pivot" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/pre-exploitation/relay-attacks", label: "Relay Attacks", meta: "Pre-Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation/applocker-wdac": {
    eyebrow: "Exploitation",
    title: "AppLocker / WDAC Bypass",
    summary: "Contourner les restrictions d'exécution via LOLBAS et compilation.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/process-injection", label: "Process Injection", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/local-privesc", label: "Local PrivEsc", meta: "Win PrivEsc" },
    ],
  },
  "/red-team/ad-exploit/exploitation/laps-abuse": {
    eyebrow: "Exploitation",
    title: "LAPS Abuse",
    summary: "Lire les mots de passe LAPS v1/v2 et les utiliser pour mouvement latéral.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/information-gathering/laps-enum", label: "LAPS Enum", meta: "Information Gathering" },
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation/process-injection": {
    eyebrow: "Exploitation",
    title: "Process Injection",
    summary: "Shellcode injection et process hollowing pour exécution furtive.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/applocker-wdac", label: "AppLocker / WDAC", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/credential-dumping", label: "Credential Dumping", meta: "Win PrivEsc" },
    ],
  },
  "/red-team/ad-exploit/exploitation/maq-abuse": {
    eyebrow: "Exploitation",
    title: "MAQ Abuse",
    summary: "Créer un compte machine via MAQ pour une chaîne RBCD.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/delegation-attacks", label: "Delegation Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/dollar-ticket", label: "Dollar Ticket", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/information-gathering/maq-abuse", label: "MAQ Abuse", meta: "Information Gathering" },
    ],
  },
  "/red-team/ad-exploit/exploitation/dollar-ticket": {
    eyebrow: "Exploitation",
    title: "Dollar Ticket",
    summary: "Confusion de principal Kerberos (AD Linux / Samba) : un compte machine <user>$ est mappé sur l'utilisateur Unix <user> via auth_to_local.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/maq-abuse", label: "MAQ Abuse", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/information-gathering/linux-ad", label: "Linux in AD", meta: "Information Gathering" },
      { href: "/red-team/ad-exploit/exploitation/kerberos-attacks", label: "Kerberos Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation/account-operators": {
    eyebrow: "Exploitation",
    title: "Account Operators",
    summary: "Créer et modifier des utilisateurs via le groupe Account Operators.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/domain-privesc", label: "Domain PrivEsc", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/backup-operator", label: "Backup Operator", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation/print-server-operators": {
    eyebrow: "Exploitation",
    title: "Print & Server Operators",
    summary: "SeLoadDriverPrivilege via Print Operators pour obtenir SYSTEM sur le DC.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/server-operators", label: "Server Operators", meta: "Win PrivEsc" },
      { href: "/red-team/ad-exploit/exploitation/backup-operator", label: "Backup Operator", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation/ad-recycle-bin": {
    eyebrow: "Exploitation",
    title: "AD Recycle Bin",
    summary: "Lire les objets supprimés pour retrouver des credentials résiduels.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/ad-recycle-bin", label: "AD Recycle Bin", meta: "Win PrivEsc" },
    ],
  },
  "/red-team/ad-exploit/exploitation/dns-admins": {
    eyebrow: "Exploitation",
    title: "DNS Admins",
    summary: "Charger une DLL dans le service DNS via DnsAdmins pour SYSTEM.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/dns-admins", label: "DNS Admins", meta: "Win PrivEsc" },
      { href: "/red-team/ad-exploit/exploitation/print-server-operators", label: "Print & Server Operators", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation/gpo-abuse": {
    eyebrow: "Exploitation",
    title: "GPO Abuse",
    summary: "Modifier des GPOs pour exécuter du code sur les machines d'une OU.",
    anchors: [
      { href: "#enum", label: "Enumeration" },
      { href: "#modify", label: "Modification" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/acl-gpo/acl-abuse", label: "ACL Abuse", meta: "ACL & GPO" },
      { href: "/red-team/ad-exploit/exploitation/domain-privesc", label: "Domain PrivEsc", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/exploitation/misc-cves": {
    eyebrow: "Exploitation",
    title: "Misc CVEs",
    summary: "Zerologon, PrintNightmare, noPac et EternalBlue : détection rapide.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/kerberos-attacks", label: "Kerberos Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/acl-gpo/adcs-attacks", label: "ADCS Attacks", meta: "ACL & GPO" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation": {
    eyebrow: "AD Exploit",
    title: "Post-Exploitation",
    summary: "Mouvement latéral, persistance et nettoyage OPSEC.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation", label: "Exploitation", meta: "AD Exploit" },
      { href: "/red-team/pivoting", label: "Pivoting", meta: "Red Team Notes" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/lateral-movement": {
    eyebrow: "Post-Exploitation",
    title: "Lateral Movement",
    summary: "SMB, WMI, WinRM et Kerberos pour mouvement latéral.",
    anchors: [
      { href: "#smb", label: "SMB" },
      { href: "#kerberos", label: "Kerberos" },
      { href: "#remote", label: "WinRM & RDP" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/credential-dumping", label: "Credential Dumping", meta: "Win PrivEsc" },
      { href: "/red-team/pivoting", label: "Pivoting", meta: "Red Team Notes" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/procedures": {
    eyebrow: "Post-Exploitation",
    title: "Procedures & Cleanup",
    summary: "Golden/Silver/Diamond Ticket, Skeleton Key, DCShadow, BadSuccessor et nettoyage OPSEC.",
    anchors: [
      { href: "#persist", label: "Persistence" },
      { href: "#cleanup", label: "Cleanup" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/lateral-movement", label: "Lateral Movement", meta: "Post-Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/forest-trust-attacks", label: "Forest & Trust", meta: "Post-Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/acl-gpo/acl-abuse", label: "ACL Abuse", meta: "ACL & GPO" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/forest-trust-attacks": {
    eyebrow: "Post-Exploitation",
    title: "Forest & Trust Attacks",
    summary: "SID History, DACL inter-domaine et délégation contrainte à travers un trust.",
    anchors: [
      { href: "#recon", label: "Trust Recon" },
      { href: "#sidhistory", label: "SID History" },
      { href: "#cross-domain", label: "Cross-Domain" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/procedures", label: "Procedures & Cleanup", meta: "Post-Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/kerberos-attacks", label: "Kerberos Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/pass-the-hash": {
    eyebrow: "Post-Exploitation",
    title: "Pass-the-Hash",
    summary: "Réutiliser un hash NTLM sur SMB, WinRM, RDP et MSSQL, et ses limites.",
    anchors: [
      { href: "#obtain", label: "Obtain" },
      { href: "#reuse", label: "Reuse" },
      { href: "#limits", label: "Limits" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/pass-the-ticket", label: "Pass-the-Ticket", meta: "Post-Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/lateral-movement", label: "Lateral Movement", meta: "Post-Exploitation" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/pass-the-ticket": {
    eyebrow: "Post-Exploitation",
    title: "Pass-the-Ticket",
    summary: "Voler, convertir et rejouer des tickets Kerberos, y compris Overpass-the-Hash.",
    anchors: [
      { href: "#obtain", label: "Obtain" },
      { href: "#reuse", label: "Reuse" },
      { href: "#why", label: "PTT vs PTH" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/pass-the-hash", label: "Pass-the-Hash", meta: "Post-Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/kerberos-attacks", label: "Kerberos Attacks", meta: "Exploitation" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/dpapi": {
    eyebrow: "Post-Exploitation",
    title: "DPAPI & Credential Manager",
    summary: "Masterkeys, Credential Manager et vault, avec ou sans mot de passe.",
    anchors: [
      { href: "#collect", label: "Collect" },
      { href: "#local", label: "Local Decryption" },
      { href: "#backupkey", label: "Domain Backup Key" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/credential-dumping", label: "Credential Dumping", meta: "Win PrivEsc" },
      { href: "/red-team/ad-exploit/post-exploitation/pass-the-hash", label: "Pass-the-Hash", meta: "Post-Exploitation" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/win-privesc": {
    eyebrow: "Post-Exploitation",
    title: "Windows Privilege Escalation",
    summary: "Potato attacks, credential dumping et abus de groupes privilegiés.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/lateral-movement", label: "Lateral Movement", meta: "Post-Exploitation" },
      { href: "/red-team/privesc-windows", label: "Privesc Windows", meta: "Red Team Notes" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/win-privesc/potato-attacks": {
    eyebrow: "Windows Privilege Escalation",
    title: "Potato Attacks",
    summary: "GodPotato, PrintSpoofer et RoguePotato pour SeImpersonate vers SYSTEM.",
    anchors: [
      { href: "#enum", label: "Privileges" },
      { href: "#godpotato", label: "GodPotato" },
      { href: "#printspoofer", label: "PrintSpoofer" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/credential-dumping", label: "Credential Dumping", meta: "Win PrivEsc" },
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/local-privesc", label: "Local PrivEsc", meta: "Win PrivEsc" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/win-privesc/credential-dumping": {
    eyebrow: "Windows Privilege Escalation",
    title: "Credential Dumping",
    summary: "LSASS, SAM, LSA et DPAPI : tout extraire d'une machine Windows.",
    anchors: [
      { href: "#lsass", label: "LSASS" },
      { href: "#sam", label: "SAM & Registry" },
    ],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/lateral-movement", label: "Lateral Movement", meta: "Post-Exploitation" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/win-privesc/local-privesc": {
    eyebrow: "Windows Privilege Escalation",
    title: "Local PrivEsc",
    summary: "Services, tâches planifiées et credentials en clair pour escalade locale.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/potato-attacks", label: "Potato Attacks", meta: "Win PrivEsc" },
      { href: "/red-team/privesc-windows", label: "Privesc Windows", meta: "Red Team Notes" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/win-privesc/server-operators": {
    eyebrow: "Windows Privilege Escalation",
    title: "Server Operators",
    summary: "Modifier des services pour exécuter du code SYSTEM sur le DC.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/print-server-operators", label: "Print & Server Operators", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/potato-attacks", label: "Potato Attacks", meta: "Win PrivEsc" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/win-privesc/dns-admins": {
    eyebrow: "Windows Privilege Escalation",
    title: "DNS Admins",
    summary: "Charger une DLL dans le service DNS pour SYSTEM sur le DC.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/dns-admins", label: "DNS Admins", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/post-exploitation/win-privesc/server-operators", label: "Server Operators", meta: "Win PrivEsc" },
    ],
  },
  "/red-team/ad-exploit/post-exploitation/win-privesc/ad-recycle-bin": {
    eyebrow: "Windows Privilege Escalation",
    title: "AD Recycle Bin",
    summary: "Explorer les objets supprimés pour retrouver des credentials résiduels.",
    anchors: [],
    facts: [],
    related: [
      { href: "/red-team/ad-exploit/exploitation/ad-recycle-bin", label: "AD Recycle Bin", meta: "Exploitation" },
      { href: "/red-team/ad-exploit/exploitation/credential-attacks", label: "Credential Attacks", meta: "Exploitation" },
    ],
  },
  "/writeups/htb": {
    eyebrow: "Writeups HackTheBox",
    title: "Machines HTB",
    summary: "Résolutions triées par difficulté et OS.",
    anchors: [
      { href: "#easy", label: "Easy" },
      { href: "#medium", label: "Medium" },
      { href: "#hard", label: "Hard" },
      { href: "#insane", label: "Insane" },
    ],
    facts: [],
    related: [
      { href: "/writeups/ctf", label: "CTF", meta: "Compétitions et challenges" },
      { href: "/writeups/prolab", label: "ProLab", meta: "Labs red team HTB" },
    ],
  },
  "/writeups/ctf": {
    eyebrow: "Writeups CTF",
    title: "CTF & Compétitions",
    summary: "Writeups de challenges CTF par événement.",
    anchors: [{ href: "#ctf", label: "Challenges" }],
    facts: [],
    related: [
      { href: "/writeups/htb", label: "HackTheBox", meta: "Machines par difficulté" },
      { href: "/blog", label: "Blog", meta: "Articles techniques" },
    ],
  },
  "/writeups/prolab": {
    eyebrow: "Writeups ProLab",
    title: "HackTheBox ProLabs",
    summary: "Scénarios red team multi-machines, triés par tier.",
    anchors: [{ href: "#prolab", label: "Labs" }],
    facts: [],
    related: [
      { href: "/writeups/htb", label: "HackTheBox", meta: "Machines par difficulté" },
      { href: "/red-team", label: "Red Team Notes", meta: "Méthodologie" },
    ],
  },
  "/blog": {
    eyebrow: "Blog",
    title: "Notes techniques",
    summary: "Billets plus longs sur l'implémentation et les choix de design.",
    anchors: [
      { href: "#archive", label: "Articles" },
      { href: "#topics", label: "Topics" },
    ],
    facts: [],
    related: [
      { href: `/blog/${articles[0].slug}`, label: articles[0].title, meta: articles[0].category },
      { href: "/red-team", label: "Red Team Notes", meta: "Méthodologie offensive" },
    ],
  },
};

export function getRailContext(pathname: string): RailContext {
  if (staticRailContexts[pathname]) {
    return staticRailContexts[pathname];
  }

  const article = articles.find((a) => pathname === `/blog/${a.slug}`);
  if (article) {
    return {
      eyebrow: "Article",
      title: article.title,
      summary: article.excerpt,
      anchors: [{ href: "/blog", label: "← Blog" }],
      facts: [],
      related: articles
        .filter((a) => a.slug !== article.slug)
        .slice(0, 2)
        .map((a) => ({ href: `/blog/${a.slug}`, label: a.title, meta: `${a.category} · ${a.date}` })),
    };
  }

  const writeup = writeups.find((w) => pathname === `/writeups/${w.slug}`);
  if (writeup) {
    const backHref =
      writeup.type === "htb" ? "/writeups/htb" : writeup.type === "ctf" ? "/writeups/ctf" : "/writeups/prolab";
    const backLabel =
      writeup.type === "htb" ? "← HackTheBox" : writeup.type === "ctf" ? "← CTF" : "← ProLab";
    return {
      eyebrow: "Writeup",
      title: writeup.title,
      summary: writeup.excerpt,
      anchors: [{ href: backHref, label: backLabel }],
      facts: [],
      related: writeups
        .filter((w) => w.slug !== writeup.slug && w.type === writeup.type)
        .slice(0, 2)
        .map((w) => ({ href: `/writeups/${w.slug}`, label: w.title, meta: `${w.platform} · ${w.date}` })),
    };
  }

  return {
    eyebrow: "0xbbuddha",
    title: "Knowledge Base",
    summary: "Portfolio, writeups et notes techniques.",
    anchors: [],
    facts: [],
    related: [{ href: "/", label: "README", meta: "Accueil" }],
  };
}
