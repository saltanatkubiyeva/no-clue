const networks = [
  {
    "n": 70,
    "q": "A web server administrator is configuring access settings to require users to authenticate first before accessing certain web pages. Which requirement of information security is addressed through the configuration?",
    "o": [
      "availability",
      "integrity",
      "scalability",
      "confidentiality"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nConfidentiality ensures that data is accessed only by authorized individuals. Authentication will help verify the identity of the individuals.",
    "pre": [],
    "t": "Security foundations",
    "u": "Security goals",
    "ru": "**Confidentiality** означает, что страницу с закрытыми данными могут читать только пользователи с разрешённым доступом. **Integrity** касается изменений данных, а **availability** — возможности открыть страницу, когда она нужна.",
    "id": "ns-70"
  },
  {
    "n": 121,
    "q": "Match the security term to the appropriate description. (Not all options are used.)",
    "o": [
      "vulnerability",
      "exploit",
      "assets",
      "threat",
      "mitigation",
      "risk"
    ],
    "a": [
      0,
      1,
      2,
      3,
      4
    ],
    "im": [
      "assets/121-0.jpg"
    ],
    "e": "",
    "pre": [],
    "p": [
      "a weakness in the design of a system that can be exploited by a threat",
      "a mechanism that takes advantage of a vulnerability",
      "the network equipment and confidential data owned by the organization",
      "a potential danger to the data and network functionality of a company",
      "the counter-measure to reduce the severity of a potential threat"
    ],
    "t": "Security foundations",
    "u": "Security goals",
    "ru": "**Vulnerability** — слабое место системы, а **exploit** — способ или средство, которое позволяет им воспользоваться.\n- **Assets** — данные, устройства и другие ресурсы, которые нужно защитить.\n- **Threat** — потенциальная причина ущерба.\n- **Mitigation** снижает вероятность ущерба или его размер.\n- **Risk** учитывает и вероятность события, и тяжесть его последствий.",
    "id": "ns-121"
  },
  {
    "n": 126,
    "q": "The network administrator for an e-commerce website requires a service that prevents customers from claiming that legitimate orders are fake. What service provides this type of guarantee?",
    "o": [
      "confidentiality",
      "authentication",
      "integrity",
      "nonrepudiation"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Security foundations",
    "u": "Security goals",
    "ru": "**Nonrepudiation** позволяет доказать, что заказ отправил конкретный клиент, даже если позже он это отрицает. Цифровая подпись связывает содержание заказа с ключом клиента.\n- **Authentication** проверяет личность клиента при входе.\n- **Integrity** позволяет обнаружить изменения заказа.\n- **Confidentiality** скрывает его содержание от посторонних.",
    "id": "ns-126"
  },
  {
    "n": 60,
    "q": "An administrator discovers that a user is accessing a newly established website that may be detrimental to company security. What action should the administrator take first in terms of the security policy?",
    "o": [
      "Ask the user to stop immediately and inform the user that this constitutes grounds for dismissal.",
      "Create a firewall rule blocking the respective website.",
      "Revise the AUP immediately and get all users to sign the updated AUP.",
      "Immediately suspend the network privileges of the user."
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Security foundations",
    "u": "Policy & devices",
    "ru": "**Acceptable Use Policy (AUP)** определяет, какие сайты сотрудникам разрешено посещать. Сначала администратор вносит новое ограничение в AUP и знакомит сотрудников с ним под подпись. Блокировка сайта сама по себе не сообщает сотрудникам о новом правиле.",
    "id": "ns-60"
  },
  {
    "n": 102,
    "q": "An administrator is trying to develop a BYOD security policy for employees that are bringing a wide range of devices to connect to the company network. Which three objectives must the BYOD security policy address? (Choose three.)",
    "o": [
      "All devices must be insured against liability if used to compromise the corporate network.",
      "All devices must have open authentication with the corporate network.",
      "Rights and activities permitted on the corporate network must be defined.",
      "Safeguards must be put in place for any personal device being compromised.",
      "The level of access of employees when connecting to the corporate network must be defined.",
      "All devices should be allowed to attach to the corporate network flawlessly."
    ],
    "a": [
      2,
      3,
      4
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Security foundations",
    "u": "Policy & devices",
    "ru": "Политика **BYOD** определяет, что сотрудник вправе делать с личного устройства, какие ресурсы компании ему доступны и как компания защищает его личные данные.",
    "id": "ns-102"
  },
  {
    "n": 108,
    "q": "Which two options are security best practices that help mitigate BYOD risks? (Choose two.)",
    "o": [
      "Use paint that reflects wireless signals and glass that prevents the signals from going outside the building.",
      "Keep the device OS and software updated.",
      "Only allow devices that have been approved by the corporate IT team.",
      "Only turn on Wi-Fi when using the wireless network.",
      "Decrease the wireless antenna gain level.",
      "Use wireless MAC address filtering."
    ],
    "a": [
      1,
      3
    ],
    "im": [],
    "e": "Explanation:\nMany companies now support employees and visitors attaching and using wireless devices that connect to and use the corporate wireless network. This practice is known as a bring-your-own-device policy or BYOD. Commonly, BYOD security practices are included in the security policy. Some best practices that mitigate BYOD risks include the following:\nUse unique passwords for each device and account.\nTurn off Wi-Fi and Bluetooth connectivity when not being used. Only connect to trusted networks.\nKeep the device OS and other software updated.\nBackup any data stored on the device.\nSubscribe to a device locator service with a remote wipe feature.\nProvide antivirus software for approved BYODs.\nUse Mobile Device Management (MDM) software that allows IT teams to track the device and implement security settings and software controls.",
    "pre": [],
    "t": "Security foundations",
    "u": "Policy & devices",
    "ru": "**Обновления ОС и приложений** устраняют известные уязвимости личного устройства. Если включать **Wi-Fi** только на время использования, устройство не будет автоматически подключаться к нежелательным сетям в остальное время.",
    "id": "ns-108"
  },
  {
    "n": 124,
    "q": "When the Cisco NAC appliance evaluates an incoming connection from a remote device against the defined network policies, what feature is being used?",
    "o": [
      "posture assessment",
      "remediation of noncompliant systems",
      "authentication and authorization",
      "quarantining of noncompliant systems"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Security foundations",
    "u": "Policy & devices",
    "ru": "**Posture assessment** проверяет, соответствует ли устройство требованиям безопасности, например установлены ли обновления. Если проверка выявляет нарушения, **quarantine** ограничивает доступ к сети, а **remediation** устраняет нарушения.",
    "id": "ns-124"
  },
  {
    "n": 11,
    "q": "What are two security measures used to protect endpoints in the borderless network? (Choose two.)",
    "o": [
      "denylisting",
      "Snort IPS",
      "DLP",
      "DMZ",
      "rootkit"
    ],
    "a": [
      0,
      2
    ],
    "im": [],
    "e": "Explanation:\nMeasure\nPurpose\nantimalware software\nProtect endpoints from malware.\nspam filtering\nPrevent spam emails from reaching endpoints.\nblocklisting\nPrevent endpoints from connecting to websites with bad reputations by immediately blocking connections based on the latest reputation intelligence.\ndata loss prevention (DLP)\nPrevent sensitive information from being lost or stolen.",
    "pre": [],
    "t": "Security foundations",
    "u": "Policy & devices",
    "ru": "**Denylisting** блокирует программы и ресурсы из списка запрещённых. **DLP** контролирует, какие конфиденциальные данные пользователь передаёт с устройства. Оба механизма можно применять на самом устройстве за пределами офиса.",
    "id": "ns-11"
  },
  {
    "n": 88,
    "q": "A company is concerned with leaked and stolen corporate data on hard copies. Which data loss mitigation technique could help with this situation?",
    "o": [
      "strong PC security settings",
      "strong passwords",
      "shredding",
      "encryption"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nConfidential data should be shredded when no longer required. Otherwise, a thief could retrieve discarded reports and gain valuable information.",
    "pre": [],
    "t": "Security foundations",
    "u": "Policy & devices",
    "ru": "**Shredding** уничтожает бумажные копии документов. Пароли и шифрование защищают электронный файл, но на распечатке текст остаётся доступным.",
    "id": "ns-88"
  },
  {
    "n": 22,
    "q": "When describing malware, what is a difference between a virus and a worm?",
    "o": [
      "A virus focuses on gaining privileged access to a device, whereas a worm does not.",
      "A virus replicates itself by attaching to another file, whereas a worm can replicate itself independently.",
      "A virus can be used to launch a DoS attack (but not a DDoS), but a worm can be used to launch both DoS and DDoS attacks.",
      "A virus can be used to deliver advertisements without user consent, whereas a worm cannot."
    ],
    "a": [
      1
    ],
    "im": [
      "assets/22-0.jpg"
    ],
    "e": "Explanation:\nMalware can be classified as follows:\nVirus (self-replicates by attaching to another program or file)\nWorm (replicates independently of another program)\nTrojan horse (masquerades as a legitimate file or program)\nRootkit (gains privileged access to a machine while concealing itself)\nSpyware (collects information from a target system)\nAdware (delivers advertisements with or without consent)\nBot (waits for commands from the hacker)\nRansomware (holds a computer system or data captive until payment isreceived)",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Threat types",
    "ru": "**Virus** внедряется в файл или программу и копирует себя при запуске заражённого файла. **Worm** распространяется самостоятельно, а **Trojan horse** выдаёт себя за полезную программу.",
    "id": "ns-22"
  },
  {
    "n": 33,
    "q": "Which attack is defined as an attempt to exploit software vulnerabilities that are unknown or undisclosed by the vendor?",
    "o": [
      "zero-day",
      "Trojan horse",
      "brute-force",
      "man-in-the-middle"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Threat types",
    "ru": "**Zero-day** означает, что на момент атаки у поставщика ещё нет готового исправления уязвимости. Остальные варианты описывают вид вредоносной программы или способ атаки.",
    "id": "ns-33"
  },
  {
    "n": 21,
    "q": "Which two types of hackers are typically classified as grey hat hackers? (Choose two.)",
    "o": [
      "hacktivists",
      "cyber criminals",
      "vulnerability brokers",
      "script kiddies",
      "state-sponsored hackers"
    ],
    "a": [
      0,
      2
    ],
    "im": [],
    "e": "Explanation:\nGrey hat hackers may do unethical or illegal things, but not for personal gain or to cause damage. Hacktivists use their hacking as a form of political or social protest, and vulnerability brokers hack to uncover weaknesses and report them to vendors. Depending on the perspective one possesses, state-sponsored hackers are either white hat or black hat operators. Script kiddies create hacking scripts to cause damage or disruption. Cyber criminals use hacking to obtain financial gain by illegal means.",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Threat types",
    "ru": "Ключ относит к **grey hat** две группы. **Hacktivists** действуют ради общественной или политической цели, а **vulnerability brokers** продают сведения об уязвимостях. Такая классификация условна и зависит от разрешения на действия и целей участника.",
    "id": "ns-21"
  },
  {
    "n": 122,
    "q": "Which two types of attacks are examples of reconnaissance attacks? (Choose two.)",
    "o": [
      "brute force",
      "port scan",
      "ping sweep",
      "man-in-the-middle",
      "SYN flood"
    ],
    "a": [
      1,
      2
    ],
    "im": [],
    "e": "Explanation:\nReconnaissance attacks attempt to gather information about the targets. Ping sweeps will indicate which hosts are up and responding to pings, whereas port scans will indicate on which TCP and UDP ports the target is listening for incoming connections. Man-in-the-middle and brute force attacks are both examples of access attacks, and a SYN flood is an example of a denial of service (DoS) attack.",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Threat types",
    "ru": "**Ping sweep** показывает, какие узлы отвечают в сети. **Port scan** показывает, какие порты на них доступны. Оба метода относятся к сбору сведений о сети.",
    "id": "ns-122"
  },
  {
    "n": 80,
    "q": "What are two examples of DoS attacks? (Choose two.)",
    "o": [
      "port scanning",
      "SQL injection",
      "ping of death",
      "phishing",
      "buffer overflow"
    ],
    "a": [
      2,
      4
    ],
    "im": [],
    "e": "Explanation:\nThe buffer overflow and ping of death DoS attacks exploit system memory-related flaws on a server by sending an unexpected amount of data or malformed data to the server.",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Threat types",
    "ru": "**Ping of death** может привести к сбою при обработке пакета недопустимого размера. **Buffer overflow** может аварийно завершить процесс. Если из-за сбоя сервис перестаёт отвечать пользователям, возникает отказ в обслуживании (DoS).",
    "id": "ns-80"
  },
  {
    "n": 131,
    "q": "In an attempt to prevent network attacks, cyber analysts share unique identifiable attributes of known attacks with colleagues. What three types of attributes or indicators of compromise are helpful to share? (Choose three.)",
    "o": [
      "IP addresses of attack servers",
      "changes made to end system software",
      "netbios names of compromised firewalls",
      "features of malware files",
      "BIOS of attacking systems",
      "system ID of compromised systems"
    ],
    "a": [
      0,
      1,
      3
    ],
    "im": [],
    "e": "Explanation:\nMany network attacks can be prevented by sharing information about indicators of compromise (IOC). Each attack has unique identifiable attributes. Indicators of compromise are the evidence that an attack has occurred. IOCs can be identifying features of malware files, IP addresses of servers that are used in the attack, filenames, and characteristic changes made to end system software.",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Threat types",
    "ru": "**Indicators of Compromise (IoC)** — признаки возможного инцидента. IP-адреса вредоносных серверов помогают найти соединения с ними в журналах, изменения системы — выявить затронутые устройства, а признаки вредоносных файлов — обнаружить их копии.",
    "id": "ns-131"
  },
  {
    "n": 59,
    "q": "Which two options can limit the information discovered from port scanning? (Choose two.)",
    "o": [
      "intrusion prevention system",
      "firewall",
      "authentication",
      "passwords",
      "encryption"
    ],
    "a": [
      0,
      1
    ],
    "im": [],
    "e": "Explanation:\nUsing an intrusion prevention system (IPS) and firewall can limit the information that can be discovered with a port scanner. Authentication, encryption, and passwords provide no protection from loss of information from port scanning.",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Testing & controls",
    "ru": "**Firewall** ограничивает доступ к портам, а **intrusion prevention system** может распознать и заблокировать сканирование. Пароль и authentication проверяют пользователя, когда он уже обращается к доступной службе.",
    "id": "ns-59"
  },
  {
    "n": 105,
    "q": "What network testing tool can be used to identify network layer protocols running on a host?",
    "o": [
      "SIEM",
      "Nmap",
      "L0phtcrack",
      "Tripwire"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Testing & controls",
    "ru": "**Nmap** определяет, какие сетевые протоколы поддерживает узел.\n- **SIEM** собирает и сопоставляет события из журналов.\n- **L0phtCrack** проверяет надёжность паролей.\n- **Tripwire** отслеживает изменения файлов и конфигураций.",
    "id": "ns-105"
  },
  {
    "n": 65,
    "q": "What network testing tool is used for password auditing and recovery?",
    "o": [
      "Nessus",
      "Metasploit",
      "L0phtcrack",
      "SuperScan"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nThe Nesus tool provides remote vulnerability scanning that focuses on remote access, password misconfiguration, and DoS against the TCP/IP stack. L0phtcrack provides password auditing and recovery. Metasploit provides information about vulnerabilities and aids in penetration testing and IDS signature development.",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Testing & controls",
    "ru": "**L0phtCrack** используется для проверки надёжности и восстановления паролей.\n- **Nessus** — ищет известные уязвимости в системах.\n- **Metasploit** — используется для penetration testing, чтобы проверить, можно ли воспользоваться обнаруженными уязвимостями.\n- **SuperScan** — сканирует сеть и обнаруживает открытые порты.",
    "id": "ns-65"
  },
  {
    "n": 48,
    "q": "What type of network security test can detect and report changes made to network systems?",
    "o": [
      "vulnerability scanning",
      "network scanning",
      "integrity checking",
      "penetration testing"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nIntegrity checking is used to detect and report changes made to systems. Vulnerability scanning is used to find weaknesses and misconfigurations on network systems. Network scanning is used to discover available resources on the network.",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Testing & controls",
    "ru": "**Integrity checking** сравнивает текущее состояние файлов и конфигураций с сохранённым эталоном и сообщает об изменениях.\n- **Vulnerability scanning** ищет известные уязвимости.\n- **Network scanning** определяет, какие устройства доступны в сети и какие порты у них открыты.\n- **Penetration testing** проверяет, можно ли использовать уязвимости для получения несанкционированного доступа.",
    "id": "ns-48"
  },
  {
    "n": 47,
    "q": "What network testing tool would an administrator use to assess and validate system configurations against security policies and compliance standards?",
    "o": [
      "Tripwire",
      "L0phtcrack",
      "Nessus",
      "Metasploit"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nTripwire - This tool assesses and validates IT configurations against internal policies, compliance standards, and security best practices.",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Testing & controls",
    "ru": "**Tripwire** сверяет настройки системы с требованиями security policies и compliance standards. Например, если политика запрещает Telnet, а на устройстве он включён, Tripwire сообщит о нарушении.\n- **L0phtCrack** проверяет надёжность паролей и помогает их восстановить.\n- **Nessus** ищет известные уязвимости. Он также поддерживает compliance checks, поэтому формулировка вопроса допускает и этот вариант. В ключе указан Tripwire.\n- **Metasploit** используют для penetration testing, чтобы проверить, можно ли воспользоваться найденной уязвимостью.",
    "id": "ns-47"
  },
  {
    "n": 49,
    "q": "What network security testing tool has the ability to provide details on the source of suspicious network activity?",
    "o": [
      "SIEM",
      "SuperScan",
      "Zenmap",
      "Tripwire"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nThere are various network security tools available for network security testing and evaluation. SuperScan is a Microsoft port scanning software that detects open TCP and UDP ports on systems. Nmap and Zenmap are low-level network scanners available to the public. Tripwire is used to assess if network devices are compliant with network security policies. SIEM is used to provide real-time reporting of security events on the network.",
    "pre": [],
    "t": "Threats & assessment",
    "u": "Testing & controls",
    "ru": "**SIEM** собирает журналы разных систем и связывает события по времени, источнику и другим признакам.\n- **SuperScan** находит доступные узлы и открытые порты.\n- **Zenmap** показывает результаты сканирования сети в графическом интерфейсе.\n- **Tripwire** отслеживает изменения файлов и настроек.",
    "id": "ns-49"
  },
  {
    "n": 153,
    "q": "What are two security features commonly found in a WAN design? (Choose two.)",
    "o": [
      "WPA2 for data encryption of all data between sites",
      "firewalls protecting the main and remote sites",
      "outside perimeter security including continuous video surveillance",
      "port security on all user-facing ports",
      "VPNs used by mobile workers between sites"
    ],
    "a": [
      1,
      4
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Network architecture",
    "u": "Perimeters",
    "ru": "WAN соединяет удалённые офисы, часто через интернет. **Firewall** на входе в каждый офис проверяет трафик, а **VPN** шифрует данные сотрудника, который подключается к сети компании, например из гостиницы.\n- **WPA2** защищает соединение устройства с точкой доступа Wi-Fi.\n- **Port security** ограничивает подключение устройств к портам коммутатора внутри офиса.\n- **Video surveillance** помогает контролировать физический доступ на территорию.",
    "id": "ns-153"
  },
  {
    "n": 76,
    "q": "What is a characteristic of a DMZ zone?",
    "o": [
      "Traffic originating from the inside network going to the DMZ network is not permitted.",
      "Traffic originating from the outside network going to the DMZ network is selectively permitted.",
      "Traffic originating from the DMZ network going to the inside network is permitted.",
      "Traffic originating from the inside network going to the DMZ network is selectively permitted."
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nThe characteristics of a DMZ zone are as follows:\n​Traffic originating from the inside network going to the DMZ network is permitted.\n​Traffic originating from the outside network going to the DMZ network is selectively permitted.\nTraffic originating from the DMZ network going to the inside network is denied.",
    "pre": [],
    "t": "Network architecture",
    "u": "Perimeters",
    "ru": "В **DMZ** размещают серверы, доступные из интернета. Firewall пропускает из внешней сети в DMZ только запросы к опубликованным сервисам. Доступ к этим серверам не даёт доступа во внутреннюю сеть.",
    "id": "ns-76"
  },
  {
    "n": 44,
    "q": "How does a firewall handle traffic when it is originating from the private network and traveling to the DMZ network?",
    "o": [
      "The traffic is selectively denied based on service requirements.",
      "The traffic is usually permitted with little or no restrictions.",
      "The traffic is selectively permitted and inspected.",
      "The traffic is usually blocked."
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nTraffic originating from the private network is inspected as it travels toward the public or DMZ network. This traffic is permitted with little or no restriction. Inspected traffic returning from the DMZ or public network to the private network is permitted.",
    "pre": [],
    "t": "Network architecture",
    "u": "Perimeters",
    "ru": "**Firewall** обычно доверяет внутренней сети (private) больше, чем DMZ, поэтому пропускает трафик из private в DMZ почти без ограничений. Из интернета в DMZ он разрешает доступ только к выбранным сервисам.",
    "id": "ns-44"
  },
  {
    "n": 83,
    "q": "How does a firewall handle traffic when it is originating from the public network and traveling to the DMZ network?",
    "o": [
      "Traffic that is originating from the public network is inspected and selectively permitted when traveling to the DMZ network.",
      "Traffic that is originating from the public network is usually permitted with little or no restriction when traveling to the DMZ network.",
      "Traffic that is originating from the public network is usually forwarded without inspection when traveling to the DMZ network.",
      "Traffic that is originating from the public network is usually blocked when traveling to the DMZ network."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nTraffic originating from the public network and traveling toward the DMZ is selectively permitted and inspected. This type of traffic is typically email, DNS, HTTP, or HTTPS traffic. Return traffic from the DMZ to the public network is dynamically permitted.",
    "pre": [],
    "t": "Network architecture",
    "u": "Perimeters",
    "ru": "Firewall проверяет запросы из **public** в **DMZ** и пропускает только разрешённые правилами соединения. Например, из интернета можно открыть сайт по HTTPS, но подключиться к тому же серверу для администрирования нельзя без отдельного разрешения.",
    "id": "ns-83"
  },
  {
    "n": 5,
    "q": "What are the three core components of the Cisco Secure Data Center solution? (Choose three.)",
    "o": [
      "mesh network",
      "secure segmentation",
      "visibility",
      "threat defense",
      "servers",
      "infrastructure"
    ],
    "a": [
      1,
      2,
      3
    ],
    "im": [],
    "e": "Explanation:\nSecure segmentation is used when managing and organizing data in a data center. Threat defense includes a firewall and intrusion prevention system (IPS). Data center visibility is designed to simplify operations and compliance reporting by providing consistent security policy enforcement.",
    "pre": [],
    "t": "Network architecture",
    "u": "Data centers",
    "ru": "**Secure segmentation** ограничивает доступ между сегментами дата-центра.\n- **Visibility** показывает, какие устройства обмениваются данными и какие события происходят в сети.\n- **Threat defense** выявляет и блокирует угрозы.",
    "id": "ns-5"
  },
  {
    "n": 4,
    "q": "What provides both secure segmentation and threat defense in a Secure Data Center solution?",
    "o": [
      "Cisco Security Manager software",
      "AAA server",
      "Adaptive Security Appliance",
      "intrusion prevention system"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Network architecture",
    "u": "Data centers",
    "ru": "**Adaptive Security Appliance (ASA)** разделяет сеть на зоны и проверяет трафик между ними. Правила firewall определяют, какие соединения разрешить, а проверка трафика помогает блокировать угрозы.",
    "id": "ns-4"
  },
  {
    "n": 87,
    "q": "What is typically used to create a security trap in the data center facility?",
    "o": [
      "IDs, biometrics, and two access doors",
      "high resolution monitors",
      "redundant authentication servers",
      "a server without all security patches applied"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nSecurity traps provide access to the data halls where data center data is stored. As shown in the figure below, a security trap is similar to an air lock. A person must first enter the security trap using their badge ID proximity card. After the person is inside the security trap, facial recognition, fingerprints, or other biometric verifications are used to open the second door. The user must repeat the process to exit the data hall.",
    "pre": [],
    "t": "Network architecture",
    "u": "Data centers",
    "ru": "**Security trap (mantrap)** — это небольшой тамбур с двумя дверями. Вторая дверь открывается только после того, как первая закрылась и сотрудник подтвердил свою личность с помощью ID-карты и биометрии. Это предотвращает **tailgating** — проход постороннего человека вслед за авторизованным сотрудником.",
    "id": "ns-87"
  },
  {
    "n": 10,
    "q": "Which threat protection capability is provided by Cisco ESA?",
    "o": [
      "web filtering",
      "cloud access security",
      "spam protection",
      "Layer 4 traffic monitoring"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nEmail is a top attack vector for security breaches. Cisco ESA includes many threat protection capabilities for email such as spam protection, forged email detection, and Cisco advanced phishing protection.",
    "pre": [],
    "t": "Network architecture",
    "u": "Data centers",
    "ru": "**Email Security Appliance (ESA)** проверяет входящие письма и задерживает spam до доставки получателю. Web filtering проверяет обращения к сайтам.",
    "id": "ns-10"
  },
  {
    "n": 77,
    "q": "Which measure can a security analyst take to perform effective security monitoring against network traffic encrypted by SSL technology?",
    "o": [
      "Use a Syslog server to capture network traffic.",
      "Deploy a Cisco SSL Appliance.",
      "Require remote access connections through IPsec VPN.",
      "Deploy a Cisco ASA."
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nDeploy a Cisco SSL Appliance to decrypt SSL traffic and send it to intrusion prevention system (IPS) appliances to identify risks normally hidden by SSL.",
    "pre": [],
    "t": "Network architecture",
    "u": "Data centers",
    "ru": "Сетевой датчик видит зашифрованные пакеты, но не может проверить их содержимое. **Cisco SSL Appliance** расшифровывает разрешённые для проверки соединения и передаёт трафик средствам мониторинга.",
    "id": "ns-77"
  },
  {
    "n": 9,
    "q": "Which two tasks are associated with router hardening? (Choose two.)",
    "o": [
      "placing the router in a secure room",
      "disabling unused ports and interfaces",
      "installing the maximum amount of memory possible",
      "securing administrative access",
      "using uninterruptible power supplies"
    ],
    "a": [
      1,
      3
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Device hardening",
    "u": "Management",
    "ru": "Администратор отключает **unused ports and interfaces**, чтобы через них нельзя было подключиться к сети. Ограничение **administrative access** позволяет менять настройки только уполномоченным пользователям.",
    "id": "ns-9"
  },
  {
    "n": 141,
    "q": "What tool is available through the Cisco IOS CLI to initiate security audits and to make recommended configuration changes with or without administrator input?",
    "o": [
      "Control Plane Policing",
      "Cisco AutoSecure",
      "Cisco ACS",
      "Simple Network Management Protocol"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Device hardening",
    "u": "Management",
    "ru": "**Cisco AutoSecure** проверяет конфигурацию IOS и может автоматически изменить настройки для защиты маршрутизатора. Control Plane Policing ограничивает трафик к процессору устройства, Cisco ACS управляет доступом, а SNMP служит для мониторинга и управления.",
    "id": "ns-141"
  },
  {
    "n": 18,
    "q": "What is a limitation to using OOB management on a large enterprise network?",
    "o": [
      "Production traffic shares the network with management traffic.",
      "Terminal servers can have direct console connections to user devices needing management.",
      "OOB management requires the creation of VPNs.",
      "All devices appear to be attached to a single management network."
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nOOB management provides a dedicated management network without production traffic. Devices within that network, such as terminal servers, have direct console access for management purposes. Because in-band management runs over the production network, secure tunnels or VPNs may be needed. Failures on the production network may not be communicated to the OOB network administrator because the OOB management network may not be affected",
    "pre": [],
    "t": "Device hardening",
    "u": "Management",
    "ru": "При **OOB management** все устройства видны в одной сети управления. Чем больше устройств в ней, тем сложнее разграничить доступ к отдельным группам. Пользовательский трафик проходит по другой сети.",
    "id": "ns-18"
  },
  {
    "n": 101,
    "q": "A technician is to document the current configurations of all network devices in a college, including those in off-site buildings. Which protocol would be best to use to securely access the network devices?",
    "o": [
      "FTP",
      "HTTP",
      "SSH",
      "Telnet"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nTelnet sends passwords and other information in clear text, while SSH encrypts its data. FTP and HTTP do not provide remote device access for configuration purposes.",
    "pre": [],
    "t": "Device hardening",
    "u": "Management",
    "ru": "**SSH** шифрует команды администратора и ответы устройства. **Telnet** передаёт их открытым текстом. FTP предназначен для передачи файлов, а HTTP — для обмена веб-запросами и ответами.",
    "id": "ns-101"
  },
  {
    "n": 125,
    "q": "Which two steps are required before SSH can be enabled on a Cisco router? (Choose two.)",
    "o": [
      "Give the router a host name and domain name.",
      "Create a banner that will be displayed to users when they connect.",
      "Generate a set of secret keys to be used for encryption and decryption.",
      "Set up an authentication server to handle incoming connection requests.",
      "Enable SSH on the physical interfaces where the incoming connection requests will be received."
    ],
    "a": [
      0,
      2
    ],
    "im": [],
    "e": "Explanation:\nThere are four steps to configure SSH on a Cisco router. First, set the host name and domain name. Second, generate a set of RSA keys to be used for encrypting and decrypting the traffic. Third, create the user IDs and passwords of the users who will be connecting. Lastly, enable SSH on the vty lines on the router. SSH does not need to be set up on any physical interfaces, nor does an external authentication server need to be used. While it is a good idea to configure a banner to display legal information for connecting users, it is not required to enable SSH.​",
    "pre": [],
    "t": "Device hardening",
    "u": "Management",
    "ru": "В Cisco IOS администратор задаёт **host name** и **domain name**. Из них маршрутизатор формирует полное имя устройства при создании пары ключей RSA. Эти ключи позволяют SSH-серверу подтвердить свою подлинность.",
    "id": "ns-125"
  },
  {
    "n": 139,
    "q": "Which protocol or measure should be used to mitigate the vulnerability of using FTP to transfer documents between a teleworker and the company file server?",
    "o": [
      "SCP",
      "TFTP",
      "ACLs on the file server",
      "out-of-band communication channel"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nFile transfer using FTP is transmitted in plain text. The username and password would be easily captured if the data transmission is intercepted. Secure Copy Protocol (SCP) conducts the authentication and file transfer under SSH, thus the communication is encrypted. Like FTP, TFTP transfers files unencrypted. ACLs provide network traffic filtering but not encryption. Using an out-of-band communication channel (OOB) either requires physical access to the file server or, if done through the internet, does not necessarily encrypt the communication.",
    "pre": [],
    "t": "Device hardening",
    "u": "Management",
    "ru": "**SCP** передаёт файл внутри зашифрованного SSH-соединения. **TFTP** передаёт данные открыто. ACL на сервере ограничивает доступ к файлу, но не шифрует его при передаче.",
    "id": "ns-139"
  },
  {
    "n": 8,
    "q": "What will be the result of failed login attempts if the following command is entered into a router?",
    "o": [
      "All login attempts will be blocked for 150 seconds if there are 4 failed attempts within 90 seconds.",
      "All login attempts will be blocked for 90 seconds if there are 4 failed attempts within 150 seconds.",
      "All login attempts will be blocked for 1.5 hours if there are 4 failed attempts within 150 seconds.",
      "All login attempts will be blocked for 4 hours if there are 90 failed attempts within 150 seconds."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nThe components of the login block-for 150 attempts 4 within 90 command are as follows:\nThe expression block-for 150 is the time in seconds that logins will be blocked.\nThe expression attempts 4 is the number of failed attempts that will trigger the blocking of login requests.\nThe expression within 90 is the time in seconds in which the 4 failed attempts must occur.",
    "pre": [
      "login block-for 150 attempts 4 within 90"
    ],
    "t": "Device hardening",
    "u": "Management",
    "ru": "После **4 неудачных попыток за 90 секунд** маршрутизатор блокирует вход на **150 секунд**. Параметр within задаёт интервал подсчёта, а block-for — длительность блокировки.",
    "id": "ns-8"
  },
  {
    "n": 94,
    "q": "A user complains about being locked out of a device after too many unsuccessful AAA login attempts. What could be used by the network administrator to provide a secure authentication access method without locking a user out of a device?",
    "o": [
      "Use the login delay command for authentication attempts.",
      "Use the login local command for authenticating user access.",
      "Use the aaa local authentication attempts max-fail global configuration mode command with a higher number of acceptable failures.",
      "Use the none keyword when configuring the authentication method list."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nThe login delay command introduces a delay between failed login attempts without locking the account​. This provides a user with unlimited attempts at accessing a device without causing the user account to become locked and thus requiring administrator intervention.",
    "pre": [],
    "t": "Device hardening",
    "u": "Management",
    "ru": "**login delay** задаёт паузу между попытками входа. Это замедляет подбор пароля без блокировки учётной записи.",
    "id": "ns-94"
  },
  {
    "n": 117,
    "q": "Which privilege level has the most access to the Cisco IOS?",
    "o": [
      "level 0",
      "level 15",
      "level 7",
      "level 16",
      "level 1"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Device hardening",
    "u": "CLI access",
    "ru": "В Cisco IOS уровни прав идут от 0 до 15. Чем выше уровень, тем больше команд доступно. **Level 15** даёт полный доступ ко всем командам. По умолчанию после команды **enable** маршрутизатор переходит на этот уровень, и приглашение меняется с **Router>** на **Router#**. **Level 0** разрешает лишь несколько базовых команд.",
    "id": "ns-117"
  },
  {
    "n": 16,
    "q": "Which command raises the privilege level of the ping command to 7?",
    "o": [
      "user exec ping level 7",
      "authorization exec ping level 7",
      "accounting exec level 7 ping",
      "privilege exec level 7 ping"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Device hardening",
    "u": "CLI access",
    "ru": "**privilege exec level 7 ping** назначает команде ping минимальный уровень доступа 7. Слово exec указывает режим, в котором пользователь запускает ping.",
    "id": "ns-16"
  },
  {
    "n": 95,
    "q": "What are two drawbacks in assigning user privilege levels on a Cisco router? (Choose two.)",
    "o": [
      "Only a root user can add or remove commands.",
      "Privilege levels must be set to permit access control to specific device interfaces, ports, or slots.",
      "Assigning a command with multiple keywords allows access to all commands using those keywords.",
      "Commands from a lower level are always executable at a higher level.",
      "AAA must be enabled."
    ],
    "a": [
      2,
      3
    ],
    "im": [],
    "e": "Explanation:\nPrivilege levels may not provide desired flexibility and specificity because higher levels always inherit commands from lower levels, and commands with multiple keywords give the user access to all commands available for each keyword. Privilege levels cannot specify access control to interfaces, ports, or slots. AAA is not required to set privilege levels, but is required in order to create role-based views. The role of root user does not exist in privilege levels.",
    "pre": [],
    "t": "Device hardening",
    "u": "CLI access",
    "ru": "Более высокий **privilege level** наследует все команды нижних уровней. Кроме того, назначение уровня составной команде может открыть доступ к другим командам с теми же начальными словами. Поэтому трудно выдать строго ограниченный набор прав.",
    "id": "ns-95"
  },
  {
    "n": 17,
    "q": "What is a characteristic of a role-based CLI view of router configuration?",
    "o": [
      "A CLI view has a command hierarchy, with higher and lower views.",
      "When a superview is deleted, the associated CLI views are deleted.​",
      "A single CLI view can be shared within multiple superviews.",
      "Only a superview user can configure a new view and add or remove commands from the existing views.​"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nA CLI view has no command hierarchy, and therefore, no higher or lower views. Deleting a superview does not delete the associated CLI views. Only a root view user can configure a new view and add or remove commands from the existing views.​",
    "pre": [],
    "t": "Device hardening",
    "u": "CLI access",
    "ru": "**CLI view** задаёт набор доступных команд. Один и тот же набор можно включить в несколько **superview**, если разным ролям нужны общие команды.",
    "id": "ns-17"
  },
  {
    "n": 61,
    "q": "If AAA is already enabled, which three CLI steps are required to configure a router with a specific view? (Choose three.)",
    "o": [
      "Create a superview using the parser view view-name command.",
      "Associate the view with the root view.",
      "Assign users who can use the view.",
      "Create a view using the parser viewcommand.",
      "Assign a secret password to the view.",
      "Assign commands to the view."
    ],
    "a": [
      3,
      4,
      5
    ],
    "im": [],
    "e": "Explanation:\nThere are five steps involved to create a view on a Cisco router.\n1) AAA must be enabled.\n2) the view must be created.\n3) a secret password must be assigned to the view.\n4) commands must be assigned to the view.\n5) view configuration mode must be exited.",
    "pre": [],
    "t": "Device hardening",
    "u": "CLI access",
    "ru": "В root view администратор создаёт представление командой **parser view**, задаёт пароль через **secret** и указывает разрешённые команды через **commands**. Superview нужен для объединения нескольких готовых представлений.",
    "id": "ns-61"
  },
  {
    "n": 151,
    "q": "Which two characteristics apply to role-based CLI access superviews? (Choose two.)",
    "o": [
      "A specific superview cannot have commands added to it directly.",
      "CLI views have passwords, but superviews do not have passwords.",
      "A single superview can be shared among multiple CLI views.",
      "Deleting a superview deletes all associated CLI views.",
      "Users logged in to a superview can access all commands specified within the associated CLI views."
    ],
    "a": [
      0,
      4
    ],
    "im": [],
    "e": "Explanation:\nBy using a superview an administrator can assign users or groups of users to CLI views which contain a specific set of commands those users can access. Commands cannot be added directly to a superview but rather must be added to a CLI view and the CLI view added to the superview.",
    "pre": [],
    "t": "Device hardening",
    "u": "CLI access",
    "ru": "**Superview** даёт пользователю доступ ко всем командам включённых в него CLI views. Чтобы добавить команду, администратор изменяет один из этих CLI views. Напрямую добавить команду в superview нельзя.",
    "id": "ns-151"
  },
  {
    "n": 75,
    "q": "A company has a file server that shares a folder named Public. The network security policy specifies that the Public folder is assigned Read-Only rights to anyone who can log into the server while the Edit rights are assigned only to the network admin group. Which component is addressed in the AAA network service framework?",
    "o": [
      "automation",
      "accounting",
      "authentication",
      "authorization"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nAfter a user is successfully authenticated (logged into the server), the authorization is the process of determining what network resources the user can access and what operations (such as read or edit) the user can perform.",
    "pre": [],
    "t": "AAA & identity",
    "u": "Permissions",
    "ru": "**Authorization** определяет, кому разрешено только читать документ (Read), а кому ещё и менять его (Edit). **Authentication** устанавливает личность пользователя, а **accounting** ведёт учёт его действий.",
    "id": "ns-75"
  },
  {
    "n": 74,
    "q": "In an AAA-enabled network, a user issues the configure terminal command from the privileged executive mode of operation. What AAA function is at work if this command is rejected?",
    "o": [
      "authorization",
      "authentication",
      "auditing",
      "accounting"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nAuthentication must ensure that devices or end users are legitimate. Authorization is concerned with allowing and disallowing authenticated users access to certain areas and programs on the network. The configure terminal command is rejected because the user is not authorized to execute the command.",
    "pre": [],
    "t": "AAA & identity",
    "u": "Permissions",
    "ru": "Пользователь уже вошёл в систему. Теперь **authorization** проверяет, разрешено ли ему выполнить команду. **Authentication** проверяет личность при входе, а **accounting** записывает действия пользователя.",
    "id": "ns-74"
  },
  {
    "n": 38,
    "q": "Which two features are included by both TACACS+ and RADIUS protocols? (Choose two.)",
    "o": [
      "SIP support",
      "password encryption",
      "802.1X support",
      "separate authentication and authorization processes",
      "utilization of transport layer protocols"
    ],
    "a": [
      1,
      4
    ],
    "im": [],
    "e": "Explanation:\nBoth TACACS+ and RADIUS support password encryption (TACACS+ encrypts all communication) and use Layer 4 protocol (TACACS+ uses TCP and RADIUS uses UDP). TACACS+ supports separation of authentication and authorization processes, while RADIUS combines authentication and authorization as one process. RADIUS supports remote access technology, such as 802.1x and SIP; TACACS+ does not.",
    "pre": [],
    "t": "AAA & identity",
    "u": "AAA servers",
    "ru": "**RADIUS** и **TACACS+** защищают пароль при передаче и используют протоколы транспортного уровня. Классический RADIUS передаёт сообщения через UDP и скрывает пароль, а TACACS+ использует TCP и скрывает тело сообщения.",
    "id": "ns-38"
  },
  {
    "n": 40,
    "q": "What are three characteristics of the RADIUS protocol? (Choose three.)",
    "o": [
      "utilizes TCP port 49",
      "uses UDP ports for authentication and accounting",
      "supports 802.1X and SIP",
      "separates the authentication and authorization processes",
      "encrypts the entire body of the packet",
      "is an open RFC standard AAA protocol"
    ],
    "a": [
      1,
      2,
      5
    ],
    "im": [],
    "e": "Explanation:\nRADIUS is an open-standard AAA protocol using UDP port 1645 or 1812 for authentication and UDP port 1646 or 1813 for accounting. It combines authentication and authorization into one process; thus, a password is encrypted for transmission while the rest of the packet will be sent in plain text. RADIUS offers the expedited service and more comprehensive accounting desired by remote-access providers but provides lower security and less potential for customization than TACACS+.",
    "pre": [],
    "t": "AAA & identity",
    "u": "AAA servers",
    "ru": "**RADIUS** описан в открытых RFC, использует UDP и поддерживает 802.1X и SIP. TCP 49, защита всего тела сообщения и разделение функций AAA относятся к **TACACS+**.",
    "id": "ns-40"
  },
  {
    "n": 39,
    "q": "What function is provided by the RADIUS protocol?",
    "o": [
      "RADIUS provides encryption of the complete packet during transfer.",
      "RADIUS provides separate AAA services.",
      "RADIUS provides separate ports for authorization and accounting.",
      "RADIUS provides secure communication using TCP port 49."
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nWhen an AAA user is authenticated, RADIUS uses UDP port 1645 or 1812 for authentication and UDP port 1646 or 1813 for accounting. TACACS provides separate authorization and accounting services. When a RADIUS client is authenticated, it is also authorized. TACACS provides secure connectivity using TCP port 49. RADIUS hides passwords during transmission and does not encrypt the complete packet.",
    "pre": [],
    "t": "AAA & identity",
    "u": "AAA servers",
    "ru": "Формулировка ключа неточна. **RADIUS** использует UDP 1812 для authentication и authorization в одном обмене, а UDP 1813 — для accounting. Отдельного порта только для authorization нет.",
    "id": "ns-39"
  },
  {
    "n": 109,
    "q": "Refer to the exhibit. A network administrator configures AAA authentication on R1. Which statement describes the effect of the keyword single-connection in the configuration?",
    "o": [
      "R1 will open a separate connection to the TACACS+ server for each user authentication session.",
      "The authentication performance is enhanced by keeping the connection to the TACACS+ server open.",
      "The TACACS+ server only accepts one successful try for a user to authenticate with it.",
      "R1 will open a separate connection to the TACACS server on a per source IP address basis for each authentication session."
    ],
    "a": [
      1
    ],
    "im": [
      "assets/109-0.jpg"
    ],
    "e": "Explanation:\nThe single-connection keyword enhances TCP performance with TACACS+ by maintaining a single TCP connection for the life of the session. Without the single-connection keyword, a TCP connection is opened and closed per session.",
    "pre": [],
    "t": "AAA & identity",
    "u": "AAA servers",
    "ru": "С параметром **single-connection** маршрутизатор R1 отправляет несколько запросов TACACS+ по одному TCP-соединению. Аутентификация проходит быстрее, потому что R1 не устанавливает новое соединение для каждого запроса.",
    "id": "ns-109"
  },
  {
    "n": 3,
    "q": "Refer to the exhibit. A network administrator is configuring AAA implementation on an ASA device. What does the option link3 indicate?",
    "o": [
      "the network name where the AAA server resides",
      "the specific AAA server name",
      "the sequence of servers in the AAA server group",
      "the interface name"
    ],
    "a": [
      3
    ],
    "im": [
      "assets/3-0.jpg"
    ],
    "e": "",
    "pre": [],
    "t": "AAA & identity",
    "u": "AAA servers",
    "ru": "В команде **aaa-server** имя в скобках указывает интерфейс ASA, через который она обращается к серверу. IP-адрес сервера указан после host.",
    "id": "ns-3"
  },
  {
    "n": 148,
    "q": "What port state is used by 802.1X if a workstation fails authorization?",
    "o": [
      "disabled",
      "down",
      "unauthorized",
      "blocking"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "AAA & identity",
    "u": "802.1X",
    "ru": "Если клиент не прошёл проверку 802.1X, порт остаётся в состоянии **unauthorized**. Коммутатор блокирует обычный пользовательский трафик, но сохраняет возможность повторной аутентификации через EAPOL.",
    "id": "ns-148"
  },
  {
    "n": 12,
    "q": "Which three types of traffic are allowed when the authentication port-control auto command has been issued and the client has not yet been authenticated? (Choose three.)",
    "o": [
      "CDP",
      "802.1Q",
      "IPsec",
      "TACACS+",
      "STP",
      "EAPOL"
    ],
    "a": [
      0,
      4,
      5
    ],
    "im": [],
    "e": "Explanation:\nUntil the workstation is authenticated, 802.1X access control enables only Extensible Authentication Protocol over LAN (EAPOL), Cisco Discovery Protocol (CDP), and Spanning Tree Protocol (STP) traffic through the port to which the workstation is connected. After authentication succeeds, normal traffic can pass through the port.",
    "pre": [],
    "t": "AAA & identity",
    "u": "802.1X",
    "ru": "До авторизации порта 802.1X коммутатор допускает служебные кадры трёх типов.\n- **EAPOL** передаёт сообщения аутентификации между клиентом и коммутатором.\n- **CDP** помогает устройствам Cisco обнаруживать соседей.\n- **STP** предотвращает петли между коммутаторами.",
    "id": "ns-12"
  },
  {
    "n": 90,
    "q": "What command is used on a switch to set the port access entity type so the interface acts only as an authenticator and will not respond to any messages meant for a supplicant?",
    "o": [
      "dot1x pae authenticator",
      "authentication port-control auto",
      "aaa authentication dot1x default group radius",
      "dot1x system-auth-control"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nSets the Port Access Entity (PAE) type.\ndot1x pae [supplicant | authenticator | both]\nsupplicant—The interface acts only as a supplicant and does not respond to messages that are meant for an authenticator.\nauthenticator-—The interface acts only as an authenticator and does not respond to any messages meant for a supplicant.\nboth—The interface behaves both as a supplicant and as an authenticator and thus does respond to all dot1x messages.",
    "pre": [],
    "t": "AAA & identity",
    "u": "802.1X",
    "ru": "**dot1x pae authenticator** назначает порту роль authenticator. Коммутатор принимает сообщения клиента и передаёт их серверу аутентификации. Команда **dot1x system-auth-control** включает 802.1X на всём коммутаторе.",
    "id": "ns-90"
  },
  {
    "n": 144,
    "q": "What are the three components of an STP bridge ID? (Choose three.)",
    "o": [
      "the date and time that the switch was brought online",
      "the hostname of the switch",
      "the MAC address of the switch",
      "the extended system ID",
      "the bridge priority value",
      "the IP address of the management VLAN"
    ],
    "a": [
      2,
      3,
      4
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Switching",
    "ru": "**Bridge ID** в STP состоит из трёх частей. **Bridge priority** задаёт приоритет коммутатора, **extended system ID** обычно содержит номер VLAN, а **MAC address** позволяет различить коммутаторы с одинаковым приоритетом.",
    "id": "ns-144"
  },
  {
    "n": 30,
    "q": "What is the best way to prevent a VLAN hopping attack?",
    "o": [
      "Disable trunk negotiation for trunk ports and statically set nontrunk ports as access ports.",
      "Disable STP on all nontrunk ports.",
      "Use VLAN 1 as the native VLAN on trunk ports.",
      "Use ISL encapsulation on all trunk links."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nVLAN hopping attacks rely on the attacker being able to create a trunk link with a switch. Disabling DTP and configuring user-facing ports as static access ports can help prevent these types of attacks. Disabling the Spanning Tree Protocol (STP) will not eliminate VLAN hopping attacks.",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Switching",
    "ru": "**Disable trunk negotiation** отключает автоматическое согласование trunk через DTP. Если пользовательский порт настроен как access, подключённое устройство остаётся в назначенной VLAN.",
    "id": "ns-30"
  },
  {
    "n": 93,
    "q": "What ports can receive forwarded traffic from an isolated port that is part of a PVLAN?",
    "o": [
      "other isolated ports and community ports",
      "only promiscuous ports",
      "all other ports within the same community",
      "only isolated ports"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nPVLANs are used to provide Layer 2 isolation between ports within the same broadcast domain. The level of isolation can be specified\nwith three types of PVLAN ports:\n- Promiscuous ports that can forward traffic to all other ports\n- Isolated ports that can only forward traffic to promiscuous ports\n- Community ports that can forward traffic to other community ports and promiscuous ports",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Switching",
    "ru": "В **Private VLAN** устройство на isolated port может обмениваться данными только через **promiscuous port**, обычно ведущий к шлюзу. Прямой обмен с другими isolated и community портами запрещён.",
    "id": "ns-93"
  },
  {
    "n": 31,
    "q": "What would be the primary reason an attacker would launch a MAC address overflow attack?",
    "o": [
      "so that the switch stops forwarding traffic",
      "so that legitimate hosts cannot obtain a MAC address",
      "so that the attacker can see frames that are destined for other hosts",
      "so that the attacker can execute arbitrary code on the switch"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nA MAC address overflow attack (or MAC flooding) aims to fill the switch's MAC address table with fake entries, forcing the switch to treat all subsequent incoming frames as unknown unicast traffic. When this happens, the switch floods those frames out of all ports on the VLAN, which allows the attacker to use packet sniffing software to capture and view data intended for other devices.",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Switching",
    "ru": "Когда таблица MAC заполнена, коммутатор не может запомнить новые адреса. Кадры с неизвестным адресом назначения он рассылает на другие порты той же VLAN, поэтому их могут получить посторонние устройства.",
    "id": "ns-31"
  },
  {
    "n": 79,
    "q": "What security countermeasure is effective for preventing CAM table overflow attacks?",
    "o": [
      "DHCP snooping",
      "Dynamic ARP Inspection",
      "IP source guard",
      "port security"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nPort security is the most effective method for preventing CAM table overflow attacks. Port security gives an administrator the ability to manually specify what MAC addresses should be seen on given switch ports. It provides a method for limiting the number of MAC addresses that can be dynamically learned over a switch port.",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Switching",
    "ru": "**Port security** ограничивает число MAC-адресов, которые коммутатор запоминает на одном порту. Это защищает таблицу CAM от переполнения.\n- **DHCP snooping** проверяет сообщения DHCP.\n- **Dynamic ARP Inspection** проверяет соответствие IP и MAC в ARP.\n- **IP Source Guard** проверяет адрес источника входящих пакетов.",
    "id": "ns-79"
  },
  {
    "n": 78,
    "q": "Refer to the exhibit. Port security has been configured on the Fa 0/12 interface of switch S1. What action will occur when PC1 is attached to switch S1 with the applied configuration?",
    "o": [
      "Frames from PC1 will be forwarded since the switchport port-security violation command is missing.",
      "Frames from PC1 will be forwarded to its destination, and a log entry will be created.",
      "Frames from PC1 will be forwarded to its destination, but a log entry will not be created.",
      "Frames from PC1 will cause the interface to shut down immediately, and a log entry will be made.",
      "Frames from PC1 will be dropped, and there will be no log of the violation.",
      "Frames from PC1 will be dropped, and a log message will be created."
    ],
    "a": [
      3
    ],
    "im": [
      "assets/78-0.jpg"
    ],
    "e": "Explanation:\nManual configuration of the single allowed MAC address has been entered for port fa0/12. PC1 has a different MAC address and when attached will cause the port to shut down (the default action), a log message to be automatically created, and the violation counter to increment. The default action of shutdown is recommended because the restrict option might fail if an attack is underway.",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Switching",
    "ru": "MAC-адрес PC1 отличается от разрешённого на порту. В режиме **shutdown** по умолчанию коммутатор переводит порт в err-disabled и записывает событие.\n- **Restrict** отбрасывает кадры PC1 и сообщает о нарушении, оставляя порт активным.\n- **Protect** отбрасывает кадры без уведомления.",
    "id": "ns-78"
  },
  {
    "n": 123,
    "q": "Which Cisco solution helps prevent ARP spoofing and ARP poisoning attacks?",
    "o": [
      "Dynamic ARP Inspection",
      "IP Source Guard",
      "DHCP Snooping",
      "Port Security"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nDynamic ARP Inspection (DAI)\nis a security feature designed to mitigate\nARP spoofing and ARP poisoning attacks\n. It works by intercepting all ARP requests and replies on\nuntrusted ports\nand verifying each packet for a valid\nIP-to-MAC address binding\n. DAI relies on the\nDHCP snooping binding table\nto identify legitimate addresses, dropping and logging any invalid ARP messages to prevent a threat actor from poisoning the ARP caches of other devices on the network.",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Address validation",
    "ru": "**Dynamic ARP Inspection** проверяет IP- и MAC-адреса в ARP-сообщениях по таблице доверенных привязок.\n- **DHCP Snooping** собирает эти привязки из обмена DHCP.\n- **IP Source Guard** проверяет адрес источника IP-пакетов.\n- **Port Security** ограничивает MAC-адреса на порту.",
    "id": "ns-123"
  },
  {
    "n": 29,
    "q": "A network administrator is configuring DAI on a switch. Which command should be used on the uplink interface that connects to a router?",
    "o": [
      "ip arp inspection trust",
      "ip dhcp snooping",
      "ip arp inspection vlan",
      "spanning-tree portfast"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nIn general, a router serves as the default gateway for the LAN or VLAN on the switch. Therefore, the uplink interface that connects to a router should be a trusted port for forwarding ARP requests.",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Address validation",
    "ru": "**ip arp inspection trust** помечает порт к маршрутизатору как доверенный. DAI пропускает поступающие с него ARP-сообщения без проверки. Настройки DHCP snooping задают доверие для DHCP отдельно.",
    "id": "ns-29"
  },
  {
    "n": 92,
    "q": "Refer to the exhibit. The ip verify source command is applied on untrusted interfaces. Which type of attack is mitigated by using this configuration?",
    "o": [
      "DHCP spoofing",
      "DHCP starvation",
      "STP manipulation",
      "MAC and IP address spoofing"
    ],
    "a": [
      3
    ],
    "im": [
      "assets/92-0.jpg"
    ],
    "e": "Explanation:\nTo protect against MAC and IP address spoofing, apply the IP Source Guard security feature, using the\nip verify source\ncommand, on untrusted ports.",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Address validation",
    "ru": "**IP Source Guard** сверяет IP-адрес отправителя с привязкой к порту. В ключе указана также подмена MAC, но команда **ip verify source** сама по себе проверяет только IP. Для проверки MAC дополнительно требуется port security.",
    "id": "ns-92"
  },
  {
    "n": 97,
    "q": "What are two reasons to enable OSPF routing protocol authentication on a network? (Choose two.)",
    "o": [
      "to prevent data traffic from being redirected and then discarded",
      "to ensure faster network convergence",
      "to provide data security through encryption",
      "to prevent redirection of data traffic to an insecure link",
      "to ensure more efficient routing"
    ],
    "a": [
      0,
      3
    ],
    "im": [],
    "e": "Explanation:\nThe reason to configure OSPF authentication is to mitigate against routing protocol attacks like redirection of data traffic to an insecure link, and redirection of data traffic to discard it. OSPF authentication does not provide faster network convergence, more efficient routing, or encryption of data traffic.",
    "pre": [],
    "t": "Layer 2 & routing",
    "u": "Address validation",
    "ru": "**OSPF authentication** позволяет маршрутизатору проверять источник обновлений маршрутов. Это снижает риск того, что ложный маршрут направит трафик на незащищённый канал или на устройство, которое отбросит пакеты.",
    "id": "ns-97"
  },
  {
    "n": 63,
    "q": "ACLs are used primarily to filter traffic. What are two additional uses of ACLs? (Choose two.):",
    "o": [
      "specifying internal hosts for NAT",
      "identifying traffic for QoS",
      "specifying source addresses for authentication",
      "reorganizing traffic into VLANs",
      "filtering VTP packets"
    ],
    "a": [
      0,
      1
    ],
    "im": [],
    "e": "Explanation:\nACLs are used to filter traffic to determine which packets will be permitted or denied through the router and which packets will be subject to policy-based routing. ACLs can also be used to identify traffic that requires NAT and QoS services. Prefix lists are used to control which routes will be redistributed or advertised to other routers.",
    "pre": [],
    "t": "Access control lists",
    "u": "Filtering",
    "ru": "**ACL** определяет, какие пакеты подходят под заданные условия. **NAT** использует этот список для выбора внутренних адресов, которые нужно преобразовать, а **QoS** — для выбора трафика, которому нужно назначить приоритет.",
    "id": "ns-63"
  },
  {
    "n": 129,
    "q": "Which three statements are generally considered to be best practices in the placement of ACLs? (Choose three.)",
    "o": [
      "Filter unwanted traffic before it travels onto a low-bandwidth link.",
      "Place standard ACLs close to the destination IP address of the traffic.",
      "Place standard ACLs close to the source IP address of the traffic.",
      "Place extended ACLs close to the destination IP address of the traffic.",
      "Place extended ACLs close to the source IP address of the traffic.",
      "For every inbound ACL placed on an interface, there should be a matching outbound ACL."
    ],
    "a": [
      0,
      1,
      4
    ],
    "im": [],
    "e": "Explanation:\nExtended ACLs should be placed as close as possible to the source IP address, so that traffic that needs to be filtered does not cross the network and use network resources. Because standard ACLs do not specify a destination address, they should be placed as close to the destination as possible. Placing a standard ACL close to the source may have the effect of filtering all traffic, and limiting services to other hosts. Filtering unwanted traffic before it enters low-bandwidth links preserves bandwidth and supports network functionality. Decisions on placing ACLs inbound or outbound are dependent on the requirements to be met.",
    "pre": [],
    "t": "Access control lists",
    "u": "Filtering",
    "ru": "**Extended ACL** проверяет получателя и сервис, поэтому её ставят ближе к отправителю. **Standard ACL** проверяет только источник, поэтому её размещают ближе к получателю, чтобы сохранить доступ к другим сетям. Нежелательный трафик лучше блокировать до того, как он займёт дорогой канал связи.",
    "id": "ns-129"
  },
  {
    "n": 23,
    "q": "Which type of packet is unable to be filtered by an outbound ACL?",
    "o": [
      "multicast packet",
      "ICMP packet",
      "broadcast packet",
      "router-generated packet"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nTraffic that originates within a router such as pings from a command prompt, remote access from a router to another device, or routing updates are not affected by outbound access lists. The traffic must flow through the router in order for the router to apply the ACEs.",
    "pre": [],
    "t": "Access control lists",
    "u": "Filtering",
    "ru": "Исходящая ACL на интерфейсе IOS обычно проверяет пакеты, которые маршрутизатор пересылает между сетями. **Router-generated packet** создаёт сам маршрутизатор, поэтому такой пакет обычно проходит без этой проверки.",
    "id": "ns-23"
  },
  {
    "n": 137,
    "q": "Which two statements describe the effect of the access control list wildcard mask 0.0.0.15? (Choose two.)",
    "o": [
      "The first 28 bits of a supplied IP address will be matched.",
      "The last four bits of a supplied IP address will be matched.",
      "The first 28 bits of a supplied IP address will be ignored.",
      "The last four bits of a supplied IP address will be ignored.",
      "The last five bits of a supplied IP address will be ignored.",
      "The first 32 bits of a supplied IP address will be matched."
    ],
    "a": [
      0,
      3
    ],
    "im": [],
    "e": "Explanation:\nA wildcard mask uses 0s to indicate that bits must match. 0s in the first three octets represent 24 bits and four more zeros in the last octet, represent a total of 28 bits that must match. The four 1s represented by the decimal value of 15 represents the four bits to ignore.",
    "pre": [],
    "t": "Access control lists",
    "u": "Filtering",
    "ru": "В **wildcard mask** ноль требует совпадения бита, а единица разрешает различие. Последний октет маски 0.0.0.15 в двоичном виде равен 00001111. Поэтому первые 28 бит должны совпасть, а последние 4 могут быть любыми.",
    "id": "ns-137"
  },
  {
    "n": 150,
    "q": "Refer to the exhibit. Which two ACLs, if applied to the G0/1 interface of R2, would permit only the two LAN networks attached to R1 to access the network that connects to R2 G0/1 interface? (Choose two.)",
    "o": [
      "access-list 3 permit 192.168.10.128 0.0.0.63",
      "access-list 1 permit 192.168.10.0 0.0.0.127",
      "access-list 4 permit 192.168.10.0 0.0.0.255",
      "access-list 2 permit host 192.168.10.9\naccess-list 2 permit host 192.168.10.69",
      "access-list 5 permit 192.168.10.0 0.0.0.63\naccess-list 5 permit 192.168.10.64 0.0.0.63"
    ],
    "a": [
      1,
      4
    ],
    "im": [
      "assets/150-0.jpg"
    ],
    "e": "Explanation:\nThe permit 192.168.10.0 0.0.0.127 command ignores bit positions 1 through 7, which means that addresses 192.168.10.0 through 192.168.10.127 are allowed through. The two ACEs of permit 192.168.10.0 0.0.0.63 and permit 192.168.10.64 0.0.0.63 allow the same address range through the router.",
    "pre": [],
    "t": "Access control lists",
    "u": "Filtering",
    "ru": "Две сети R1 занимают адреса от 192.168.10.0 до 192.168.10.63 и от 192.168.10.64 до 192.168.10.127. **ACL 5** разрешает их по отдельности с wildcard 0.0.0.63. **ACL 1** охватывает тот же диапазон одной строкой с wildcard 0.0.0.127.",
    "id": "ns-150"
  },
  {
    "n": 24,
    "q": "Consider the access list command applied outbound on a router serial interface.",
    "o": [
      "The only traffic denied is echo-replies sourced from the 192.168.10.0/24 network. All other traffic is allowed.",
      "The only traffic denied is ICMP-based traffic. All other traffic is allowed.",
      "No traffic will be allowed outbound on the serial interface.",
      "Users on the 192.168.10.0/24 network are not allowed to transmit traffic to any other destination."
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "",
    "pre": [
      "access-list 100 deny icmp 192.168.10.0 0.0.0.255 any echo reply",
      "What is the effect of applying this access list command?"
    ],
    "t": "Access control lists",
    "u": "IOS rules",
    "ru": "Единственная строка ACL запрещает часть пакетов, а неявное правило **deny any** в конце блокирует все остальные. Разрешающей строки нет. В примере есть неточность в синтаксисе IOS — тип ICMP пишется echo-reply.",
    "id": "ns-24"
  },
  {
    "n": 113,
    "q": "The security policy in a company specifies that employee workstations can initiate HTTP and HTTPS connections to outside websites and the return traffic is allowed. However, connections initiated from outside hosts are not allowed. Which parameter can be used in extended ACLs to meet this requirement?",
    "o": [
      "dscp",
      "precedence",
      "eq",
      "established"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Access control lists",
    "u": "IOS rules",
    "ru": "Параметр **established** в TCP ACL проверяет, установлен ли флаг ACK или RST. Такие флаги характерны для ответных сегментов, но по ним одним нельзя подтвердить, что соединение действительно существует.",
    "id": "ns-113"
  },
  {
    "n": 120,
    "q": "When an inbound Internet-traffic ACL is being implemented, what should be included to prevent the spoofing of internal networks?",
    "o": [
      "ACEs to prevent traffic from private address spaces",
      "ACEs to prevent broadcast address traffic",
      "ACEs to prevent ICMP traffic",
      "ACEs to prevent HTTP traffic",
      "ACEs to prevent SNMP traffic"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nCommon ACEs to assist with antispoofing include blocking packets that have a source address in the 127.0.0.0/8 range, any private address, or any multicast addresses. Furthermore, the administrator should not allow any outbound packets with a source address other than a valid address that is used in the internal networks of the organization.",
    "pre": [],
    "t": "Access control lists",
    "u": "IOS rules",
    "ru": "На входе из интернета **ACL** должна блокировать пакеты с частными IP-адресами источника. Иначе внешний отправитель может выдать свой пакет за трафик из внутренней сети.",
    "id": "ns-120"
  },
  {
    "n": 62,
    "q": "Refer to the exhibit. A network administrator configures a named ACL on the router. Why is there no output displayed when the show command is issued?",
    "o": [
      "The ACL is not activated.",
      "The ACL name is case sensitive.",
      "The ACL has not been applied to an interface.",
      "No packets have matched the ACL statements yet."
    ],
    "a": [
      1
    ],
    "im": [
      "assets/62-0.jpg"
    ],
    "e": "",
    "pre": [],
    "t": "Access control lists",
    "u": "IOS rules",
    "ru": "**Имена ACL чувствительны к регистру.** Если в команде show изменить заглавную букву на строчную, IOS будет искать другой список. Отсутствие вывода в этом случае ничего не говорит о числе совпадений.",
    "id": "ns-62"
  },
  {
    "n": 110,
    "q": "A recently created ACL is not working as expected. The admin determined that the ACL had been applied inbound on the interface and that was the incorrect direction. How should the admin fix this issue?",
    "o": [
      "Delete the original ACL and create a new ACL, applying it outbound on the interface.",
      "Add an association of the ACL outbound on the same interface.",
      "Fix the ACE statements so that it works as desired inbound on the interface.",
      "Remove the inbound association of the ACL on the interface and reapply it outbound."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Access control lists",
    "u": "IOS rules",
    "ru": "В ключе предложено удалить и заново создать ACL, хотя направление задаётся при привязке списка к интерфейсу. В IOS обычно достаточно снять привязку **in** и применить тот же список с **out**.",
    "id": "ns-110"
  },
  {
    "n": 99,
    "q": "What two ICMPv6 message types must be permitted through IPv6 access control lists to allow resolution of Layer 3 addresses to Layer 2 MAC addresses? (Choose two.)",
    "o": [
      "neighbor solicitations",
      "echo requests",
      "neighbor advertisements",
      "echo replies",
      "router solicitations",
      "router advertisements"
    ],
    "a": [
      0,
      2
    ],
    "im": [],
    "e": "Explanation:\nIPv6 performs\naddress resolution\n(mapping a known Layer 3 IPv6 address to a Layer 2 MAC address) using the\nNeighbor Discovery (ND)\nprotocol instead of ARP. This process specifically requires\nNeighbor Solicitation (NS)\nmessages to request the MAC address and\nNeighbor Advertisement (NA)\nmessages to provide it; therefore, both must be permitted through access control lists for local network communication to function.",
    "pre": [],
    "t": "Access control lists",
    "u": "IPv6",
    "ru": "В IPv6 узел отправляет **Neighbor Solicitation**, чтобы узнать MAC-адрес соседа. Сосед сообщает свой адрес в **Neighbor Advertisement**. Router Solicitation и Router Advertisement помогают узлу обнаружить маршрутизаторы.",
    "id": "ns-99"
  },
  {
    "n": 25,
    "q": "Which command is used to activate an IPv6 ACL named ENG_ACL on an interface so that the router filters traffic prior to accessing the routing table?",
    "o": [
      "ipv6 access-class ENG_ACL in",
      "ipv6 traffic-filter ENG_ACL out",
      "ipv6 traffic-filter ENG_ACL in",
      "ipv6 access-class ENG_ACL out"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nFor the purpose of applying an access list to a particular interface, the ipv6 traffic-filter IPv6 command is equivalent to the access-group IPv4 command. The direction in which the traffic is examined (in or out) is also required.",
    "pre": [],
    "t": "Access control lists",
    "u": "IPv6",
    "ru": "**ipv6 traffic-filter ENG_ACL in** проверяет пакет при входе на интерфейс, до поиска маршрута. При **out** маршрутизатор уже выбрал выходной интерфейс. Команда access-class ограничивает доступ к терминальным линиям.",
    "id": "ns-25"
  },
  {
    "n": 140,
    "q": "Refer to the exhibit. The IPv6 access list LIMITED_ACCESS is applied on the S0/0/0 interface of R1 in the inbound direction. Which IPv6 packets from the ISP will be dropped by the ACL on R1?",
    "o": [
      "HTTPS packets to PC1",
      "ICMPv6 packets that are destined to PC1",
      "packets that are destined to PC1 on port 80",
      "neighbor advertisements that are received from the ISP router"
    ],
    "a": [
      1
    ],
    "im": [
      "assets/140-0.jpg"
    ],
    "e": "Explanation:\nThe access list LIMITED_ACCESS will block ICMPv6 packets from the ISP. Both port 80, HTTP traffic, and port 443, HTTPS traffic, are explicitly permitted by the ACL. The neighbor advertisements from the ISP router are implicitly permitted by the implicit permit icmp any any nd-na statement at the end of all IPv6 ACLs.",
    "pre": [],
    "t": "Access control lists",
    "u": "IPv6",
    "ru": "ACL разрешает веб-трафик к PC1 по TCP 80 и 443. Для **Neighbor Advertisement** в IPv6 ACL действует неявное разрешение nd-na. Остальные неразрешённые пакеты **ICMPv6** от провайдера к PC1 маршрутизатор отбрасывает.",
    "id": "ns-140"
  },
  {
    "n": 46,
    "q": "Which type of firewall is supported by most routers and is the easiest to implement?",
    "o": [
      "next generation firewall",
      "stateless firewall",
      "stateful firewall",
      "proxy firewall"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nPacket Filtering (Stateless) Firewall uses a simple policy table look-up that filters traffic based on specific criteria and is considered the easiest firewall to implement.",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Inspection",
    "ru": "**Stateless firewall** проверяет заголовок каждого пакета по правилам ACL независимо от предыдущих пакетов. **Stateful firewall** дополнительно учитывает, к какому соединению относится пакет.",
    "id": "ns-46"
  },
  {
    "n": 138,
    "q": "Which type of firewall is the most common and allows or blocks traffic based on Layer 3, Layer 4, and Layer 5 information?",
    "o": [
      "stateless firewall",
      "packet filtering firewall",
      "next generation firewall",
      "stateful firewall"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Inspection",
    "ru": "**Stateful firewall** сопоставляет IP-адреса (Layer 3) и порты (Layer 4) с состоянием сеанса (Layer 5). Так он определяет, относится ли пакет к уже разрешённому соединению.",
    "id": "ns-138"
  },
  {
    "n": 145,
    "q": "What are two differences between stateful and packet filtering firewalls? (Choose two.)",
    "o": [
      "A packet filtering firewall will prevent spoofing by determining whether packets belong to an existing connection while a stateful firewall follows pre-configured rule sets.",
      "A stateful firewall provides more stringent control over security than a packet filtering firewall.",
      "A packet filtering firewall is able to filter sessions that use dynamic port negotiations while a stateful firewall cannot.",
      "A stateful firewall will provide more logging information than a packet filtering firewall.",
      "A statefull firewall will examine each packet individually while a packet filtering firewall observes the state of a connection."
    ],
    "a": [
      1,
      3
    ],
    "im": [],
    "e": "Explanation:\nThere are many differences between a stateless and stateful firewall.\nStateless firewalls (packet filtering firewalls):\n- are susceptible to IP spoofing\n- do not reliably filter fragmented packets\n- use complex ACLs, which can be difficult to implement and maintain\n- cannot dynamically filter certain services\n- examine each packet individually rather than in the context of the state of a connection\nStateful firewalls:\n- are often used as a primary means of defense by filtering unwanted, unnecessary, or undesirable traffic\n- strengthen packet filtering by providing more stringent control over security\n- improve performance over packet filters or proxy servers\n- defend against spoofing and DoS attacks by determining whether packets belong to an existing connection or are from an unauthorized source\n- provide more log information than a packet filtering firewall",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Inspection",
    "ru": "**Stateful firewall** учитывает состояние соединения, поэтому может отклонять пакеты, которые не соответствуют сеансу, и записывать в журнал сведения о всём соединении. **Packet filtering firewall** проверяет пакеты по отдельности. Подробность журналов зависит от настроек.",
    "id": "ns-145"
  },
  {
    "n": 45,
    "q": "Which two protocols generate connection information within a state table and are supported for stateful filtering? (Choose two.)",
    "o": [
      "ICMP",
      "UDP",
      "DHCP",
      "TCP",
      "HTTP"
    ],
    "a": [
      3,
      4
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Inspection",
    "ru": "В ключе указаны **TCP** и **HTTP**. Firewall отслеживает состояние TCP-соединения, по которому может идти HTTP-трафик. Выбор спорный. Сам HTTP не хранит состояние между запросами, а для UDP firewall тоже может вести временные записи.",
    "id": "ns-45"
  },
  {
    "n": 84,
    "q": "A client connects to a Web server. Which component of this HTTP connection is not examined by a stateful firewall?",
    "o": [
      "the source IP address of the client traffic",
      "the destination port number of the client traffic",
      "the actual contents of the HTTP connection",
      "the source port number of the client traffic"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nStateful firewalls cannot prevent application layer attacks because they do not examine the actual contents of the HTTP connection.",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Inspection",
    "ru": "Обычный **stateful firewall** отслеживает IP-адреса, порты и состояние соединения. Чтобы проверить содержимое HTTP-запроса, firewall должен дополнительно анализировать данные прикладного уровня.",
    "id": "ns-84"
  },
  {
    "n": 66,
    "q": "Which type of firewall makes use of a server to connect to destination devices on behalf of clients?",
    "o": [
      "packet filtering firewall",
      "proxy firewall",
      "stateless firewall",
      "stateful firewall"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nAn application gateway firewall, also called a proxy firewall, filters information at Layers 3, 4, 5, and 7 of the OSI model. It uses a proxy server to connect to remote servers on behalf of clients. Remote servers will see only a connection from the proxy server, not from the individual clients.",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Inspection",
    "ru": "**Proxy firewall** принимает соединение от клиента и сам устанавливает второе соединение с сервером. **Stateful firewall** отслеживает состояние соединения между клиентом и сервером, а **stateless firewall** проверяет каждый пакет отдельно.",
    "id": "ns-66"
  },
  {
    "n": 114,
    "q": "A researcher is comparing the differences between a stateless firewall and a proxy firewall. Which two additional layers of the OSI model are inspected by a proxy firewall? (Choose two.)",
    "o": [
      "Layer 3",
      "Layer 4",
      "Layer 5",
      "Layer 6",
      "Layer 7"
    ],
    "a": [
      2,
      4
    ],
    "im": [],
    "e": "Explanation:\nPacket filtering firewalls are usually part of a router firewall, which permits or denies traffic based on Layer 3 and Layer 4 information.\nAn application gateway firewall (proxy firewall), as shown in the figure, filters information at Layers 3, 4, 5, and 7 of the OSI reference model.",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Inspection",
    "ru": "**Proxy firewall** создаёт отдельные сеансы с клиентом и сервером (**Layer 5**) и анализирует команды прикладного протокола (**Layer 7**). IP-адреса и порты относятся к Layer 3 и Layer 4 соответственно.",
    "id": "ns-114"
  },
  {
    "n": 42,
    "q": "What are two benefits of using a ZPF rather than a Classic Firewall? (Choose two.)",
    "o": [
      "ZPF allows interfaces to be placed into zones for IP inspection.",
      "The ZPF is not dependent on ACLs.",
      "Multiple inspection actions are used with ZPF.",
      "ZPF policies are easy to read and troubleshoot.",
      "With ZPF, the router will allow packets unless they are explicitly blocked."
    ],
    "a": [
      1,
      3
    ],
    "im": [],
    "e": "Explanation:\nThere are several benefits of a ZPF:\n- It is not dependent on ACLs.\n- The router security posture is to block unless explicitly allowed.\n- Policies are easy to read and troubleshoot with C3PL.\n- One policy affects any given traffic, instead of needing multiple ACLs and inspection actions.",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Zone policies",
    "ru": "В **ZPF** администратор может определить класс трафика по протоколу без ACL. Пара зон явно показывает, откуда и куда идёт трафик, а политика задаёт действия для каждого класса.",
    "id": "ns-42"
  },
  {
    "n": 41,
    "q": "Which zone-based policy firewall zone is system-defined and applies to traffic destined for the router or originating from the router?",
    "o": [
      "local zone",
      "inside zone",
      "self zone",
      "system zone",
      "outside zone"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nZone-based policy firewalls typically have the private (internal or trusted) zone, the public (external or untrusted) zone, and the default self zone, which does not require any interfaces. The private or internal zone is commonly used for internal LANs. The public zone would include the interfaces that connect to an external (outside the business) interface.",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Zone policies",
    "ru": "**Self zone** представляет сам маршрутизатор. В неё поступают пакеты, адресованные маршрутизатору, а из неё выходят пакеты, которые он создаёт сам. Транзитный трафик проходит между зонами интерфейсов.",
    "id": "ns-41"
  },
  {
    "n": 130,
    "q": "What function is performed by the class maps configuration object in the Cisco modular policy framework?",
    "o": [
      "identifying interesting traffic",
      "applying a policy to an interface",
      "applying a policy to interesting traffic",
      "restricting traffic through an interface"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nThere are three configuration objects in the MPF; class maps, policy maps, and service policy. The class maps configuration object uses match criteria to identify interesting traffic.",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Zone policies",
    "ru": "**Class-map** определяет, какие пакеты входят в класс. **Policy-map** задаёт действие для этого класса, а **service-policy** применяет политику к интерфейсу или паре зон.",
    "id": "ns-130"
  },
  {
    "n": 43,
    "q": "Place the steps for configuring zone-based policy (ZPF) firewalls in order from first to last. (Not all options are used.)",
    "o": [
      "Create zones.",
      "Define traffic classes.",
      "Create policies.",
      "Apply policies.",
      "Assign zones to interfaces.",
      "Create access lists."
    ],
    "a": [
      0,
      1,
      2,
      3,
      4
    ],
    "im": [
      "assets/43-0.jpg"
    ],
    "e": "",
    "pre": [],
    "p": [
      "1st",
      "2nd",
      "3rd",
      "4th",
      "5th"
    ],
    "t": "Firewalls & zones",
    "u": "Zone policies",
    "ru": "Сначала администратор создаёт **zones** и определяет **traffic classes**. Затем задаёт действия для классов в policy-map и применяет политику к паре зон. Интерфейсы добавляет в зоны последними, чтобы трафик сразу проходил по готовым правилам.",
    "id": "ns-43"
  },
  {
    "n": 103,
    "q": "What is the function of the pass action on a Cisco IOS Zone-Based Policy Firewall?",
    "o": [
      "logging of rejected or dropped packets",
      "inspecting traffic between zones for traffic control",
      "tracking the state of connections between zones",
      "forwarding traffic from one zone to another"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nThe pass action performed by Cisco IOS ZPF permits forwarding of traffic in a manner similar to the permit statement in an access control list.",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Zone policies",
    "ru": "Действие **pass** пропускает пакеты из исходной зоны в целевую без отслеживания соединения. Для ответа сервера клиенту нужно отдельное правило. При **inspect** firewall запоминает соединение и пропускает связанные с ним ответы автоматически.",
    "id": "ns-103"
  },
  {
    "n": 116,
    "q": "Refer to the exhibit. Which statement is true about the effect of this Cisco IOS zone-based policy firewall configuration?",
    "o": [
      "The firewall will automatically drop all HTTP, HTTPS, and FTP traffic.",
      "The firewall will automatically allow HTTP, HTTPS, and FTP traffic from s0/0/0 to g0/0 and will track the connections. Tracking the connection allows only return traffic to be permitted through the firewall in the opposite direction.",
      "The firewall will automatically allow HTTP, HTTPS, and FTP traffic from s0/0/0 to g0/0, but will not track the state of connections. A corresponding policy must be applied to allow return traffic to be permitted through the firewall in the opposite direction.",
      "The firewall will automatically allow HTTP, HTTPS, and FTP traffic from g0/0 to s0/0/0 and will track the connections. Tracking the connection allows only return traffic to be permitted through the firewall in the opposite direction.",
      "return traffic to be permitted through the firewall in the opposite direction.",
      "The firewall will automatically allow HTTP, HTTPS, and FTP traffic from g0/0 to s0/0/0, but will not track the state of connections. A corresponding policy must be applied to allow return traffic to be permitted through the firewall in the opposite direction."
    ],
    "a": [
      3
    ],
    "im": [
      "assets/116-0.jpg"
    ],
    "e": "",
    "pre": [],
    "t": "Firewalls & zones",
    "u": "Zone policies",
    "ru": "Firewall разрешает HTTP, HTTPS и FTP от **G0/0 к S0/0/0**. Действие **inspect** отслеживает эти соединения, поэтому от S0/0/0 к G0/0 firewall автоматически пропускает только ответы на них. В исходных вариантах часть текста повторяется.",
    "id": "ns-116"
  },
  {
    "n": 2,
    "q": "Which statement describes a difference between the Cisco ASA IOS CLI feature and the router IOS CLI feature?",
    "o": [
      "ASA uses the ? command whereas a router uses the help command to receive help on a brief description and the syntax of a command.",
      "To use a show command in a general configuration mode, ASA can use the command directly whereas a router will need to enter the do command before issuing the show command.",
      "To complete a partially typed command, ASA uses the Ctrl+Tab key combination whereas a router uses the Tab key.",
      "To indicate the CLI EXEC mode, ASA uses the % symbol whereas a router uses the # symbol."
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nThe ASA CLI is a proprietary OS which has a similar look and feel to the Cisco router IOS. Although it shares some common features with the router IOS, it has its unique features. For example, an ASA CLI command can be executed regardless of the current configuration mode prompt. The IOS do command is not required or recognized. Both the ASA CLI and the router CLI use the # symbol to indicate the EXEC mode. Both CLIs use the Tab key to complete a partially typed command. Different from the router IOS, the ASA provides a help command that provides a brief command description and syntax for certain commands.",
    "pre": [],
    "t": "Cisco ASA",
    "u": "Modes & privileges",
    "ru": "В режиме конфигурации **ASA** выполняет show напрямую. В **IOS** перед show нужно добавить do. В обеих системах Tab дополняет команду, а ? открывает справку.",
    "id": "ns-2"
  },
  {
    "n": 6,
    "q": "What are three characteristics of ASA transparent mode? (Choose three.)",
    "o": [
      "This mode does not support VPNs, QoS, or DHCP Relay.",
      "It is the traditional firewall deployment mode.",
      "This mode is referred to as a \"bump in the wire.\"",
      "NAT can be implemented between connected networks.",
      "In this mode the ASA is invisible to an attacker.",
      "The interfaces of the ASA separate Layer 3 networks and require IP addresses in different subnets."
    ],
    "a": [
      0,
      2,
      4
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Cisco ASA",
    "u": "Modes & privileges",
    "ru": "В **transparent mode** ASA работает как мост. Устройства по обе стороны видят одну IP-сеть, а в маршруте нет отдельного IP-перехода через ASA. Отсюда название **bump in the wire**. Ключ упрощает ограничения этого режима. Поддержка VPN, QoS и DHCP зависит от версии ASA.",
    "id": "ns-6"
  },
  {
    "n": 104,
    "q": "Refer to the exhibit. Based on the security levels of the interfaces on ASA1, what traffic will be allowed on the interfaces?",
    "o": [
      "Traffic from the Internet and DMZ can access the LAN.",
      "Traffic from the Internet and LAN can access the DMZ.",
      "Traffic from the Internet can access both the DMZ and the LAN.",
      "Traffic from the LAN and DMZ can access the Internet."
    ],
    "a": [
      3
    ],
    "im": [
      "assets/104-0.jpg"
    ],
    "e": "Explanation:\nASA devices have security levels assigned to each interface that are not part of a configured ACL. These security levels allow traffic from more secure interfaces, such as security level 100, to access less secure interfaces, such as level 0. By default, they allow traffic from more secure interfaces (higher security level) to access less secure interfaces (lower security level). Traffic from the less secure interfaces is blocked from accessing more secure interfaces.",
    "pre": [],
    "t": "Cisco ASA",
    "u": "Modes & privileges",
    "ru": "У LAN и DMZ уровень доверия **security level** выше, чем у outside. Поэтому ASA по умолчанию разрешает устройствам из обеих сетей подключаться к интернету. Для новых подключений из интернета в LAN или DMZ нужны отдельные правила.",
    "id": "ns-104"
  },
  {
    "n": 7,
    "q": "What is needed to allow specific traffic that is sourced on the outside network of an ASA firewall to reach an internal network?",
    "o": [
      "ACL",
      "NAT",
      "dynamic routing protocols",
      "outside security zone level 0"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nIn order to explicitly permit traffic from an interface with a lower security level to an interface with a higher security level, an ACL must be configured. By default, traffic will only flow from a higher security level to a lower.",
    "pre": [],
    "t": "Cisco ASA",
    "u": "Modes & privileges",
    "ru": "Чтобы разрешить новое соединение из менее доверенной зоны в более доверенную, администратор добавляет правило permit в **ACL**. NAT меняет адреса, а протоколы маршрутизации выбирают путь к сети.",
    "id": "ns-7"
  },
  {
    "n": 149,
    "q": "Match the ASA special hardware modules to the description.",
    "o": [
      "Advanced Inspection and Prevention (AIP)",
      "Content Security and Control (CSC)",
      "Cisco Advanced Inspection and Prevention Security Services Module (AIP-SSM)"
    ],
    "a": [
      0,
      1,
      2
    ],
    "im": [
      "assets/149-0.jpg"
    ],
    "e": "Explanation:\nThe advanced threat control and containment services of an ASA firewall are provided by integrating special hardware modules with the ASA architecture. These special modules include:\n- Advanced Inspection and Prevention (AIP) module – supports advanced IPS capability.\n- Content Security and Control (CSC) module – supports antimalware capabilities.\n- Cisco Advanced Inspection and Prevention Security Services Module (AIP-SSM) and Cisco Advanced Inspection and Prevention Security Services Card (AIP-SSC) – support protection against tens of thousands of known exploits.",
    "pre": [],
    "p": [
      "support advanced IPS capability",
      "support antimalware capabilities",
      "support protection against tens of thousands of known exploits"
    ],
    "t": "Cisco ASA",
    "u": "Modes & privileges",
    "ru": "**Advanced Inspection and Prevention (AIP)** добавляет функции IPS для обнаружения и блокировки угроз.\n- **Content Security and Control (CSC)** проверяет содержимое трафика на вредоносные программы.\n- **AIP-SSM** — модуль ASA, который распознаёт известные угрозы по сигнатурам.",
    "id": "ns-149"
  },
  {
    "n": 106,
    "q": "In the implementation of security on multiple devices, how do ASA ACLs differ from Cisco IOS ACLs?",
    "o": [
      "Cisco IOS routers utilize both named and numbered ACLs and Cisco ASA devices utilize only numbered ACLs.",
      "Cisco IOS ACLs are configured with a wildcard mask and Cisco ASA ACLs are configured with a subnet mask.",
      "Cisco IOS ACLs are processed sequentially from the top down and Cisco ASA ACLs are not processed sequentially.",
      "Cisco IOS ACLs utilize an implicit deny all and Cisco ASA ACLs end with an implicit permit all."
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nThe Cisco IOS ACLs are configured with a wildcard mask and the Cisco ASA ACLs are configured with a subnet mask. Both devices use an implicit deny, top down sequential processing, and named or numbered ACLs.",
    "pre": [],
    "t": "Cisco ASA",
    "u": "Access lists",
    "ru": "В IPv4 ACL на **Cisco IOS** wildcard mask отмечает единицами биты адреса, которые можно игнорировать. **ASA** использует обычную маску сети. Для сети /24 в IOS указывают 0.0.0.255, а на ASA — 255.255.255.0.",
    "id": "ns-106"
  },
  {
    "n": 1,
    "q": "Match the type of ASA ACLs to the description. (Not all options are used.)",
    "o": [
      "extended access lists",
      "webtype access lists",
      "standard access lists",
      "EtherType access lists",
      "No match"
    ],
    "a": [
      0,
      1,
      2,
      3,
      4
    ],
    "im": [
      "assets/1-0.jpg"
    ],
    "e": "",
    "pre": [],
    "p": [
      "used to specify source and destination addresses and protocol, ports, or the ICMP type",
      "used to support filtering for clientless SSL VPN",
      "used to identify the destination IP addresses only",
      "used only if the security appliance is running in transparent mode",
      "used to determine which IPv6 traffic to block or to forward at router interfaces"
    ],
    "t": "Cisco ASA",
    "u": "Access lists",
    "ru": "**Extended access lists** проверяют адреса отправителя и получателя, протокол и порты.\n- **Standard access lists** на ASA в этом примере задают адрес назначения.\n- **Webtype access lists** ограничивают доступ к ресурсам через clientless SSL VPN.\n- **EtherType access lists** фильтруют кадры по типу протокола в transparent mode. Для описания IPv6 здесь подходит **No match**.",
    "id": "ns-1"
  },
  {
    "n": 136,
    "q": "What is the purpose of the webtype ACLs in an ASA?",
    "o": [
      "to inspect outbound traffic headed towards certain web sites",
      "to restrict traffic that is destined to an ASDM",
      "to monitor return traffic that is in response to web server requests that are initiated from the inside interface",
      "to filter traffic for clientless SSL VPN users"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nThe webtype ACLs are used in a configuration that supports filtering for clientless SSL VPN users.",
    "pre": [],
    "t": "Cisco ASA",
    "u": "Access lists",
    "ru": "**Webtype ACL** определяет, какие веб-ресурсы пользователь может открыть через портал clientless SSL VPN. ASA проверяет запрос пользователя к конкретному ресурсу.",
    "id": "ns-136"
  },
  {
    "n": 67,
    "q": "Refer to the exhibit. What will be displayed in the output of the show running-config object command after the exhibited configuration commands are entered on an ASA 5506-X?",
    "o": [
      "host 192.168.1.4",
      "range 192.168.1.10 192.168.1.20",
      "host 192.168.1.3, host 192.168.1.4, and range 192.168.1.10 192.168.1.20",
      "host 192.168.1.3",
      "host 192.168.1.3 and host 192.168.1.4",
      "host 192.168.1.4 and range 192.168.1.10 192.168.1.20"
    ],
    "a": [
      1
    ],
    "im": [
      "assets/67-0.jpg"
    ],
    "e": "Explanation:\nThe show running-config object command is used to display or verify the IP address/mask pair within the object. There can only be one statement in the network object. Entering a second IP address/mask pair will replace the existing configuration.",
    "pre": [],
    "t": "Cisco ASA",
    "u": "Objects & services",
    "ru": "В одном **network object** ASA хранит одно определение адреса. Каждая новая строка host или range заменяет предыдущую, поэтому остаётся только последний диапазон **192.168.1.10–192.168.1.20**.",
    "id": "ns-67"
  },
  {
    "n": 68,
    "q": "Refer to the exhibit. According to the command output, which three statements are true about the DHCP options entered on the ASA? (Choose three.)",
    "o": [
      "The dhcpd address [ start-of-pool ]-[ end-of-pool ] inside command was issued to enable the DHCP server.",
      "The dhcpd address [ start-of-pool ]-[ end-of-pool ] inside command was issued to enable the DHCP client.",
      "The dhcpd enable inside command was issued to enable the DHCP server.",
      "The dhcpd auto-config outside command was issued to enable the DHCP client.",
      "The dhcpd auto-config outside command was issued to enable the DHCP server.",
      "The dhcpd enable inside command was issued to enable the DHCP client."
    ],
    "a": [
      0,
      2,
      3
    ],
    "im": [
      "assets/68-0.jpg"
    ],
    "e": "",
    "pre": [],
    "t": "Cisco ASA",
    "u": "Objects & services",
    "ru": "В ключе неточно описаны две команды ASA.\n- **dhcpd address** задаёт диапазон адресов для клиентов.\n- **dhcpd enable inside** включает DHCP-сервер на inside.\n- **dhcpd auto-config outside** передаёт клиентам параметры, полученные через outside. Сам DHCP-клиент на outside включается командой **ip address dhcp**.",
    "id": "ns-68"
  },
  {
    "n": 118,
    "q": "Refer to the exhibit. A network administrator has configured NAT on an ASA device. What type of NAT is used?",
    "o": [
      "inside NAT",
      "static NAT",
      "bidirectional NAT",
      "outside NAT"
    ],
    "a": [
      0
    ],
    "im": [
      "assets/118-0.jpg"
    ],
    "e": "Explanation:\nNAT can be deployed on an ASA using one of these methods:\ninside NAT - when a host from a higher-security interface has traffic destined for a lower-security interface and the ASA translates the internal host address to a global address\noutside NAT - when traffic from a lower-security interface destined for a host on the higher-security interface is translated\nbidirectional NAT – when both inside NAT and outside NAT are used together\nBecause the nat command is applied so that the inside interface is mapped to the outside interface, the NAT type is inside. Also, the dynamic keyword in the nat command indicates that it is a dynamic mapping.",
    "pre": [],
    "t": "Cisco ASA",
    "u": "Objects & services",
    "ru": "В записи **(inside,outside)** ASA преобразует адрес внутреннего узла при выходе во внешнюю сеть. Это **inside NAT**. Параметр dynamic указывает, что ASA назначает адрес из пула по мере необходимости.",
    "id": "ns-118"
  },
  {
    "n": 98,
    "q": "Which three functions are provided by the syslog logging service? (Choose three.)",
    "o": [
      "gathering logging information",
      "authenticating and encrypting data sent over the network",
      "retaining captured messages on the router when a router is rebooted",
      "specifying where captured information is stored",
      "distinguishing between information to be captured and information to be ignored",
      "setting the size of the logging buffer"
    ],
    "a": [
      0,
      3,
      4
    ],
    "im": [],
    "e": "Explanation:\nSyslog operations include gathering information, selecting which type of information to capture, and directing the captured information to a storage location. The logging service stores messages in a logging buffer that is time-limited, and cannot retain the information when a router is rebooted. Syslog does not authenticate or encrypt messages.",
    "pre": [],
    "t": "Monitoring",
    "u": "Logs & time",
    "ru": "**Syslog** собирает сообщения о событиях, различает их по уровню важности и отправляет в выбранное место — на консоль, в буфер или на сервер.",
    "id": "ns-98"
  },
  {
    "n": 20,
    "q": "Refer to the exhibit. Which two conclusions can be drawn from the syslog message that was generated by the router? (Choose two.)",
    "o": [
      "This message resulted from an unusual error requiring reconfiguration of the interface.",
      "This message indicates that service timestamps have been configured.",
      "This message indicates that the interface changed state five times.",
      "This message is a level 5 notification message.",
      "This message indicates that the interface should be replaced."
    ],
    "a": [
      1,
      3
    ],
    "im": [
      "assets/20-0.jpg"
    ],
    "e": "Explanation:\nThe message is a level 5 notification message as shown in the %LINEPROTO-5 section of the output. Messages reporting the link status are common and do not require replacing the interface or reconfiguring the interface. The date and time displayed at the beginning of the message indicates that service timestamps have been configured on the router.",
    "pre": [],
    "t": "Monitoring",
    "u": "Logs & time",
    "ru": "В **%LINEPROTO-5** цифра 5 означает уровень notification. Дата и время в начале сообщения показывают, что включены timestamps. По одной записи нельзя установить причину изменения состояния порта.",
    "id": "ns-20"
  },
  {
    "n": 19,
    "q": "Refer to the exhibit. A corporate network is using NTP to synchronize the time across devices. What can be determined from the displayed output?",
    "o": [
      "Router03 is a stratum 2 device that can provide NTP service to other devices in the network.",
      "The time on Router03 may not be reliable because it is offset by more than 7 seconds to the time server.",
      "The interface on Router03 that connects to the time sever has the IPv4 address 209.165.200.225.",
      "Router03 time is synchronized to a stratum 2 time server."
    ],
    "a": [
      0
    ],
    "im": [
      "assets/19-0.jpg"
    ],
    "e": "Explanation:\nThe\nshow ntp status\ncommand displays that Router03 is now a stratum 2 device synchronized with the NTP server at 209.165.220.225 and can provide NTP service to other devices in the network. The clock offset is only 7.0883 milliseconds, not 7.0883 seconds.",
    "pre": [],
    "t": "Monitoring",
    "u": "Logs & time",
    "ru": "В выводе **show ntp status** значение stratum 2 относится к Router03. Он уже синхронизирован с источником времени и может сам предоставлять время другим устройствам. Offset указан в миллисекундах.",
    "id": "ns-19"
  },
  {
    "n": 64,
    "q": "What two features are added in SNMPv3 to address the weaknesses of previous versions of SNMP? (Choose two.)",
    "o": [
      "authentication",
      "authorization with community string priority",
      "bulk MIB objects retrieval",
      "ACL management filtering",
      "encryption"
    ],
    "a": [
      0,
      4
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Monitoring",
    "u": "SNMP",
    "ru": "В режиме **authPriv** SNMPv3 проверяет подлинность отправителя (authentication) и шифрует содержимое сообщения (encryption). В режиме authNoPriv содержимое остаётся открытым.",
    "id": "ns-64"
  },
  {
    "n": 147,
    "q": "Match each SNMP operation to the corresponding description. (Not all options are used.)",
    "o": [
      "set-request",
      "get-bulk-request",
      "get-next-request",
      "get-response"
    ],
    "a": [
      0,
      1,
      2,
      3
    ],
    "im": [
      "assets/147-0.jpg"
    ],
    "e": "",
    "pre": [],
    "p": [
      "storing a value in a specific variable",
      "retrieving multiple rows in a table in a single transmission",
      "sequentially searching tables to retrieve a value from a variable",
      "replying to GET request and SET request messages that are sent by an NMS"
    ],
    "t": "Monitoring",
    "u": "SNMP",
    "ru": "**Set-request** меняет значение объекта на устройстве.\n- **Get-bulk-request** запрашивает сразу несколько значений.\n- **Get-next-request** запрашивает следующий объект в порядке обхода MIB.\n- **Get-response** возвращает результат запроса системе управления.",
    "id": "ns-147"
  },
  {
    "n": 128,
    "q": "What functionality is provided by Cisco SPAN in a switched network?",
    "o": [
      "It mirrors traffic that passes through a switch port or VLAN to another port for traffic analysis.",
      "It prevents traffic on a LAN from being disrupted by a broadcast storm.",
      "It protects the switched network from receiving BPDUs on ports that should not be receiving them.",
      "It copies traffic that passes through a switch interface and sends the data directly to a syslog or SNMP server for analysis.",
      "It inspects voice protocols to ensure that SIP, SCCP, H.323, and MGCP requests conform to voice standards.",
      "It mitigates MAC address overflow attacks."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nSPAN is a Cisco technology used by network administrators to monitor suspicious traffic or to capture traffic to be analyzed.",
    "pre": [],
    "t": "Monitoring",
    "u": "Traffic mirroring",
    "ru": "**SPAN** отправляет копию трафика выбранного порта или VLAN на порт анализатора. Исходные кадры продолжают путь к получателям. Если анализатор подключён к другому коммутатору, копии можно передать через RSPAN.",
    "id": "ns-128"
  },
  {
    "n": 85,
    "q": "Which network monitoring technology uses VLANs to monitor traffic on remote switches?",
    "o": [
      "IPS",
      "IDS",
      "TAP",
      "RSPAN"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nRemote SPAN (RSPAN) enables a network administrator to use the flexibility of VLANs to monitor traffic on remote switches.",
    "pre": [],
    "t": "Monitoring",
    "u": "Traffic mirroring",
    "ru": "**RSPAN** передаёт копии кадров через выделенную VLAN с одного коммутатора на другой. **TAP** копирует трафик непосредственно на линии, **IDS** обнаруживает угрозы, а **IPS** может блокировать пакеты.",
    "id": "ns-85"
  },
  {
    "n": 34,
    "q": "Match the network monitoring technology with the description.",
    "o": [
      "IDS",
      "RSPAN",
      "TAP",
      "IPS"
    ],
    "a": [
      0,
      1,
      2,
      3
    ],
    "im": [
      "assets/34-0.jpg"
    ],
    "e": "",
    "pre": [],
    "p": [
      "passively monitors network traffic",
      "uses VLANs to monitor traffic on remote switches",
      "a passive traffic splitting device implemented inline between a device of interest and the network",
      "can perform a packet drop to stop the trigger packets"
    ],
    "t": "Monitoring",
    "u": "Traffic mirroring",
    "ru": "**TAP** физически копирует трафик сетевого канала.\n- **RSPAN** передаёт копию трафика через специальную VLAN на другой коммутатор.\n- **IDS** анализирует копию и сообщает об угрозе.\n- **IPS** проверяет трафик на пути к получателю и может блокировать пакеты.",
    "id": "ns-34"
  },
  {
    "n": 32,
    "q": "What is the main difference between the implementation of IDS and IPS devices?",
    "o": [
      "An IDS can negatively impact the packet flow, whereas an IPS can not.",
      "An IDS needs to be deployed together with a firewall device, whereas an IPS can replace a firewall.",
      "An IDS would allow malicious traffic to pass before it is addressed, whereas an IPS stops it immediately.",
      "An IDS uses signature-based technology to detect malicious packets, whereas an IPS uses profile-based technology."
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nAn IPS is deployed in inline mode and will not allow malicious traffic to enter the internal network without first analyzing it. An advantage of this is that it can stop an attack immediately. An IDS is deployed in promiscuous mode. It copies the traffic patterns and analyzes them offline, thus it cannot stop the attack immediately and it relies on another device to take further actions once it detects an attack. Being deployed in inline mode, an IPS can negatively impact the traffic flow. Both IDS and IPS can use signature-based technology to detect malicious packets. An IPS cannot replace other security devices, such as firewalls, because they perform different tasks.",
    "pre": [],
    "t": "IDS & IPS",
    "u": "Detection",
    "ru": "**IDS** анализирует копию трафика. Пока система обнаруживает угрозу и отправляет оповещение, исходный пакет может дойти до получателя. **IPS** проверяет сам пакет на пути к получателю и может его остановить.",
    "id": "ns-32"
  },
  {
    "n": 91,
    "q": "What are two disadvantages of using an IDS? (Choose two.)",
    "o": [
      "The IDS does not stop malicious traffic.",
      "The IDS works offline using copies of network traffic.",
      "The IDS has no impact on traffic.",
      "The IDS analyzes actual forwarded packets.",
      "The IDS requires other devices to respond to attacks."
    ],
    "a": [
      0,
      4
    ],
    "im": [],
    "e": "Explanation:\nThe disadvantage of operating with mirrored traffic is that the IDS cannot stop malicious single-packet attacks from reaching the target before responding to the attack. Also, an IDS often requires assistance from other networking devices, such as routers and firewalls, to respond to an attack. An advantage of an IDS is that by working offline using mirrored traffic, it has no impact on traffic flow.",
    "pre": [],
    "t": "IDS & IPS",
    "u": "Detection",
    "ru": "**IDS** получает копию пакета, пока исходный пакет продолжает путь к получателю. Чтобы заблокировать дальнейший трафик, IDS должна передать команду другому устройству, например firewall.",
    "id": "ns-91"
  },
  {
    "n": 73,
    "q": "What are two drawbacks to using HIPS? (Choose two.)",
    "o": [
      "With HIPS, the success or failure of an attack cannot be readily determined.",
      "With HIPS, the network administrator must verify support for all the different operating systems used in the network.",
      "HIPS has difficulty constructing an accurate network picture or coordinating events that occur across the entire network.",
      "If the network traffic stream is encrypted, HIPS is unable to access unencrypted forms of the traffic.",
      "HIPS installations are vulnerable to fragmentation attacks or variable TTL attacks."
    ],
    "a": [
      1,
      2
    ],
    "im": [],
    "e": "Explanation:\nTwo disadvantages of deploying HIPS are (1) that it cannot create a complete view of the network or have knowledge of events that might be occurring beyond an individual host and (2) every host operating system within the organization must be supported. However, an advantage of using HIPS is that it can monitor and protect the operating system as well as critical system processes on each network host.",
    "pre": [],
    "t": "IDS & IPS",
    "u": "Detection",
    "ru": "**HIPS** устанавливают на отдельные устройства, поэтому администратор проверяет совместимость с каждой ОС. Один агент видит только события своего устройства, и по ним трудно восстановить происходящее во всей сети.",
    "id": "ns-73"
  },
  {
    "n": 36,
    "q": "What are three attributes of IPS signatures? (Choose three.)",
    "o": [
      "action",
      "length",
      "trigger",
      "type",
      "depth",
      "function"
    ],
    "a": [
      0,
      2,
      3
    ],
    "im": [],
    "e": "Explanation:\nIPS signatures have three distinctive attributes:\ntype\ntrigger (alarm)\naction",
    "pre": [],
    "t": "IDS & IPS",
    "u": "Detection",
    "ru": "**Type** определяет, как устроена сигнатура. **Trigger** задаёт условие её срабатывания, а **action** — действие системы при совпадении, например отправку оповещения.",
    "id": "ns-36"
  },
  {
    "n": 37,
    "q": "Match each IPS signature trigger category with the description.",
    "o": [
      "pattern-based detection",
      "anomaly-based detection",
      "policy-based detection",
      "honey pot-based detection"
    ],
    "a": [
      0,
      1,
      2,
      3
    ],
    "im": [
      "assets/37-0.jpg",
      "assets/37-1.jpg"
    ],
    "e": "",
    "pre": [],
    "p": [
      "simplest triggering mechanism which searches for a specific and pre-defined atomic or composite pattern",
      "involves first defining a profile of what is considered normal network or host activity",
      "requires an administrator to manually define behaviors that are suspicious based on historical analysis",
      "uses a decoy server to divert attacks away from production devices"
    ],
    "t": "IDS & IPS",
    "u": "Detection",
    "ru": "**Pattern-based detection** ищет известные признаки угрозы в трафике.\n- **Anomaly-based detection** выявляет отклонения от обычного поведения.\n- **Policy-based detection** проверяет соблюдение правил администратора.\n- **Honey pot-based detection** отслеживает обращения к специально созданной системе-приманке.",
    "id": "ns-37"
  },
  {
    "n": 152,
    "q": "Match the IPS alarm type to the description.",
    "o": [
      "true negative",
      "false positive",
      "true positive",
      "false negative"
    ],
    "a": [
      0,
      1,
      2,
      3
    ],
    "im": [
      "assets/152-0.jpg"
    ],
    "e": "",
    "pre": [],
    "p": [
      "normal user traffic is not generating an alarm",
      "normal user traffic is generating an alarm",
      "verified attack traffic is generating an alarm",
      "attack traffic is not generating an alarm"
    ],
    "t": "IDS & IPS",
    "u": "Detection",
    "ru": "**True positive** — система обнаружила атаку и подала сигнал.\n- **False positive** — система приняла обычный трафик за атаку.\n- **True negative** — система верно определила, что угрозы нет.\n- **False negative** — система пропустила атаку.",
    "id": "ns-152"
  },
  {
    "n": 72,
    "q": "What function is provided by Snort as part of the Security Onion?",
    "o": [
      "to generate network intrusion alerts by the use of rules and signatures",
      "to normalize logs from various NSM data logs so they can be represented, stored, and accessed through a common schema",
      "to display full-packet captures for analysis",
      "to view pcap transcripts generated by intrusion detection tools"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nSnort is a NIDS integrated into Security Onion. It is an important source of the alert data that is indexed in the Sguil analysis tool. Snort uses rules and signatures to generate alerts.",
    "pre": [],
    "t": "IDS & IPS",
    "u": "Snort",
    "ru": "В Security Onion **Snort** сравнивает сетевой трафик с правилами и создаёт оповещения при совпадении. Просмотр записанных пакетов и объединение журналов выполняют другие компоненты.",
    "id": "ns-72"
  },
  {
    "n": 146,
    "q": "Which portion of the Snort IPS rule header identifies the destination port?",
    "o": [
      "any",
      "$HTTP_PORTS",
      "$HOME_NET",
      "tcp"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "",
    "pre": [
      "alert tcp $HOME_NET any -> $EXTERNAL_NET $HTTP_PORTS"
    ],
    "t": "IDS & IPS",
    "u": "Snort",
    "ru": "В заголовке правила Snort после стрелки указаны сеть назначения **$EXTERNAL_NET** и порты назначения **$HTTP_PORTS**. Слово any перед стрелкой относится к порту отправителя, а tcp обозначает протокол.",
    "id": "ns-146"
  },
  {
    "n": 86,
    "q": "Which rule action will cause Snort IPS to block and log a packet?",
    "o": [
      "log",
      "drop",
      "alert",
      "Sdrop"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nSnort IPS mode can perform all the IDS actions plus the following:\n- Drop - Block and log the packet.\n- Reject - Block the packet, log it, and then send a TCP reset if the protocol is TCP or an ICMP port unreachable message if the protocol is UDP.\n- Sdrop - Block the packet but do not log it.",
    "pre": [],
    "t": "IDS & IPS",
    "u": "Snort",
    "ru": "В режиме inline действие **drop** блокирует пакет и записывает событие.\n- **Sdrop** блокирует пакет без записи.\n- **Alert** создаёт оповещение и пропускает пакет.\n- **Log** записывает пакет без блокировки.",
    "id": "ns-86"
  },
  {
    "n": 35,
    "q": "What are the three signature levels provided by Snort IPS on the 4000 Series ISR? (Choose three.)",
    "o": [
      "security",
      "drop",
      "reject",
      "connectivity",
      "inspect",
      "balanced"
    ],
    "a": [
      0,
      3,
      5
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "IDS & IPS",
    "u": "Snort",
    "ru": "Профиль Snort **connectivity** отдаёт приоритет доступности сервисов, **security** — выявлению угроз, а **balanced** сочетает обе цели. Drop и reject указывают, что делать с пакетом при срабатывании правила.",
    "id": "ns-35"
  },
  {
    "n": 111,
    "q": "What characteristic of the Snort term-based subscriptions is true for both the community and the subscriber rule sets?",
    "o": [
      "Both have a 30-day delayed access to updated signatures.",
      "Both use Cisco Talos to provide coverage in advance of exploits.",
      "Both are fully supported by Cisco and include Cisco customer support.",
      "Both offer threat protection against security threats."
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nThere are two types of term-based subscriptions:\n- Community Rule Set - Available for free, this subscription offers limited coverage against threats. The community rule set focuses on reactive response to security threats versus proactive research work. There is also a 30-day delayed access to updated signatures meaning that newest rule will be a minimum of 30 days old. In addition, there is no Cisco customer support available.\n- Subscriber Rule Set - Available for a fee, this service provides the best protection against threats. It includes coverage of advance exploits by using the research work of the Cisco Talos security experts. The Subscriber Rule Set also provides the fastest access to updated signatures in response to a security incident or the proactive discovery of a new threat. This subscription is fully supported by Cisco.",
    "pre": [],
    "t": "IDS & IPS",
    "u": "Snort",
    "ru": "Наборы правил Snort **Community** и **Subscriber** помогают обнаруживать угрозы. Они различаются составом правил, условиями доступа и сроками получения обновлений.",
    "id": "ns-111"
  },
  {
    "n": 112,
    "q": "A security analyst is configuring Snort IPS. The analyst has just downloaded and installed the Snort OVA file. What is the next step?",
    "o": [
      "Verify Snort IPS.",
      "Configure Virtual Port Group interfaces.",
      "Enable IPS globally or on desired interfaces.",
      "Activate the virtual services."
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nTo deploy Snort IPS on supported devices, perform the following steps:\n- Step 1. Download the Snort OVA file.\n- Step 2. Install the OVA file.\n- Step 3. Configure Virtual Port Group interfaces.\n- Step 4. Activate the virtual services.\n- Step 5. Configure Snort specifics.\n- Step 6. Enable IPS globally or on desired interfaces.\n- Step 7. Verify Snort IPS.",
    "pre": [],
    "t": "IDS & IPS",
    "u": "Snort",
    "ru": "После установки образа Snort администратор настраивает **Virtual Port Groups**. Через эти виртуальные интерфейсы маршрутизатор передаёт пакеты сервису Snort для проверки и получает их обратно.",
    "id": "ns-112"
  },
  {
    "n": 51,
    "q": "How does a Caesar cipher work on a message?",
    "o": [
      "Letters of the message are replaced by another letter that is a set number of places away in the alphabet.",
      "Letters of the message are rearranged randomly.",
      "Letters of the message are rearranged based on a predetermined pattern.",
      "Words of the message are substituted based on a predetermined pattern."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "Cryptography",
    "u": "Principles",
    "ru": "В **Caesar cipher** каждую букву заменяют буквой на одинаковое число позиций дальше по алфавиту. После последней буквы отсчёт продолжается с первой. Порядок букв в сообщении сохраняется.",
    "id": "ns-51"
  },
  {
    "n": 89,
    "q": "Upon completion of a network security course, a student decides to pursue a career in cryptanalysis. What job would the student be doing as a cryptanalyst?",
    "o": [
      "cracking code without access to the shared secret key",
      "creating hashing codes to authenticate data",
      "making and breaking secret codes",
      "creating transposition and substitution ciphers"
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nCryptanalysis is the practice and study of determining the meaning of encrypted information (cracking the code), without access to the shared secret key. This is also known as codebreaking.",
    "pre": [],
    "t": "Cryptography",
    "u": "Principles",
    "ru": "**Cryptanalysis** изучает стойкость шифров. Вопрос касается возможности прочитать сообщение без доступа к секретному ключу. При обычном расшифровании получатель уже располагает нужным ключом.",
    "id": "ns-89"
  },
  {
    "n": 52,
    "q": "What is the main factor that ensures the security of encryption of modern algorithms?",
    "o": [
      "complexity of the hashing algorithm",
      "the use of 3DES over AES",
      "secrecy of the keys",
      "secrecy of the algorithm"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nWith most modern algorithms, successful decryption requires knowledge of the appropriate cryptographic keys. This means that the security of encryption lies in the secrecy of the keys, not the algorithm.",
    "pre": [],
    "t": "Cryptography",
    "u": "Principles",
    "ru": "**Secrecy of the keys** означает, что доступ к секретным ключам имеют только уполномоченные участники. Описание алгоритма при этом может быть общедоступным.",
    "id": "ns-52"
  },
  {
    "n": 50,
    "q": "How do modern cryptographers defend against brute-force attacks?",
    "o": [
      "Use statistical analysis to eliminate the most common encryption keys.",
      "Use a keyspace large enough that it takes too much money and too much time to conduct a successful attack.",
      "Use an algorithm that requires the attacker to have both ciphertext and plaintext to conduct a successful attack.",
      "Use frequency analysis to ensure that the most popular letters used in the language are not used in the cipher message."
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nIn a brute-force attack, an attacker tries every possible key with the decryption algorithm knowing that eventually one of them will work. To defend against the brute-force attacks, modern cryptographers have as an objective to have a keyspace (a set of all possible keys) large enough so that it takes too much money and too much time to accomplish a brute-force attack. A security policy requiring passwords to be changed in a predefined interval further defend against the brute-force attacks. The idea is that passwords will have been changed before an attacker exhausts the keyspace.",
    "pre": [],
    "t": "Cryptography",
    "u": "Principles",
    "ru": "**Keyspace** — множество возможных ключей. Длинный случайный ключ даёт достаточно много возможных значений, чтобы полный перебор был практически невыполним.",
    "id": "ns-50"
  },
  {
    "n": 69,
    "q": "Which two statements describe the characteristics of symmetric algorithms? (Choose two.)",
    "o": [
      "They are commonly used with VPN traffic.",
      "They use a pair of a public key and a private key.",
      "They are commonly implemented in the SSL and SSH protocols.",
      "They provide confidentiality, integrity, and availability.",
      "They are referred to as a pre-shared key or secret key."
    ],
    "a": [
      0,
      4
    ],
    "im": [],
    "e": "Explanation:\nSymmetric encryption algorithms use the same key (also called shared secret) to encrypt and decrypt the data. In contrast, asymmetric encryption algorithms use a pair of keys, one for encryption and another for decryption.",
    "pre": [],
    "t": "Cryptography",
    "u": "Keys & ciphers",
    "ru": "**Symmetric algorithms** быстро шифруют VPN-трафик с помощью общего секретного ключа. В ключе ответа есть упрощение. **Pre-shared key** — секрет, которым стороны обменялись заранее. Ключ для шифрования трафика они могут согласовать уже при подключении.",
    "id": "ns-69"
  },
  {
    "n": 58,
    "q": "A network technician has been asked to design a virtual private network between two branch routers. Which type of cryptographic key should be used in this scenario?",
    "o": [
      "hash key",
      "symmetric key",
      "asymmetric key",
      "digital signature"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nA symmetric key requires that both routers have access to the secret key that is used to encrypt and decrypt exchanged data.",
    "pre": [],
    "t": "Cryptography",
    "u": "Keys & ciphers",
    "ru": "Отправитель и получатель используют один **symmetric key** для шифрования и расшифрования. При **asymmetric encryption** для этих операций нужны два связанных ключа — открытый и закрытый.",
    "id": "ns-58"
  },
  {
    "n": 57,
    "q": "A company implements a security policy that ensures that a file sent from the headquarters office to the branch office can only be opened with a predetermined code. This code is changed every day. Which two algorithms can be used to achieve this task? (Choose two.)",
    "o": [
      "HMAC",
      "MD5",
      "3DES",
      "SHA-1",
      "AES"
    ],
    "a": [
      2,
      4
    ],
    "im": [],
    "e": "Explanation:\nThe task to ensure that only authorized personnel can open a file is data confidentiality, which can be implemented with encryption. AES and 3DES are two encryption algorithms. HMAC can be used for ensuring origin authentication. MD5 and SHA-1 can be used to ensure data integrity.",
    "pre": [],
    "t": "Cryptography",
    "u": "Keys & ciphers",
    "ru": "**AES** и **3DES** шифруют данные симметричным ключом и позволяют получателю восстановить документ. MD5 и SHA-1 вычисляют хеш, а HMAC проверяет подлинность и целостность. Для новых систем из этих двух шифров выбирают AES.",
    "id": "ns-57"
  },
  {
    "n": 134,
    "q": "Which two statements describe the use of asymmetric algorithms? (Choose two.)",
    "o": [
      "Public and private keys may be used interchangeably.",
      "If a public key is used to encrypt the data, a public key must be used to decrypt the data.",
      "If a private key is used to encrypt the data, a public key must be used to decrypt the data.",
      "If a public key is used to encrypt the data, a private key must be used to decrypt the data.",
      "If a private key is used to encrypt the data, a private key must be used to decrypt the data."
    ],
    "a": [
      2,
      3
    ],
    "im": [],
    "e": "Explanation:\nAsymmetric algorithms use two keys: a public key and a private key. Both keys are capable of the encryption process, but the complementary matched key is required for decryption. If a public key encrypts the data, the matching private key decrypts the data. The opposite is also true. If a private key encrypts the data, the corresponding public key decrypts the data.",
    "pre": [],
    "t": "Cryptography",
    "u": "Keys & ciphers",
    "ru": "Ключ упрощает различие между шифрованием и цифровой подписью. Отправитель шифрует сообщение **открытым ключом получателя**, а получатель расшифровывает его своим закрытым ключом. Подпись отправитель создаёт **своим закрытым ключом**, а получатель проверяет открытым ключом отправителя.",
    "id": "ns-134"
  },
  {
    "n": 56,
    "q": "Which algorithm can ensure data integrity?",
    "o": [
      "RSA",
      "AES",
      "MD5",
      "PKI"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nData integrity guarantees that the message was not altered in transit. Integrity is ensured by implementing either of the Secure Hash Algorithms (SHA-2 or SHA-3). The MD5 message digest algorithm is still widely in use.",
    "pre": [],
    "t": "Cryptography",
    "u": "Integrity",
    "ru": "**MD5** вычисляет хеш файла. Если он отличается от доверенного исходного значения, файл изменился. Из предложенных вариантов это единственная хеш-функция, но для защиты от намеренной подмены MD5 устарел.",
    "id": "ns-56"
  },
  {
    "n": 135,
    "q": "Which statement is a feature of HMAC?",
    "o": [
      "HMAC uses a secret key that is only known to the sender and defeats man-in-the-middle attacks.",
      "HMAC uses protocols such as SSL or TLS to provide session layer confidentiality.",
      "HMAC uses a secret key as input to the hash function, adding authentication to integrity assurance.",
      "HMAC is based on the RSA hash function."
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nA keyed-hash message authentication code (HMAC or KHMAC) is a type of message authentication code (MAC). HMACs use an additional secret key as input to the hash function, adding authentication to data integrity assurance.",
    "pre": [],
    "t": "Cryptography",
    "u": "Integrity",
    "ru": "Отправитель вычисляет **HMAC** по сообщению и общему секретному ключу. Получатель повторяет вычисление со своим экземпляром ключа и сравнивает результаты. Обычный хеш может вычислить любой, у кого есть сообщение.",
    "id": "ns-135"
  },
  {
    "n": 100,
    "q": "Which three services are provided through digital signatures? (Choose three.)",
    "o": [
      "accounting",
      "authenticity",
      "compression",
      "nonrepudiation",
      "integrity",
      "encryption"
    ],
    "a": [
      1,
      3,
      4
    ],
    "im": [],
    "e": "Explanation:\nDigital signatures use a mathematical technique to provide three basic security services:Integrity; Authenticity; Nonrepudiation",
    "pre": [],
    "t": "Digital trust",
    "u": "Signatures",
    "ru": "Цифровая подпись позволяет проверить отправителя (**authenticity**) и обнаружить изменения сообщения (**integrity**). Она также служит доказательством авторства (**nonrepudiation**). Сам текст может оставаться открытым.",
    "id": "ns-100"
  },
  {
    "n": 132,
    "q": "What two assurances does digital signing provide about code that is downloaded from the Internet? (Choose two.)",
    "o": [
      "The code is authentic and is actually sourced by the publisher.",
      "The code contains no errors.",
      "The code has not been modified since it left the software publisher.",
      "The code contains no viruses.",
      "The code was encrypted with both a private and public key."
    ],
    "a": [
      0,
      2
    ],
    "im": [],
    "e": "Explanation:\nDigitally signing code provides several assurances about the code:\nThe code is authentic and is actually sourced by the publisher.\nThe code has not been modified since it left the software publisher.\nThe publisher undeniably published the code. This provides nonrepudiation of the act of publishing.",
    "pre": [],
    "t": "Digital trust",
    "u": "Signatures",
    "ru": "**Code signing** позволяет проверить, кто подписал программу и менялся ли файл после подписания. Даже действительная подпись не гарантирует, что исходная программа свободна от ошибок или вредоносного кода.",
    "id": "ns-132"
  },
  {
    "n": 26,
    "q": "What technology has a function of using trusted third-party protocols to issue credentials that are accepted as an authoritative identity?",
    "o": [
      "digital signatures",
      "hashing algorithms",
      "PKI certificates",
      "symmetric keys"
    ],
    "a": [
      2
    ],
    "im": [],
    "e": "Explanation:\nDigital certificates are used to prove the authenticity and integrity of PKI certificates, but a PKI Certificate Authority is a trusted third-party entity that issues PKI certificates. PKI certificates are public information and are used to provide authenticity, confidentiality, integrity, and nonrepudiation services that can scale to large requirements.",
    "pre": [],
    "t": "Digital trust",
    "u": "Certificates",
    "ru": "**PKI certificates** связывают открытый ключ с его владельцем. Подпись удостоверяющего центра позволяет другим участникам проверить эту связь.",
    "id": "ns-26"
  },
  {
    "n": 28,
    "q": "Which protocol is an IETF standard that defines the PKI digital certificate format?",
    "o": [
      "SSL/TLS",
      "X.500",
      "LDAP",
      "X.509"
    ],
    "a": [
      3
    ],
    "im": [],
    "e": "Explanation:\nTo address the interoperability of different PKI vendors, IETF published the Internet X.509 Public Key Infrastructure Certificate Policy and Certification Practices Framework (RFC 2527). The standard defines the format of a digital certificate.",
    "pre": [],
    "t": "Digital trust",
    "u": "Certificates",
    "ru": "**X.509** задаёт формат сертификата и его поля, включая владельца, издателя, открытый ключ и срок действия. SSL/TLS использует сертификаты при установке соединения, а LDAP позволяет обращаться к каталогу.",
    "id": "ns-28"
  },
  {
    "n": 27,
    "q": "What are two methods to maintain certificate revocation status? (Choose two.)",
    "o": [
      "subordinate CA",
      "OCSP",
      "DNS",
      "LDAP",
      "CRL"
    ],
    "a": [
      1,
      4
    ],
    "im": [],
    "e": "Explanation:\nA digital certificate might need to be revoked if its key is compromised or it is no longer needed. The certificate revocation list (CRL) and Online Certificate Status Protocol (OCSP), are two common methods to check a certificate revocation status.",
    "pre": [],
    "t": "Digital trust",
    "u": "Certificates",
    "ru": "**OCSP** запрашивает статус конкретного сертификата у сервера. **CRL** содержит список сертификатов, которые удостоверяющий центр отозвал до истечения срока действия.",
    "id": "ns-27"
  },
  {
    "n": 127,
    "q": "Match the security technology with the description.",
    "o": [
      "digital certificates",
      "digital signatures",
      "PKI"
    ],
    "a": [
      0,
      1,
      2
    ],
    "im": [
      "assets/127-0.jpg"
    ],
    "e": "",
    "pre": [],
    "p": [
      "used to assure the authenticity and integrity of software code",
      "used to authenticate and verify that a user who is sending a message is who they claim to be",
      "used to support large-scale distribution and identification of public encryption keys"
    ],
    "t": "Digital trust",
    "u": "Certificates",
    "ru": "В ключе роли сертификата и подписи упрощены. **Digital certificates** связывают открытый ключ с издателем. **Digital signatures** позволяют проверить, что код подписал владелец соответствующего ключа и что код с тех пор не менялся. **PKI** обеспечивает выпуск и проверку сертификатов.",
    "id": "ns-127"
  },
  {
    "n": 143,
    "q": "Which two technologies provide enterprise-managed VPN solutions? (Choose two.)",
    "o": [
      "Layer 3 MPLS VPN",
      "Frame Relay",
      "site-to-site VPN",
      "Layer 2 MPLS VPN",
      "remote access VPN"
    ],
    "a": [
      2,
      4
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "Tunnels",
    "ru": "Компания может сама управлять двумя типами VPN. **Site-to-site VPN** соединяет сети офисов через шлюзы, а **remote access VPN** подключает отдельного сотрудника к сети компании. Варианты MPLS VPN из списка обычно предоставляет оператор.",
    "id": "ns-143"
  },
  {
    "n": 107,
    "q": "Which statement describes an important characteristic of a site-to-site VPN?",
    "o": [
      "It must be statically set up.",
      "It is ideally suited for use by mobile workers.",
      "It requires using a VPN client on the host PC.",
      "After the initial connection is established, it can dynamically change connection information.",
      "It is commonly implemented over dialup and cable modem networks."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "Explanation:\nA site-to-site VPN is created between the network devices of two separate networks. The VPN is static and stays established. The internal hosts of the two networks have no knowledge of the VPN.",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "Tunnels",
    "ru": "В типичной **site-to-site VPN** администратор заранее настраивает шлюзы двух сетей. Сотрудникам не нужно запускать VPN-клиент на каждом устройстве. Слово must в ключе слишком категорично — существуют и динамические конфигурации site-to-site.",
    "id": "ns-107"
  },
  {
    "n": 71,
    "q": "The use of 3DES within the IPsec framework is an example of which of the five IPsec building blocks?",
    "o": [
      "authentication",
      "nonrepudiation",
      "integrity",
      "Diffie-Hellman",
      "confidentiality"
    ],
    "a": [
      4
    ],
    "im": [],
    "e": "Explanation:\nThe IPsec framework consists of five building blocks. Each building block performs a specific securty function via specific protocols. The function of providing confidentiality is provided by protocols such as DES, 3DES, and AES.",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "Tunnels",
    "ru": "В IPsec шифрование скрывает содержимое пакета от посторонних и обеспечивает **confidentiality**. Проверка **integrity** выявляет изменения данных, а **authentication** подтверждает их источник.",
    "id": "ns-71"
  },
  {
    "n": 15,
    "q": "What are two hashing algorithms used with IPsec AH to guarantee authenticity? (Choose two.)",
    "o": [
      "SHA",
      "RSA",
      "DH",
      "MD5",
      "AES"
    ],
    "a": [
      0,
      3
    ],
    "im": [],
    "e": "Explanation:\nThe IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. Two popular algorithms used to ensure that data is not intercepted and modified (data integrity and authenticity) are MD5 and SHA.",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "Tunnels",
    "ru": "**AH** проверяет целостность и подлинность пакетов. Для этого в вариантах подходят хеш-функции **SHA** и устаревшая **MD5**. AES шифрует данные, DH согласует общий секрет, RSA используют для операций с открытым и закрытым ключами.",
    "id": "ns-15"
  },
  {
    "n": 13,
    "q": "Which statement describes a characteristic of the IKE protocol?",
    "o": [
      "It uses UDP port 500 to exchange IKE information between the security gateways.",
      "IKE Phase 1 can be implemented in three different modes: main, aggressive, or quick.",
      "It allows for the transmission of keys directly across a network.",
      "The purpose of IKE Phase 2 is to negotiate a security association between two IKE peers."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "IKE",
    "ru": "**IKE** использует UDP 500 для начального обмена параметрами защищённого соединения. При NAT Traversal участники могут перейти на UDP 4500.",
    "id": "ns-13"
  },
  {
    "n": 81,
    "q": "Which method is used to identify interesting traffic needed to create an IKE phase 1 tunnel?",
    "o": [
      "transform sets",
      "a permit access list entry",
      "hashing algorithms",
      "a security association"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "IKE",
    "ru": "Правило **permit** в crypto ACL выбирает трафик для защиты через IPsec. Когда появляется подходящий пакет, шлюз начинает согласование туннеля. Правило deny исключает трафик из туннеля, но само по себе не блокирует пакет.",
    "id": "ns-81"
  },
  {
    "n": 14,
    "q": "Which action do IPsec peers take during the IKE Phase 2 exchange?",
    "o": [
      "exchange of DH keys",
      "negotiation of IPsec policy",
      "negotiation of IKE policy sets",
      "verification of peer identity"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nThe IKE protocol executes in two phases. During Phase 1 the two sides negotiate IKE policy sets, authenticate each other, and set up a secure channel. During the second phase IKE negotiates security associations between the peers.",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "IKE",
    "ru": "В **IKEv1 Phase 2** участники согласуют политику IPsec для защиты пользовательского трафика. В **Phase 1** они проверяют подлинность друг друга и создают защищённый канал для переговоров.",
    "id": "ns-14"
  },
  {
    "n": 53,
    "q": "What is the next step in the establishment of an IPsec VPN after IKE Phase 1 is complete?",
    "o": [
      "negotiation of the ISAKMP policy",
      "negotiation of the IPsec SA policy",
      "detection of interesting traffic",
      "authentication of peers"
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "Explanation:\nEstablishing an IPsec tunnel involves five steps:\ndetection of interesting traffic defined by an ACL\nIKE Phase 1 in which peers negotiate ISAKMP SA policy\nIKE Phase 2 in which peers negotiate IPsec SA policy\nCreation of the IPsec tunnel\nTermination of the IPsec tunnel",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "IKE",
    "ru": "После **IKE Phase 1** участники уже проверили друг друга и создали защищённый канал ISAKMP. По этому каналу они согласуют **IPsec SA** для передачи данных.",
    "id": "ns-53"
  },
  {
    "n": 54,
    "q": "Refer to the exhibit. What algorithm will be used for providing confidentiality?",
    "o": [
      "RSA",
      "Diffie-Hellman",
      "DES",
      "AES"
    ],
    "a": [
      3
    ],
    "im": [
      "assets/54-0.jpg"
    ],
    "e": "Explanation:\nThe IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. Two popular algorithms that are used to ensure that data is not intercepted and modified (data integrity) are MD5 and SHA. AES is an encryption protocol and provides data confidentiality. DH (Diffie-Hellman) is an algorithm that is used for key exchange. RSA is an algorithm used for authentication.",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "IKE",
    "ru": "В строке **encryption** указан AES. Параметр hash задаёт хеш-функцию, group — группу Diffie-Hellman, а authentication — способ проверки подлинности участника.",
    "id": "ns-54"
  },
  {
    "n": 133,
    "q": "Refer to the exhibit. What algorithm is being used to provide public key exchange?",
    "o": [
      "SHA",
      "RSA",
      "Diffie-Hellman",
      "AES"
    ],
    "a": [
      2
    ],
    "im": [
      "assets/133-0.jpg"
    ],
    "e": "Explanation:\nThe IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. DH (Diffie-Hellman) is an algorithm used for key exchange. DH is a public key exchange method and allows two IPsec peers to establish a shared secret key over an insecure channel.",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "IKE",
    "ru": "В политике IKE параметр **group** задаёт группу Diffie-Hellman. Она нужна участникам для согласования общего секрета. AES отвечает за шифрование, а SHA — за хеширование.",
    "id": "ns-133"
  },
  {
    "n": 115,
    "q": "Refer to the exhibit. A network administrator is configuring a VPN between routers R1 and R2. Which commands would correctly configure a pre-shared key for the two routers?",
    "o": [
      "R1(config)# username R2 password 5tayout!\nR2(config)# username R1 password 5tayout!",
      "R1(config)# crypto isakmp key 5tayout! address 64.100.0.2\nR2(config)# crypto isakmp key 5tayout! address 64.100.0.1",
      "R1(config)# crypto isakmp key 5tayout! hostname R1\nR2(config)# crypto isakmp key 5tayout! hostname R2",
      "R1(config-if)# ppp pap sent-username R1 password 5tayout!\nR2(config-if)# ppp pap sent-username R2 password 5tayout!"
    ],
    "a": [
      1
    ],
    "im": [
      "assets/115-0.jpg"
    ],
    "e": "",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "Configuration",
    "ru": "В **crypto isakmp key** оба маршрутизатора указывают один общий секрет и адрес своего партнёра. R1 указывает адрес R2 с окончанием .2, а R2 — адрес R1 с окончанием .1.",
    "id": "ns-115"
  },
  {
    "n": 142,
    "q": "Refer to the exhibit. Which pair of crypto isakmp key commands would correctly configure PSK on the two routers?",
    "o": [
      "R1(config)# crypto isakmp key cisco123 address 209.165.200.227\nR2(config)# crypto isakmp key cisco123 address 209.165.200.226",
      "R1(config)# crypto isakmp key cisco123 address 209.165.200.226\nR2(config)# crypto isakmp key cisco123 address 209.165.200.227",
      "R1(config)# crypto isakmp key cisco123 hostname R1\nR2(config)# crypto isakmp key cisco123 hostname R2",
      "R1(config)# crypto isakmp key cisco123 address 209.165.200.226\nR2(config)# crypto isakmp key secure address 209.165.200.227"
    ],
    "a": [
      0
    ],
    "im": [
      "assets/142-0.jpg"
    ],
    "e": "Explanation:\nThe correct syntax of the crypto isakmp key command is as follows:\ncrypto isakmp key keystring address peer-address\nor\ncrypto isakmp keykeystring hostname peer-hostnameSo, the correct answer would be the following:\nR1(config)# crypto isakmp key cisco123 address 209.165.200.227\nR2(config)# crypto isakmp key cisco123 address 209.165.200.226",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "Configuration",
    "ru": "На обоих маршрутизаторах **pre-shared key** должен совпадать. В команде указывают внешний адрес партнёра, поэтому R1 использует адрес R2 с окончанием .227, а R2 — адрес R1 с окончанием .226.",
    "id": "ns-142"
  },
  {
    "n": 55,
    "q": "After issuing a show run command, an analyst notices the following command:",
    "o": [
      "It establishes the set of encryption and hashing algorithms used to secure the data sent through an IPsec tunnel.",
      "It defines the default ISAKMP policy list used to establish the IKE Phase 1 tunnel.",
      "It establishes the criteria to force the IKE Phase 1 negotiations to begin.",
      "It indicates that IKE will be used to establish the IPsec tunnel for protecting the traffic."
    ],
    "a": [
      0
    ],
    "im": [],
    "e": "",
    "pre": [
      "crypto ipsec transform-set MYSET esp-aes 256 esp-md5-hmac",
      "What is the purpose of this command?"
    ],
    "t": "VPN & IPsec",
    "u": "Configuration",
    "ru": "**Transform-set MYSET** определяет, как ESP защищает данные в туннеле. В примере esp-aes 256 шифрует данные, а esp-md5-hmac проверяет их целостность и подлинность. MD5 устарел.",
    "id": "ns-55"
  },
  {
    "n": 82,
    "q": "When the CLI is used to configure an ISR for a site-to-site VPN connection, which two items must be specified to enable a crypto map policy? (Choose two.)",
    "o": [
      "the hash",
      "the peer",
      "encryption",
      "the ISAKMP policy",
      "a valid access list",
      "IP addresses on all active interfaces",
      "the IKE Phase 1 policy"
    ],
    "a": [
      1,
      4
    ],
    "im": [],
    "e": "Explanation:\nAfter the crypto map command in global configuration mode has been issued, the new crypto map will remain disabled until a peer and a valid access list have been configured.",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "Configuration",
    "ru": "В **crypto map** команда **set peer** указывает удалённый VPN-шлюз, а **match address** ссылается на ACL, которая выбирает трафик для туннеля. Параметры IKE Phase 1 задают отдельно.",
    "id": "ns-82"
  },
  {
    "n": 119,
    "q": "A network analyst is configuring a site-to-site IPsec VPN. The analyst has configured both the ISAKMP and IPsec policies. What is the next step?",
    "o": [
      "Configure the hash as SHA and the authentication as pre-shared.",
      "Apply the crypto map to the appropriate outbound interfaces.",
      "Issue the show crypto ipsec sa command to verify the tunnel.",
      "Verify that the security feature is enabled in the IOS."
    ],
    "a": [
      1
    ],
    "im": [],
    "e": "",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "Configuration",
    "ru": "Администратор привязывает **crypto map** к выходному интерфейсу, через который маршрутизатор отправляет пакеты удалённому VPN-шлюзу. После этого маршрутизатор сверяет исходящий трафик с правилами карты.",
    "id": "ns-119"
  },
  {
    "n": 96,
    "q": "Refer to the exhibit. Which conclusion can be made from the show crypto map command output that is shown on R1?",
    "o": [
      "The crypto map has not yet been applied to an interface.",
      "The current peer IP address should be 172.30.2.1.",
      "There is a mismatch between the transform sets.",
      "The tunnel configuration was established and can be tested with extended pings."
    ],
    "a": [
      0
    ],
    "im": [
      "assets/96-0.jpg"
    ],
    "e": "Explanation:\nAccording to the\nshow crypto map\ncommand output, all required SAs are in place, but no interface is currently using the crypto map. To complete the tunnel configuration, the crypto map has to be applied to the outbound interface of each router.",
    "pre": [],
    "t": "VPN & IPsec",
    "u": "Configuration",
    "ru": "В выводе **show crypto map** список интерфейсов пуст. Шлюз и transform-set уже указаны, но маршрутизатор начнёт применять карту к трафику только после её привязки к выходному интерфейсу.",
    "id": "ns-96"
  }
];