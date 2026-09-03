/*
  CRYPTIX SOCIETY — resource data
  ---------------------------------
  This file is the entire database for the site. To add a resource,
  add an object to RESOURCES. To add a category, add one to CATEGORIES
  and give it a slug — nothing else in the code needs to change.

  status: "core"     -> already vetted, straight from the society's own resource doc
          "proposed" -> suggested for the collection, not yet voted on by the group
  Flip "proposed" to "core" once the society has actually approved it.
*/

const CATEGORIES = [
  {
    slug: "start",
    name: "Start here",
    blurb: "Society rules, and getting a virtual machine running before you touch anything else."
  },
  {
    slug: "ethical-hacking",
    name: "Ethical hacking & pentesting",
    blurb: "Breaking into things on purpose, safely and legally, to learn how they fail."
  },
  {
    slug: "forensics",
    name: "Digital forensics",
    blurb: "Recovering and reading the evidence a system leaves behind."
  },
  {
    slug: "web-security",
    name: "Web application security",
    blurb: "The vulnerability classes that show up in almost every real bug bounty."
  },
  {
    slug: "cryptography",
    name: "Cryptography",
    blurb: "The subject the society is named after — ciphers, keys, and breaking both."
  },
  {
    slug: "reverse-engineering",
    name: "Reverse engineering & malware",
    blurb: "Reading compiled programs to work out what they actually do."
  },
  {
    slug: "networking",
    name: "Networking fundamentals",
    blurb: "You can't attack or defend a network you don't understand."
  },
  {
    slug: "osint",
    name: "OSINT",
    blurb: "Finding what's already public, and learning what your own footprint gives away."
  },
  {
    slug: "programming",
    name: "Programming & CS foundations",
    blurb: "The general-purpose skills that everything else in this list assumes you have."
  },
  {
    slug: "ctf",
    name: "CTF practice platforms",
    blurb: "Where to actually apply all of the above against a scoreboard."
  },
  {
    slug: "youtube",
    name: "Advanced YouTube channels",
    blurb: "Past the tutorials — channels for once the basics stop being the hard part."
  },
  {
    slug: "projects",
    name: "Society projects & progress",
    blurb: "What members are building or working through right now."
  }
];

