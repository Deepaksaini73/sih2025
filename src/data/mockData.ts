export const mockJobs = [
  {
    id: "1",
    title: "Product Manager",
    company: "Dribbble",
    companyLogo: "https://via.placeholder.com/48x48/ea4c89/ffffff?text=D",
    location: "Maryland, USA",
    type: "Full Time",
    workMode: "On Site",
    stipend: "₹25,000",
    description: "Dribbble is seeking the services of a professional Product Manager who has 5 Years working experience in this field. He/She will be working closely with...",
    postedDate: "5 Days Ago",
    skills: ["Product Management", "Strategy", "Analytics", "Leadership", "Communication"],
    requirements: [
      "5+ years of product management experience",
      "Strong analytical and problem-solving skills",
      "Experience with agile development methodologies",
      "Excellent communication and leadership skills"
    ],
    responsibilities: [
      "Define product strategy and roadmap",
      "Work with cross-functional teams",
      "Analyze market trends and user feedback",
      "Manage product lifecycle from conception to launch"
    ]
  },
  {
    id: "2",
    title: "Content Manager",
    company: "Dribbble",
    companyLogo: "https://via.placeholder.com/48x48/ea4c89/ffffff?text=D",
    location: "Maryland, USA",
    type: "Full Time",
    workMode: "On Site",
    stipend: "₹20,000",
    description: "Dribbble is seeking the services of a professional Content Manager who has 5 Years working experience in this field. He/She will be working closely with...",
    postedDate: "5 Days Ago",
    skills: ["Content Strategy", "Writing", "SEO", "Social Media", "Analytics"]
  },
  {
    id: "3",
    title: "UX Designer",
    company: "LinkedIn",
    companyLogo: "https://via.placeholder.com/48x48/0077b5/ffffff?text=Li",
    location: "Texas, USA",
    type: "Part Time",
    workMode: "Remote",
    stipend: "₹18,000",
    description: "We are seeking the services of a professional UX Designer who has 5 Years working experience in this field. He/She will be working closely with...",
    postedDate: "Today",
    skills: ["UI/UX Design", "Figma", "Prototyping", "User Research", "Design Systems"]
  },
  {
    id: "4",
    title: "Creative Director",
    company: "Figma",
    companyLogo: "https://via.placeholder.com/48x48/f24e1e/ffffff?text=F",
    location: "Maryland, USA",
    type: "Full Time",
    workMode: "Remote",
    stipend: "₹35,000",
    description: "Figma is seeking the services of a professional Creative Director who has 5 Years working experience in this field. He/She will be working closely with...",
    postedDate: "Few moments ago",
    skills: ["Creative Direction", "Design Leadership", "Brand Strategy", "Team Management"]
  },
  {
    id: "5",
    title: "Artificial Intelligence Expert",
    company: "Telegram",
    companyLogo: "https://via.placeholder.com/48x48/0088cc/ffffff?text=T",
    location: "Maryland, USA",
    type: "Full Time",
    workMode: "Remote",
    stipend: "₹40,000",
    description: "Telegram is seeking the services of a professional AI Expert who has 5 Years working experience in this field. He/She will be working closely with...",
    postedDate: "5 Days Ago",
    skills: ["Machine Learning", "Python", "TensorFlow", "NLP", "Data Science"]
  },
  {
    id: "6",
    title: "UX Engineer",
    company: "Instagram",
    companyLogo: "https://via.placeholder.com/48x48/e4405f/ffffff?text=Ig",
    location: "Texas, USA",
    type: "Part Time",
    workMode: "Remote",
    stipend: "₹22,000",
    description: "We are seeking the services of a professional UX Engineer who has 5 Years working experience in this field. He/She will be working closely with...",
    postedDate: "12 Days Ago",
    skills: ["Frontend Development", "React", "TypeScript", "UI/UX", "Design Systems"]
  }
];

export const mockStudents = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@college.edu",
    rollNo: "CS21001",
    department: "Computer Science",
    semester: "6th",
    gpa: "8.5",
    skills: ["React", "Node.js", "Python", "Machine Learning"],
    status: "Active",
    applications: 5,
    profileCompletion: 85
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@college.edu",
    rollNo: "CS21002",
    department: "Computer Science",
    semester: "6th",
    gpa: "9.2",
    skills: ["Java", "Spring Boot", "AWS", "Docker"],
    status: "Active",
    applications: 8,
    profileCompletion: 95
  }
];

export const mockApplications = [
  {
    id: "1",
    jobId: "1",
    jobTitle: "Product Manager",
    company: "Dribbble",
    appliedDate: "2024-01-15",
    status: "Interview" as const,
    interviewDate: "2024-01-25",
    feedback: "Strong technical background, proceed to technical round"
  },
  {
    id: "2",
    jobId: "3",
    jobTitle: "UX Designer",
    company: "LinkedIn",
    appliedDate: "2024-01-10",
    status: "Shortlisted" as const,
    feedback: "Portfolio looks promising"
  },
  {
    id: "3",
    jobId: "5",
    jobTitle: "AI Expert",
    company: "Telegram",
    appliedDate: "2024-01-05",
    status: "Applied" as const
  },
  {
    id: "4",
    jobId: "2",
    jobTitle: "Content Manager",
    company: "Dribbble",
    appliedDate: "2024-01-20",
    status: "Offer" as const,
    feedback: "Excellent communication skills, offer extended"
  },
  {
    id: "5",
    jobId: "4",
    jobTitle: "Creative Director",
    company: "Figma",
    appliedDate: "2024-01-08",
    status: "Rejected" as const,
    feedback: "Strong portfolio but looking for more experience"
  }
];

export const mockCompanies = [
  {
    id: "1",
    name: "TechCorp Inc.",
    email: "hr@techcorp.com",
    website: "https://techcorp.com",
    logo: "https://via.placeholder.com/100x100/4285f4/ffffff?text=TC",
    description: "Leading technology company focused on innovation and digital transformation.",
    recruiterName: "Sarah Johnson",
    recruiterRole: "HR Manager",
    jobsPosted: 5,
    activeJobs: 3,
    applicationsReceived: 45
  }
];

export const mockNotifications = [
  {
    id: "1",
    title: "New Job Application",
    message: "You have received a new application for Frontend Developer position",
    time: "2 minutes ago",
    type: "application" as const,
    read: false
  },
  {
    id: "2",
    title: "Interview Scheduled",
    message: "Interview scheduled for Product Manager position on Jan 25, 2024",
    time: "1 hour ago",
    type: "interview" as const,
    read: false
  },
  {
    id: "3",
    title: "Application Status Update",
    message: "Your application for UX Designer position has been shortlisted",
    time: "3 hours ago",
    type: "status" as const,
    read: true
  }
];

export const mockCertificates = [
  {
    id: "1",
    title: "Full Stack Development Certification",
    issuer: "TechCorp Academy",
    issueDate: "2024-01-15",
    skills: ["React", "Node.js", "MongoDB", "Express.js"],
    credentialId: "FSC-2024-001"
  },
  {
    id: "2",
    title: "Machine Learning Fundamentals",
    issuer: "AI Institute",
    issueDate: "2023-12-20",
    skills: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    credentialId: "ML-2023-456"
  }
];

export const dummyCredentials = {
  student: { email: "student@test.com", password: "123456" },
  company: { email: "company@test.com", password: "123456" },
  admin: { email: "admin@test.com", password: "123456" }
};