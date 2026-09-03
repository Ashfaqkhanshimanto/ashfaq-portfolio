const projects = {
  "corporate-network": {
    title: "Corporate Private Network Lab",
    description: "Built a small company network using Windows Server, Active Directory, DNS, DHCP, and Windows client machines.",
    overview: "This project simulates a small company internal network. I configured Windows Server services, created domain users, connected client machines to the domain, and tested network access.",
    learning: [
      "Installed and configured Windows Server roles.",
      "Created and managed Active Directory users.",
      "Configured DNS and DHCP for an internal company network.",
      "Joined Windows client machines to a domain.",
      "Tested domain login and shared folder access."
    ],
    technologies: [
      "Windows Server",
      "Active Directory Domain Services",
      "DNS",
      "DHCP",
      "Windows Client",
      "VirtualBox"
    ],
    configured: [
      "Domain controller",
      "Internal DNS service",
      "DHCP address pool",
      "Domain users",
      "Client domain join",
      "Shared company folder"
    ],
    images: [
      {
        src: "project-images/corporate-network/01-server-manager-roles.png",
        caption: "Windows Server roles configured for the private network lab."
      },
      {
        src: "project-images/corporate-network/02-active-directory-users.png",
        caption: "Active Directory users created for centralized domain login."
      },
      {
        src: "project-images/corporate-network/03-dhcp-leases.png",
        caption: "DHCP leases showing automatic IP address assignment."
      },
      {
        src: "project-images/corporate-network/04-client-ipconfig-domain.png",
        caption: "Client network configuration showing domain connectivity."
      },
      {
        src: "project-images/corporate-network/05-domain-user-login-proof.png",
        caption: "Domain user login tested successfully on a Windows client."
      },
      {
        src: "project-images/corporate-network/06-shared-folder-access.png",
        caption: "Shared company folder access tested from a domain client."
      }
    ]
  },

  "git-server": {
    title: "Self-Hosted Git Server with cgit",
    description: "Configured a private Git server on Ubuntu with SSH access and a cgit web interface.",
    overview: "I created a self-hosted Git server where repositories could be accessed through SSH and viewed through a browser using cgit. This project helped me understand how Git hosting works behind services like GitHub.",
    learning: [
      "Installed and configured Git on Ubuntu Server.",
      "Created a dedicated Git user for repository access.",
      "Configured SSH-based Git access.",
      "Used git-shell to restrict user access.",
      "Installed and configured cgit as a web interface.",
      "Tested repository cloning and pushing from a client machine."
    ],
    technologies: [
      "Ubuntu Server",
      "Git",
      "SSH",
      "cgit",
      "Apache",
      "UFW Firewall"
    ],
    configured: [
      "Git server user",
      "SSH access",
      "Repository directory",
      "git-shell restriction",
      "cgit web interface",
      "Firewall rules"
    ],
    images: []
  },

  "irc-chat": {
    title: "IRC Chat Server",
    description: "Set up an IRC-style chat server using Openfire with CLI and GUI clients for real-time communication testing.",
    overview: "This project focused on creating a private internal chat system. I installed Openfire, created users, connected clients, and tested communication between different machines.",
    learning: [
      "Installed and configured Openfire server.",
      "Created chat users and tested login.",
      "Connected command-line and graphical chat clients.",
      "Tested real-time internal communication.",
      "Practiced troubleshooting server and client connection issues."
    ],
    technologies: [
      "Openfire",
      "Irssi",
      "HexChat",
      "Ubuntu Server",
      "Networking"
    ],
    configured: [
      "Openfire server",
      "User accounts",
      "Chat room",
      "Client connections",
      "Internal communication test"
    ],
    images: []
  },

  "moodle-ldap": {
    title: "Moodle Server with LDAP Authentication",
    description: "Installed Moodle on Ubuntu Server and connected it with Windows Server Active Directory using LDAP authentication.",
    overview: "This project created a learning platform where users from Active Directory could authenticate into Moodle through LDAP. It combined Linux server administration, web services, databases, and Windows Server identity management.",
    learning: [
      "Installed Moodle on Ubuntu Server.",
      "Configured Apache, MariaDB, and PHP requirements.",
      "Created a Moodle database and database user.",
      "Connected Moodle to Active Directory using LDAP.",
      "Tested login using domain users.",
      "Practiced troubleshooting authentication problems."
    ],
    technologies: [
      "Moodle",
      "Ubuntu Server",
      "Apache",
      "MariaDB",
      "PHP",
      "LDAP",
      "Windows Server",
      "Active Directory"
    ],
    configured: [
      "LAMP server",
      "Moodle application files",
      "Database and database user",
      "File permissions",
      "LDAP authentication settings",
      "Domain user login testing"
    ],
    images: []
  },

  "cisco-security": {
    title: "Cisco Network Security Lab",
    description: "Configured firewall, NAT, ACL, AAA, SSH, NTP, and site-to-site VPN features in Cisco Packet Tracer.",
    overview: "This project focused on network security using Cisco Packet Tracer. I configured security features for a simulated company network and tested connectivity between protected network areas.",
    learning: [
      "Configured Cisco ASA firewall security rules.",
      "Used ACLs to control traffic.",
      "Configured NAT for network address translation.",
      "Set up secure SSH management.",
      "Configured AAA authentication.",
      "Created a site-to-site IPsec VPN.",
      "Tested secure connectivity between networks."
    ],
    technologies: [
      "Cisco Packet Tracer",
      "Cisco ASA",
      "ACL",
      "NAT",
      "AAA",
      "SSH",
      "NTP",
      "IPsec VPN"
    ],
    configured: [
      "Firewall zones",
      "Access control lists",
      "Network address translation",
      "Secure remote management",
      "Authentication settings",
      "Site-to-site VPN tunnel"
    ],
    images: []
  },

  "collaborative-editor": {
    title: "Yjs Collaborative Editor",
    description: "Developed a real-time collaborative text editor using Yjs, Hocuspocus, Node.js, authentication, and persistence.",
    overview: "This project created a browser-based collaborative editor where multiple users can edit text in real time. It helped me understand WebSocket communication and real-time application behavior.",
    learning: [
      "Built a simple real-time collaborative editor.",
      "Used Yjs for shared document editing.",
      "Configured Hocuspocus server.",
      "Used Node.js for backend logic.",
      "Tested multi-user editing from different browser sessions.",
      "Deployed the project using Render."
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Yjs",
      "Hocuspocus",
      "Render"
    ],
    configured: [
      "Frontend editor page",
      "WebSocket collaboration server",
      "Shared document synchronization",
      "Basic persistence",
      "Deployment settings"
    ],
    images: []
  },

  "esports-fixture": {
    title: "Esports Fixture Generator",
    description: "Created a fixture generator concept for esports tournaments, helping organize teams, matches, and gaming competitions.",
    overview: "This project is a simple web application concept for generating esports tournament fixtures. It helped me practice JavaScript logic, form handling, and project presentation.",
    learning: [
      "Practiced HTML, CSS, and JavaScript structure.",
      "Created a simple tournament fixture idea.",
      "Worked with user input and generated output.",
      "Improved understanding of frontend project organization.",
      "Connected gaming interest with practical web development."
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "GitHub",
      "Web Browser"
    ],
    configured: [
      "Project page layout",
      "Fixture generation concept",
      "Team input structure",
      "Basic frontend logic",
      "Portfolio project documentation"
    ],
    images: []
  }
};