const RESOURCES = [
  // ---------- START HERE (from the society's original doc) ----------
  {
    id: "vmware-what-is-a-vm",
    title: "What is a Virtual Machine?",
    url: "https://www.vmware.com/topics/virtual-machine",
    description: "VMware's own explainer on what a VM is and why you want one before you install anything else.",
    categories: ["start"],
    type: "article",
    level: "beginner",
    status: "core"
  },
  {
    id: "virtualbox",
    title: "Oracle VM VirtualBox",
    url: "https://www.virtualbox.org/",
    description: "Free and the society's pick — easiest of the three main options to get running on any host OS.",
    categories: ["start"],
    type: "tool",
    level: "beginner",
    status: "core",
    note: "Club recommendation"
  },
  {
    id: "vmware-workstation-pro",
    title: "VMware Workstation Pro",
    url: "https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion",
    description: "A heavier, more polished alternative to VirtualBox — now free for personal use.",
    categories: ["start"],
    type: "tool",
    level: "beginner",
    status: "core"
  },
  {
    id: "gfg-linux-on-vm",
    title: "Installing Linux Using a Virtual Machine",
    url: "https://www.geeksforgeeks.org/linux-unix/installing-linux-using-virtual-machine/",
    description: "Step-by-step walkthrough for getting a Linux guest OS running inside your new VM.",
    categories: ["start"],
    type: "article",
    level: "beginner",
    status: "core"
  },
  {
    id: "vm-setup-video",
    title: "VM setup — video walkthrough",
    url: "https://youtu.be/wX75Z-4MEoM",
    description: "Follow-along video for setting up your virtual machine, start to finish.",
    categories: ["start"],
    type: "video",
    level: "beginner",
    status: "core"
  },
  {
    id: "kali-linux",
    title: "Kali Linux",
    url: "https://www.kali.org/",
    description: "The society's recommended distro once your VM is ready — comes with most pentesting tools preinstalled.",
    categories: ["start", "ethical-hacking"],
    type: "tool",
    level: "beginner",
    status: "core"
  },

  // ---------- ETHICAL HACKING & PENTESTING ----------
  {
    id: "hackthebox",
    title: "Hack The Box",
    url: "https://www.hackthebox.com/",
    description: "The society's go-to practice platform — vulnerable machines and challenges of every difficulty.",
    categories: ["ethical-hacking", "ctf"],
    type: "platform",
    level: "beginner",
    status: "core"
  },
  {
    id: "overthewire",
    title: "OverTheWire: Wargames",
    url: "https://overthewire.org/wargames/",
    description: "Classic SSH-based wargames, starting from absolute basics (Bandit) up through much harder ones.",
    categories: ["ethical-hacking", "ctf"],
    type: "platform",
    level: "beginner",
    status: "core"
  },
  {
    id: "tryhackme",
    title: "TryHackMe",
    url: "https://tryhackme.com/",
    description: "Guided, structured learning paths — a gentler on-ramp than HTB if you want more hand-holding early on.",
    categories: ["ethical-hacking", "ctf"],
    type: "platform",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "hacktricks",
    title: "HackTricks",
    url: "https://book.hacktricks.wiki/",
    description: "A huge, constantly updated wiki of pentesting techniques — the thing people actually keep open during a box.",
    categories: ["ethical-hacking"],
    type: "article",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "payloadsallthethings",
    title: "PayloadsAllTheThings",
    url: "https://github.com/swisskyrepo/PayloadsAllTheThings",
    description: "A reference dump of payloads and bypasses for a huge range of vulnerability classes.",
    categories: ["ethical-hacking", "web-security"],
    type: "tool",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "metasploit-unleashed",
    title: "Metasploit Unleashed",
    url: "https://www.offsec.com/metasploit-unleashed/",
    description: "Free course from OffSec on the framework almost every intro pentesting class ends up using.",
    categories: ["ethical-hacking"],
    type: "course",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "nmap-guide",
    title: "Nmap Reference Guide",
    url: "https://nmap.org/book/man.html",
    description: "The official manual for the scanner you'll run before almost anything else on a target.",
    categories: ["ethical-hacking", "networking"],
    type: "article",
    level: "beginner",
    status: "proposed"
  },

  // ---------- DIGITAL FORENSICS ----------
  {
    id: "forensics-video",
    title: "Digital forensics — video walkthrough",
    url: "https://youtu.be/U2-JPqrALsA",
    description: "The society's intro video on getting started with forensics work.",
    categories: ["forensics"],
    type: "video",
    level: "beginner",
    status: "core"
  },
  {
    id: "exifdata",
    title: "exifdata.com",
    url: "https://www.exifdata.com/",
    description: "Upload an image and read back its embedded EXIF metadata directly in the browser.",
    categories: ["forensics"],
    type: "tool",
    level: "beginner",
    status: "core"
  },
  {
    id: "autopsy",
    title: "Autopsy",
    url: "https://www.autopsy.com/",
    description: "Free, GUI-based digital forensics platform built on The Sleuth Kit — a standard tool in real DFIR work.",
    categories: ["forensics"],
    type: "tool",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "cyberdefenders",
    title: "CyberDefenders",
    url: "https://cyberdefenders.org/",
    description: "Blue-team-focused labs — forensic images and logs to investigate, with write-ups after.",
    categories: ["forensics"],
    type: "platform",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "exiftool",
    title: "ExifTool",
    url: "https://exiftool.org/",
    description: "The command-line tool behind most metadata-reading sites — worth learning directly.",
    categories: ["forensics"],
    type: "tool",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "forensically",
    title: "Forensically",
    url: "https://29a.ch/photo-forensics/",
    description: "Free in-browser image forensics toolkit — error level analysis, clone detection, and more.",
    categories: ["forensics"],
    type: "tool",
    level: "intermediate",
    status: "proposed"
  },

  // ---------- WEB APPLICATION SECURITY ----------
  {
    id: "portswigger-academy",
    title: "PortSwigger Web Security Academy",
    url: "https://portswigger.net/web-security",
    description: "Free, and generally considered the best structured web security course that exists — has its own labs.",
    categories: ["web-security"],
    type: "course",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "owasp-top-ten",
    title: "OWASP Top 10",
    url: "https://owasp.org/www-project-top-ten/",
    description: "The standard reference list of the most critical web application risks — worth knowing cold.",
    categories: ["web-security"],
    type: "article",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "owasp-juice-shop",
    title: "OWASP Juice Shop",
    url: "https://owasp.org/www-project-juice-shop/",
    description: "Deliberately vulnerable web app you can run locally and legally attack.",
    categories: ["web-security"],
    type: "tool",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "pentesterlab",
    title: "PentesterLab",
    url: "https://pentesterlab.com/",
    description: "Bite-sized, hands-on exercises on specific real-world web vulnerabilities.",
    categories: ["web-security"],
    type: "platform",
    level: "intermediate",
    status: "proposed"
  },

  // ---------- CRYPTOGRAPHY ----------
  {
    id: "cryptohack",
    title: "CryptoHack",
    url: "https://cryptohack.org/",
    description: "Gamified cryptography challenges, from classical ciphers up through real attacks on modern crypto.",
    categories: ["cryptography"],
    type: "platform",
    level: "beginner",
    status: "proposed",
    note: "Fitting, given the society's name"
  },
  {
    id: "cryptopals",
    title: "Cryptopals",
    url: "https://cryptopals.com/",
    description: "The classic crypto challenge set — build the attacks yourself instead of just reading about them.",
    categories: ["cryptography"],
    type: "platform",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "dcode",
    title: "dCode",
    url: "https://www.dcode.fr/",
    description: "Huge library of cipher identifiers and solvers — handy as a reference while working a challenge.",
    categories: ["cryptography"],
    type: "tool",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "khan-academy-crypto",
    title: "Khan Academy: Cryptography",
    url: "https://www.khanacademy.org/computing/computer-science/cryptography",
    description: "Free video series on the underlying math, from Caesar ciphers up to RSA.",
    categories: ["cryptography"],
    type: "course",
    level: "beginner",
    status: "proposed"
  },

  // ---------- REVERSE ENGINEERING & MALWARE ----------
  {
    id: "ghidra",
    title: "Ghidra",
    url: "https://ghidra-sre.org/",
    description: "Free, powerful disassembler and decompiler — the standard free alternative to IDA Pro.",
    categories: ["reverse-engineering"],
    type: "tool",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "crackmes",
    title: "crackmes.one",
    url: "https://crackmes.one/",
    description: "A large library of small reverse-engineering challenges of every difficulty, with write-ups.",
    categories: ["reverse-engineering"],
    type: "platform",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "pwn-college",
    title: "pwn.college",
    url: "https://pwn.college/",
    description: "Free binary exploitation and RE course from Arizona State, with lecture videos and hands-on levels.",
    categories: ["reverse-engineering", "ethical-hacking"],
    type: "course",
    level: "advanced",
    status: "proposed"
  },
  {
    id: "malware-traffic-analysis",
    title: "Malware-Traffic-Analysis.net",
    url: "https://www.malware-traffic-analysis.net/",
    description: "Real packet captures from real malware infections to practice both RE and forensics against.",
    categories: ["reverse-engineering", "forensics"],
    type: "platform",
    level: "advanced",
    status: "proposed"
  },

  // ---------- NETWORKING FUNDAMENTALS ----------
  {
    id: "professor-messer",
    title: "Professor Messer",
    url: "https://www.professormesser.com/",
    description: "Free, complete video courses for Network+ and Security+ — excellent even if you're not sitting the exam.",
    categories: ["networking"],
    type: "course",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "cisco-netacad",
    title: "Cisco Networking Academy",
    url: "https://www.netacad.com/",
    description: "Free courses and Packet Tracer, Cisco's network simulator, for practicing without physical hardware.",
    categories: ["networking"],
    type: "course",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "wireshark-docs",
    title: "Wireshark documentation",
    url: "https://www.wireshark.org/docs/",
    description: "Official docs for the packet analyzer you'll end up using in forensics and networking work alike.",
    categories: ["networking", "forensics"],
    type: "tool",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "subnetting-net",
    title: "subnetting.net",
    url: "https://subnetting.net/",
    description: "Timed subnetting drills — the fastest way to actually get fluent at it.",
    categories: ["networking"],
    type: "tool",
    level: "beginner",
    status: "proposed"
  },

  // ---------- OSINT ----------
  {
    id: "osint-framework",
    title: "OSINT Framework",
    url: "https://osintframework.com/",
    description: "A clickable map of free OSINT tools organized by what you're trying to find out.",
    categories: ["osint"],
    type: "tool",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "tracelabs",
    title: "Trace Labs",
    url: "https://tracelabs.org/",
    description: "Runs OSINT CTFs aimed at finding real information to help locate missing persons.",
    categories: ["osint", "ctf"],
    type: "platform",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "bellingcat-toolkit",
    title: "Bellingcat's Online Investigation Toolkit",
    url: "https://bellingcat.gitbook.io/toolkit",
    description: "A working list of tools used by professional open-source investigators.",
    categories: ["osint"],
    type: "article",
    level: "intermediate",
    status: "proposed"
  },

  // ---------- PROGRAMMING & CS FOUNDATIONS ----------
  {
    id: "cs50",
    title: "CS50: Introduction to Computer Science",
    url: "https://cs50.harvard.edu/x/",
    description: "Harvard's free intro CS course — the most common recommended starting point for CS fundamentals.",
    categories: ["programming"],
    type: "course",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "freecodecamp",
    title: "freeCodeCamp",
    url: "https://www.freecodecamp.org/",
    description: "Free, project-based curriculum covering programming and web development from scratch.",
    categories: ["programming"],
    type: "course",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "the-odin-project",
    title: "The Odin Project",
    url: "https://www.theodinproject.com/",
    description: "Free full-stack web development curriculum, useful background for web security work.",
    categories: ["programming", "web-security"],
    type: "course",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "leetcode",
    title: "LeetCode",
    url: "https://leetcode.com/",
    description: "Practice problems for data structures and algorithms — useful for interviews and for staying sharp.",
    categories: ["programming"],
    type: "platform",
    level: "intermediate",
    status: "proposed"
  },

  // ---------- CTF PRACTICE PLATFORMS ----------
  {
    id: "picoctf",
    title: "picoCTF",
    url: "https://picoctf.org/",
    description: "Beginner-friendly CTF from Carnegie Mellon, running year-round with a huge practice archive.",
    categories: ["ctf"],
    type: "platform",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "ctftime",
    title: "CTFtime",
    url: "https://ctftime.org/",
    description: "Calendar of upcoming CTF competitions worldwide, plus team rankings — good for finding events to enter as a society.",
    categories: ["ctf"],
    type: "article",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "root-me",
    title: "Root-Me",
    url: "https://www.root-me.org/",
    description: "Hundreds of challenges spanning almost every category on this page in one place.",
    categories: ["ctf"],
    type: "platform",
    level: "intermediate",
    status: "proposed"
  },

  // ---------- ADVANCED YOUTUBE CHANNELS ----------
  {
    id: "yt-fireship",
    title: "Fireship",
    url: "https://www.youtube.com/@Fireship",
    description: "Fast, dense explainers on programming and CS concepts — great for closing knowledge gaps quickly.",
    categories: ["youtube", "programming"],
    type: "channel",
    level: "advanced",
    status: "proposed"
  },
  {
    id: "yt-liveoverflow",
    title: "LiveOverflow",
    url: "https://www.youtube.com/@LiveOverflow",
    description: "Deep, patient dives into binary exploitation and CTF challenges — explains the why, not just the steps.",
    categories: ["youtube", "reverse-engineering", "ctf"],
    type: "channel",
    level: "advanced",
    status: "proposed"
  },
  {
    id: "yt-ippsec",
    title: "IppSec",
    url: "https://www.youtube.com/@ippsec",
    description: "Full walkthroughs of retired Hack The Box machines — close to watching over a pentester's shoulder.",
    categories: ["youtube", "ethical-hacking"],
    type: "channel",
    level: "advanced",
    status: "proposed"
  },
  {
    id: "yt-john-hammond",
    title: "John Hammond",
    url: "https://www.youtube.com/@_JohnHammond",
    description: "CTF write-ups, malware analysis, and general infosec content, uploaded very frequently.",
    categories: ["youtube", "reverse-engineering", "ctf"],
    type: "channel",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "yt-networkchuck",
    title: "NetworkChuck",
    url: "https://www.youtube.com/@NetworkChuck",
    description: "High-energy networking and entry-level security content — a good on-ramp before the denser channels.",
    categories: ["youtube", "networking"],
    type: "channel",
    level: "beginner",
    status: "proposed"
  },
  {
    id: "yt-lowlevel",
    title: "Low Level",
    url: "https://www.youtube.com/@LowLevelTV",
    description: "C, assembly, and systems programming — the internals that make exploitation and RE make sense.",
    categories: ["youtube", "reverse-engineering", "programming"],
    type: "channel",
    level: "advanced",
    status: "proposed"
  },
  {
    id: "yt-tcm",
    title: "The Cyber Mentor / TCM Security",
    url: "https://www.youtube.com/@TCMSecurityAcademy",
    description: "Practical, course-length pentesting content from Heath Adams and the TCM Security team.",
    categories: ["youtube", "ethical-hacking"],
    type: "channel",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "yt-computerphile",
    title: "Computerphile",
    url: "https://www.youtube.com/@Computerphile",
    description: "Academics explaining CS and security concepts properly — including a lot of cryptography.",
    categories: ["youtube", "cryptography", "programming"],
    type: "channel",
    level: "intermediate",
    status: "proposed"
  },
  {
    id: "yt-nahamsec",
    title: "NahamSec",
    url: "https://www.youtube.com/@NahamSec",
    description: "Live bug bounty hunting on real scopes — watch a working methodology develop in real time.",
    categories: ["youtube", "web-security", "ethical-hacking"],
    type: "channel",
    level: "advanced",
    status: "proposed"
  }
];

/*
  PROJECTS
  --------
  Mirrors the "Your projects and progress" section of the original doc.
  There's no submission form wired up here — add an entry yourself, or
  see the README for how to hook this up to a Google Form / GitHub
  Discussions instead of editing this file by hand every time.
*/
const PROJECTS = [
  // {
  //   title: "Home lab Active Directory range",
  //   member: "Jane D.",
  //   description: "Building a small AD environment in VirtualBox to practice the attack paths from HTB's AD boxes.",
  //   url: "https://github.com/example/ad-lab",
  //   status: "in progress"
  // }
];
