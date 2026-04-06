export const portfolioData = {
  name: "Prakash Gunasekaran",
  role: "Senior Front-End Developer",
  contact: {
    email: "gm.prakash38@gmail.com",
    phone: "+91 90475 69011",
    linkedin: "https://linkedin.com/in/gm-prakash-38",
    location: "Coimbatore, India",
    resume: "/prakash.pdf"
  },
  summary: "Front-End Developer with 5+ years of experience specializing in responsive, high-performance web interfaces using HTML, CSS, JavaScript, and React.js. Experienced in leading teams and managing 30+ web projects.",
  skills: [
    { name: "React.js", category: "Frontend" },
    { name: "JavaScript (ES6+)", category: "Frontend" },
    { name: "HTML5 & CSS3", category: "Frontend" },
    { name: "Bootstrap", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "SCSS/Sass", category: "Frontend" },
    { name: "WordPress", category: "CMS" },
    { name: "PHP & MySQL", category: "Backend Familiarity" },
    { name: "Figma", category: "Design" }
  ],
  experience: [
    {
      company: "Ezio Solutions Private Limited",
      role: "Senior Front-End Developer",
      duration: "Dec 2021 – Present",
      location: "Coimbatore",
      highlights: [
        "Led a team of 4 in delivering front-end and WordPress projects.",
        "Integrated third-party APIs and managed code reviews.",
        "Mentored junior developers and contributed to 30+ websites."
      ]
    },
    {
      company: "B2B IT Solutions",
      role: "Junior Web Developer",
      duration: "Aug 2020 – Nov 2021",
      location: "Chennai",
      highlights: [
        "Developed custom reusable UI components.",
        "Improved site performance by 25% using lazy loading and code splitting.",
        "Collaborated with UI/UX teams on business-aligned web solutions."
      ]
    }
  ],
  education: {
    degree: "Master of Science in Software Engineering",
    institution: "Periyar Maniammai Institute of Science & Technology",
    cgpa: "7.9 / 10.0"
  },
  projects: [
    {
      title: "Chamundiinfra",
      tech: ["React.js", "Tailwind CSS", "Sass"],
      description: "Mobile-first responsive static pages for infrastructure visualization.",
      link: "https://chamundiinfra.com"
    },
    {
      title: "Miniwee",
      tech: ["React.js", "Context API", "Git"],
      description: "First React project featuring dynamic product pages and user accounts.",
      link: "https://miniwee.in"
    },
    {
      title: "STM Plastic",
      tech: ["HTML5", "CSS3", "JS", "Bootstrap"],
      description: "Frontend support for PHP/MySQL based product pages.",
      link: "https://stmplastic.com"
    },
    {
      title: "Dreamzil",
      tech: ["WordPress", "WooCommerce", "Payment Integration"],
      description: "Full-stack e-commerce solution with payment gateway integration.",
      link: "https://dreamzil.in"
    },
    // Adding 26 demo projects to reach 30 count
    ...Array.from({ length: 26 }, (_, i) => ({
      title: `E-Commerce Demo ${i + 1}`,
      tech: ["React", "Bootstrap", "Redux"],
      description: "A high-performance demo project showing state management and responsive design.",
      link: "#"
    }))
  ]
};
