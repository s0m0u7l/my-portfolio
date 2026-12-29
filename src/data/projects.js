import nsimaLoginImage from "../assets/smartnsima login.jpeg";
import nsimaPotImage from "../assets/the smartsima pot.jpeg";

export const projects = [
  {
    id: "smart-nsima",
    title: "Smart Nsima Cooking Pot",
    category: "Embedded systems · IoT",
    summary:
      "An automated cooking system bringing embedded technology and mobile control to a familiar Malawi staple.",
    overview:
      "The Smart Nsima Cooking Pot combines an ESP32 microcontroller, sensors, motor control, and a mobile application to explore a smarter, more automated cooking process.",
    challenge:
      "Explore a practical way to improve the traditional process of cooking nsima through accessible automation.",
    approach:
      "Combined embedded programming, sensors, motor control, and mobile app development in one connected cooking system.",
    role: "Computer engineering final-year project",
    technologies: [
      "ESP32",
      "Embedded programming",
      "Sensors",
      "Motor control",
      "IoT",
      "Mobile application",
    ],
    highlights: [
      "Connected embedded hardware with a mobile application.",
      "Applied sensors and motor control to a real-world cooking use case.",
      "Combined software development with electronics and automation.",
    ],
    images: [
      {
        src: nsimaPotImage,
        alt: "Smart Nsima cooking pot prototype and electronics",
        caption: "The Smart Nsima Cooking Pot prototype",
      },
      {
        src: nsimaLoginImage,
        alt: "Smart Nsima mobile application sign-in screen",
        caption: "Mobile application interface",
      },
    ],
    links: {
      github: "",
      live: "",
    },
  },
  {
    id: "unilia-farm",
    title: "Unilia Farm E-commerce",
    category: "Web application",
    summary:
      "A marketplace designed to help farmers and consumers browse and order fresh farm products online.",
    overview:
      "A responsive e-commerce concept that connects farmers directly with consumers, making farm products easier to discover and order.",
    challenge:
      "Make it easier for consumers to find farm products and for farmers to reach them online.",
    approach:
      "Built a web storefront for browsing products and placing orders, with a focus on a clear, accessible shopping experience.",
    role: "Web application project",
    technologies: ["PHP", "HTML", "CSS"],
    highlights: [
      "Responsive online storefront for farm products.",
      "Product browsing and ordering experience.",
      "Designed to connect farmers and consumers directly.",
    ],
    images: [],
    links: { github: "", live: "" },
  },
  {
    id: "tax-tracking",
    title: "Tax Tracking System",
    category: "Web application",
    summary:
      "A web application for organizing and keeping track of tax-related information.",
    overview:
      "A tax tracking application focused on presenting tax information and tracking tasks in a more organized way.",
    challenge:
      "Make tax-related information and tracking tasks easier to manage.",
    approach:
      "Developed a web application using React and Supabase.",
    role: "Web application project",
    technologies: ["React", "Supabase"],
    highlights: [
      "Built with a modern React interface.",
      "Uses Supabase as part of its application stack.",
      "Focused on organizing tax tracking information.",
    ],
    images: [],
    links: { github: "", live: "" },
  },
  {
    id: "e-commerce",
    title: "E-commerce Web App",
    category: "Web application",
    summary:
      "A full-stack shopping experience with a modern interface and customizable product inventory.",
    overview:
      "An e-commerce web application for browsing products and managing a flexible product inventory.",
    challenge:
      "Create a shopping experience that is simple to use while keeping product inventory manageable.",
    approach:
      "Built a web application using PHP, JavaScript, CSS, and Bootstrap.",
    role: "Web application project",
    technologies: ["PHP", "CSS", "JavaScript", "Bootstrap"],
    highlights: [
      "Full-stack web application.",
      "Customizable product inventory.",
      "Responsive interface using Bootstrap.",
    ],
    images: [],
    links: { github: "", live: "" },
  },
  {
    id: "real-time-chat",
    title: "Real-Time Chat App",
    category: "Web application",
    summary:
      "A chat platform concept for real-time messaging, user presence, and group conversations.",
    overview:
      "A real-time messaging application designed around direct communication, presence, and group conversations.",
    challenge:
      "Support responsive conversations and shared group chats in real time.",
    approach:
      "Designed around a React interface with a Socket.IO and Express backend.",
    role: "Web application project",
    technologies: ["Socket.IO", "Express", "React"],
    highlights: [
      "Real-time messaging experience.",
      "User presence and group conversation support.",
      "React frontend with a Socket.IO and Express stack.",
    ],
    images: [],
    links: { github: "", live: "" },
  },
];

export const getProjectById = (projectId) =>
  projects.find((project) => project.id === projectId);
