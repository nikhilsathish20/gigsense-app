const freelancers = [
  {
    id: 1,
    name: "John Doe",
    title: "Professional Graphic Designer",
    description: "Experienced graphic designer with 8+ years in branding and logo design. I help businesses create memorable visual identities that stand out in the market.",
    profileImage: "https://picsum.photos/150x150?random=101",
    rating: 4.8,
    reviewCount: 127,
    completedProjects: 312,
    skills: ["Logo Design", "Branding", "Adobe Illustrator", "Photoshop", "Print Design"],
    languages: ["English", "Spanish"],
    responseTime: "1 hour",
    location: "New York, USA",
    memberSince: "2019",
    hourlyRate: "$25",
    availability: "Available",
    portfolio: [
      {
        id: 1,
        title: "Tech Startup Logo",
        image: "https://via.placeholder.com/250x200/4f46e5/ffffff?text=Portfolio+1",
        category: "Logo Design"
      },
      {
        id: 2,
        title: "Restaurant Branding",
        image: "https://via.placeholder.com/250x200/059669/ffffff?text=Portfolio+2",
        category: "Branding"
      }
    ],
    recentReviews: [
      {
        id: 1,
        rating: 5,
        comment: "Excellent work! John delivered exactly what I needed and was very responsive throughout the project.",
        reviewer: "Business Owner",
        date: "2024-01-15"
      }
    ]
  },
  {
    id: 2,
    name: "Sarah Johnson",
    title: "Full-Stack Developer",
    description: "Senior full-stack developer specializing in React, Node.js, and cloud technologies. I build scalable web applications that drive business growth.",
    profileImage: "https://picsum.photos/150x150?random=102",
    rating: 4.9,
    reviewCount: 89,
    completedProjects: 156,
    skills: ["React", "Node.js", "MongoDB", "AWS", "JavaScript", "TypeScript"],
    languages: ["English", "French"],
    responseTime: "30 minutes",
    location: "London, UK",
    memberSince: "2020",
    hourlyRate: "$45",
    availability: "Available",
    portfolio: [
      {
        id: 1,
        title: "E-commerce Platform",
        image: "https://via.placeholder.com/250x200/059669/ffffff?text=E-commerce",
        category: "Web Development"
      },
      {
        id: 2,
        title: "SaaS Dashboard",
        image: "https://via.placeholder.com/250x200/7c3aed/ffffff?text=Dashboard",
        category: "Full-Stack Development"
      }
    ],
    recentReviews: [
      {
        id: 1,
        rating: 5,
        comment: "Sarah is an exceptional developer. The web app she built exceeded our expectations and was delivered on time.",
        reviewer: "Tech Entrepreneur",
        date: "2024-01-10"
      }
    ]
  },
  {
    id: 3,
    name: "Mike Chen",
    title: "SEO Content Writer",
    description: "Professional content writer and SEO specialist with expertise in creating engaging, search-optimized content that converts readers into customers.",
    profileImage: "https://picsum.photos/150x150?random=103",
    rating: 4.7,
    reviewCount: 156,
    completedProjects: 428,
    skills: ["Content Writing", "SEO", "Blog Writing", "Copywriting", "Research"],
    languages: ["English", "Mandarin"],
    responseTime: "2 hours",
    location: "San Francisco, USA",
    memberSince: "2018",
    hourlyRate: "$20",
    availability: "Available",
    portfolio: [
      {
        id: 1,
        title: "Tech Blog Series",
        image: "https://via.placeholder.com/250x200/dc2626/ffffff?text=Blog+Writing",
        category: "Content Writing"
      },
      {
        id: 2,
        title: "SEO Landing Pages",
        image: "https://via.placeholder.com/250x200/ea580c/ffffff?text=SEO+Content",
        category: "SEO Writing"
      }
    ],
    recentReviews: [
      {
        id: 1,
        rating: 5,
        comment: "Mike's writing is exceptional. Our blog traffic increased by 200% after his content strategy implementation.",
        reviewer: "Marketing Manager",
        date: "2024-01-08"
      }
    ]
  },
  {
    id: 4,
    name: "Emma Wilson",
    title: "UI/UX Designer",
    description: "Creative UI/UX designer focused on creating intuitive and beautiful digital experiences. I specialize in mobile app design and user research.",
    profileImage: "https://picsum.photos/150x150?random=104",
    rating: 4.6,
    reviewCount: 73,
    completedProjects: 124,
    skills: ["UI Design", "UX Research", "Figma", "Adobe XD", "Prototyping"],
    languages: ["English", "German"],
    responseTime: "1 hour",
    location: "Berlin, Germany",
    memberSince: "2021",
    hourlyRate: "$35",
    availability: "Available",
    portfolio: [
      {
        id: 1,
        title: "Mobile Banking App",
        image: "https://via.placeholder.com/250x200/7c3aed/ffffff?text=Mobile+App",
        category: "Mobile UI/UX"
      },
      {
        id: 2,
        title: "SaaS Web Platform",
        image: "https://via.placeholder.com/250x200/0891b2/ffffff?text=Web+UI",
        category: "Web Design"
      }
    ],
    recentReviews: [
      {
        id: 1,
        rating: 5,
        comment: "Emma's design skills are outstanding. She created a beautiful and user-friendly interface for our app.",
        reviewer: "Product Manager",
        date: "2024-01-12"
      }
    ]
  },
  {
    id: 5,
    name: "David Rodriguez",
    title: "Digital Marketing Expert",
    description: "Results-driven digital marketing specialist with proven track record in PPC, social media marketing, and conversion optimization across various industries.",
    profileImage: "https://picsum.photos/150x150?random=105",
    rating: 4.5,
    reviewCount: 94,
    completedProjects: 201,
    skills: ["Google Ads", "Facebook Ads", "SEO", "Analytics", "Social Media Marketing"],
    languages: ["English", "Spanish", "Portuguese"],
    responseTime: "3 hours",
    location: "Barcelona, Spain",
    memberSince: "2019",
    hourlyRate: "$30",
    availability: "Available",
    portfolio: [
      {
        id: 1,
        title: "E-commerce PPC Campaign",
        image: "https://via.placeholder.com/250x200/ea580c/ffffff?text=PPC+Campaign",
        category: "Digital Marketing"
      },
      {
        id: 2,
        title: "Social Media Strategy",
        image: "https://via.placeholder.com/250x200/be185d/ffffff?text=Social+Media",
        category: "Social Media Marketing"
      }
    ],
    recentReviews: [
      {
        id: 1,
        rating: 4,
        comment: "David helped us increase our ROI by 150%. Great communication and excellent results.",
        reviewer: "E-commerce Owner",
        date: "2024-01-06"
      }
    ]
  },
  {
    id: 6,
    name: "Lisa Park",
    title: "Video Editor & Animator",
    description: "Creative video editor and motion graphics specialist with expertise in creating engaging video content for brands, social media, and educational purposes.",
    profileImage: "https://picsum.photos/150x150?random=106",
    rating: 4.8,
    reviewCount: 112,
    completedProjects: 267,
    skills: ["Video Editing", "Motion Graphics", "After Effects", "Premiere Pro", "Animation"],
    languages: ["English", "Korean"],
    responseTime: "2 hours",
    location: "Seoul, South Korea",
    memberSince: "2020",
    hourlyRate: "$28",
    availability: "Available",
    portfolio: [
      {
        id: 1,
        title: "Brand Promotional Video",
        image: "https://via.placeholder.com/250x200/0891b2/ffffff?text=Promo+Video",
        category: "Video Editing"
      },
      {
        id: 2,
        title: "Animated Explainer",
        image: "https://via.placeholder.com/250x200/7c3aed/ffffff?text=Animation",
        category: "Motion Graphics"
      }
    ],
    recentReviews: [
      {
        id: 1,
        rating: 5,
        comment: "Lisa created an amazing promotional video that perfectly captured our brand essence. Highly recommended!",
        reviewer: "Brand Manager",
        date: "2024-01-14"
      }
    ]
  },
  {
    id: 7,
    name: "Alex Kumar",
    title: "Data Scientist",
    description: "Experienced data scientist specializing in machine learning, statistical analysis, and data visualization. I help businesses make data-driven decisions.",
    profileImage: "https://picsum.photos/150x150?random=107",
    rating: 4.7,
    reviewCount: 68,
    completedProjects: 98,
    skills: ["Python", "R", "Machine Learning", "Tableau", "SQL", "Statistics"],
    languages: ["English", "Hindi"],
    responseTime: "4 hours",
    location: "Mumbai, India",
    memberSince: "2021",
    hourlyRate: "$22",
    availability: "Available",
    portfolio: [
      {
        id: 1,
        title: "Sales Prediction Model",
        image: "https://via.placeholder.com/250x200/be185d/ffffff?text=ML+Model",
        category: "Machine Learning"
      },
      {
        id: 2,
        title: "Business Dashboard",
        image: "https://via.placeholder.com/250x200/059669/ffffff?text=Dashboard",
        category: "Data Visualization"
      }
    ],
    recentReviews: [
      {
        id: 1,
        rating: 5,
        comment: "Alex delivered excellent insights from our data. His analysis helped us optimize our operations significantly.",
        reviewer: "Operations Director",
        date: "2024-01-11"
      }
    ]
  },
  {
    id: 8,
    name: "Rachel Green",
    title: "E-commerce Specialist",
    description: "E-commerce expert with deep knowledge of online retail platforms, conversion optimization, and digital store management. I help businesses succeed online.",
    profileImage: "https://picsum.photos/150x150?random=108",
    rating: 4.6,
    reviewCount: 85,
    completedProjects: 142,
    skills: ["Shopify", "WooCommerce", "E-commerce Strategy", "Conversion Optimization", "Payment Integration"],
    languages: ["English"],
    responseTime: "2 hours",
    location: "Toronto, Canada",
    memberSince: "2020",
    hourlyRate: "$32",
    availability: "Available",
    portfolio: [
      {
        id: 1,
        title: "Fashion E-commerce Store",
        image: "https://picsum.photos/250x200?random=101",
        category: "E-commerce"
      },
      {
        id: 2,
        title: "Electronics Online Shop",
        image: "https://picsum.photos/250x200?random=102",
        category: "Shopify Development"
      }
    ],
    recentReviews: [
      {
        id: 1,
        rating: 5,
        comment: "Rachel built us an amazing online store that converted 30% better than our previous site. Excellent work!",
        reviewer: "Retail Business Owner",
        date: "2024-01-09"
      }
    ]
  },
  {
    id: 9,
    name: "Tom Anderson",
    title: "WordPress Developer",
    description: "WordPress expert with 6+ years of experience in custom theme development and plugin integration. I create fast, SEO-optimized websites.",
    profileImage: "https://picsum.photos/150x150?random=109",
    rating: 4.5,
    reviewCount: 142,
    completedProjects: 267,
    skills: ["WordPress", "PHP", "MySQL", "CSS", "JavaScript"],
    languages: ["English"],
    responseTime: "2 hours",
    location: "Austin, USA",
    memberSince: "2020",
    hourlyRate: "$30",
    availability: "Available"
  },
  {
    id: 10,
    name: "Nina Patel",
    title: "Social Media Designer",
    description: "Creative social media designer specializing in Instagram and Facebook graphics. I help brands create engaging visual content that drives engagement.",
    profileImage: "https://picsum.photos/150x150?random=110",
    rating: 4.7,
    reviewCount: 203,
    completedProjects: 445,
    skills: ["Social Media Design", "Canva", "Adobe Creative Suite", "Brand Strategy"],
    languages: ["English", "Hindi"],
    responseTime: "1 hour",
    location: "Mumbai, India",
    memberSince: "2019",
    hourlyRate: "$20",
    availability: "Available"
  },
  {
    id: 11,
    name: "Maria Gonzalez",
    title: "Professional Translator",
    description: "Native Spanish speaker with expertise in English-Spanish translation. Specialized in legal, medical, and business documents.",
    profileImage: "https://picsum.photos/150x150?random=111",
    rating: 4.9,
    reviewCount: 178,
    completedProjects: 389,
    skills: ["Translation", "Localization", "Proofreading", "Cultural Adaptation"],
    languages: ["Spanish", "English", "Portuguese"],
    responseTime: "30 minutes",
    location: "Barcelona, Spain",
    memberSince: "2018",
    hourlyRate: "$22",
    availability: "Available"
  },
  {
    id: 12,
    name: "James Smith",
    title: "3D Artist & Visualizer",
    description: "Professional 3D artist specializing in product visualization and architectural rendering. Creating stunning visuals that sell.",
    profileImage: "https://picsum.photos/150x150?random=112",
    rating: 4.6,
    reviewCount: 67,
    completedProjects: 134,
    skills: ["3D Modeling", "Blender", "Maya", "Rendering", "Texturing"],
    languages: ["English"],
    responseTime: "3 hours",
    location: "London, UK",
    memberSince: "2021",
    hourlyRate: "$35",
    availability: "Available"
  },
  {
    id: 13,
    name: "Robert Johnson",
    title: "Voice Over Artist",
    description: "Professional voice over artist with a warm, engaging voice. Perfect for commercials, explainer videos, and audiobooks.",
    profileImage: "https://picsum.photos/150x150?random=113",
    rating: 4.8,
    reviewCount: 156,
    completedProjects: 278,
    skills: ["Voice Over", "Audio Production", "Script Reading", "Character Voices"],
    languages: ["English", "French"],
    responseTime: "2 hours",
    location: "Toronto, Canada",
    memberSince: "2020",
    hourlyRate: "$40",
    availability: "Available"
  },
  {
    id: 14,
    name: "Dr. Priya Shah",
    title: "Data Scientist & ML Engineer",
    description: "PhD in Computer Science with expertise in machine learning and AI. I help businesses leverage data for competitive advantage.",
    profileImage: "https://picsum.photos/150x150?random=114",
    rating: 4.7,
    reviewCount: 45,
    completedProjects: 89,
    skills: ["Machine Learning", "Python", "TensorFlow", "Data Analysis", "AI"],
    languages: ["English", "Hindi"],
    responseTime: "4 hours",
    location: "San Francisco, USA",
    memberSince: "2022",
    hourlyRate: "$75",
    availability: "Available"
  },
  {
    id: 15,
    name: "Jennifer Lee",
    title: "Email Marketing Specialist",
    description: "Email marketing expert with proven track record of increasing open rates and conversions. I create campaigns that convert.",
    profileImage: "https://picsum.photos/150x150?random=115",
    rating: 4.5,
    reviewCount: 98,
    completedProjects: 187,
    skills: ["Email Marketing", "Mailchimp", "Automation", "A/B Testing"],
    languages: ["English", "Korean"],
    responseTime: "1 hour",
    location: "Seoul, South Korea",
    memberSince: "2020",
    hourlyRate: "$28",
    availability: "Available"
  },
  {
    id: 16,
    name: "Kevin Chang",
    title: "iOS Developer",
    description: "Senior iOS developer with 8+ years experience building apps for the App Store. Expertise in Swift and modern iOS frameworks.",
    profileImage: "https://picsum.photos/150x150?random=116",
    rating: 4.9,
    reviewCount: 76,
    completedProjects: 145,
    skills: ["iOS Development", "Swift", "Xcode", "UIKit", "SwiftUI"],
    languages: ["English", "Mandarin"],
    responseTime: "2 hours",
    location: "Singapore",
    memberSince: "2019",
    hourlyRate: "$60",
    availability: "Available"
  },
  {
    id: 17,
    name: "Michelle Brown",
    title: "Podcast Producer",
    description: "Professional podcast producer and audio engineer. I help podcasters create professional-sounding shows that engage audiences.",
    profileImage: "https://picsum.photos/150x150?random=117",
    rating: 4.6,
    reviewCount: 134,
    completedProjects: 245,
    skills: ["Podcast Production", "Audio Editing", "Sound Design", "Audacity"],
    languages: ["English"],
    responseTime: "1 hour",
    location: "Nashville, USA",
    memberSince: "2020",
    hourlyRate: "$32",
    availability: "Available"
  },
  {
    id: 18,
    name: "Sophie Turner",
    title: "Book Cover Designer",
    description: "Award-winning book cover designer with 200+ published covers. I create designs that make books stand out on shelves and online.",
    profileImage: "https://picsum.photos/150x150?random=118",
    rating: 4.8,
    reviewCount: 189,
    completedProjects: 356,
    skills: ["Book Design", "Illustration", "Typography", "Print Design"],
    languages: ["English"],
    responseTime: "2 hours",
    location: "Melbourne, Australia",
    memberSince: "2018",
    hourlyRate: "$35",
    availability: "Available"
  },
  {
    id: 19,
    name: "Mark Williams",
    title: "Business Strategy Consultant",
    description: "Former McKinsey consultant with expertise in business planning and strategy. I help startups and SMEs create winning business plans.",
    profileImage: "https://picsum.photos/150x150?random=119",
    rating: 4.7,
    reviewCount: 93,
    completedProjects: 167,
    skills: ["Business Planning", "Strategy", "Financial Modeling", "Market Research"],
    languages: ["English"],
    responseTime: "3 hours",
    location: "Chicago, USA",
    memberSince: "2021",
    hourlyRate: "$85",
    availability: "Available"
  },
  {
    id: 20,
    name: "Alex Crypto",
    title: "Blockchain Developer",
    description: "Blockchain developer specializing in smart contracts and DeFi applications. Expert in Solidity and Web3 technologies.",
    profileImage: "https://picsum.photos/150x150?random=120",
    rating: 4.8,
    reviewCount: 52,
    completedProjects: 98,
    skills: ["Blockchain", "Solidity", "Web3", "Smart Contracts", "DeFi"],
    languages: ["English"],
    responseTime: "4 hours",
    location: "Berlin, Germany",
    memberSince: "2022",
    hourlyRate: "$90",
    availability: "Available"
  },
  {
    id: 21,
    name: "Anna Architect",
    title: "3D Architectural Visualizer",
    description: "Architectural visualization specialist creating photorealistic renderings for residential and commercial projects.",
    profileImage: "https://picsum.photos/150x150?random=121",
    rating: 4.6,
    reviewCount: 78,
    completedProjects: 145,
    skills: ["3D Visualization", "Architecture", "3ds Max", "V-Ray", "AutoCAD"],
    languages: ["English", "Russian"],
    responseTime: "3 hours",
    location: "Moscow, Russia",
    memberSince: "2020",
    hourlyRate: "$45",
    availability: "Available"
  },
  {
    id: 22,
    name: "Social Sara",
    title: "Influencer Marketing Manager",
    description: "Social media marketing expert specializing in influencer campaigns. I connect brands with the right influencers for maximum impact.",
    profileImage: "https://picsum.photos/150x150?random=122",
    rating: 4.5,
    reviewCount: 116,
    completedProjects: 203,
    skills: ["Influencer Marketing", "Social Media Strategy", "Campaign Management", "Analytics"],
    languages: ["English"],
    responseTime: "1 hour",
    location: "Los Angeles, USA",
    memberSince: "2021",
    hourlyRate: "$50",
    availability: "Available"
  },
  {
    id: 23,
    name: "Game Dev Pro",
    title: "Unity Game Developer",
    description: "Indie game developer with 10+ published games on Steam and mobile platforms. Specialist in Unity 2D and 3D game development.",
    profileImage: "https://picsum.photos/150x150?random=123",
    rating: 4.7,
    reviewCount: 63,
    completedProjects: 127,
    skills: ["Game Development", "Unity", "C#", "2D/3D Games", "Mobile Games"],
    languages: ["English", "Japanese"],
    responseTime: "2 hours",
    location: "Tokyo, Japan",
    memberSince: "2019",
    hourlyRate: "$55",
    availability: "Available"
  },
  {
    id: 24,
    name: "Legal Expert",
    title: "Legal Document Specialist",
    description: "Licensed attorney with 15+ years experience in contract law and business legal documents. Providing accurate, professional legal services.",
    profileImage: "https://picsum.photos/150x150?random=124",
    rating: 4.9,
    reviewCount: 87,
    completedProjects: 234,
    skills: ["Legal Writing", "Contract Law", "Business Law", "Document Review"],
    languages: ["English"],
    responseTime: "2 hours",
    location: "Boston, USA",
    memberSince: "2018",
    hourlyRate: "$120",
    availability: "Available"
  }
];

module.exports = freelancers;