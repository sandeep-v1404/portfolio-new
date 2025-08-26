import React, { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Filter,
  Search,
  Code,
  Database,
  Smartphone,
  Globe,
  ChevronDown,
  Menu,
  X,
  Star,
  Users,
  Trophy,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "hero",
        "about",
        "skills",
        "projects",
        "experience",
        "blogs",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const skills = [
    { name: "React", level: 95, category: "frontend", icon: "⚛️" },
    { name: "React Native", level: 90, category: "mobile", icon: "📱" },
    { name: "Node.js", level: 88, category: "backend", icon: "🟢" },
    { name: "TypeScript", level: 85, category: "language", icon: "🔷" },
    { name: "MongoDB", level: 82, category: "database", icon: "🍃" },
    { name: "PostgreSQL", level: 80, category: "database", icon: "🐘" },
    { name: "Next.js", level: 90, category: "frontend", icon: "▲" },
    { name: "Express.js", level: 85, category: "backend", icon: "🚀" },
    { name: "GraphQL", level: 78, category: "api", icon: "🔗" },
    { name: "Docker", level: 75, category: "devops", icon: "🐳" },
    { name: "AWS", level: 70, category: "cloud", icon: "☁️" },
    { name: "Firebase", level: 88, category: "backend", icon: "🔥" },
  ];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with advanced features like real-time inventory, payment integration, and admin dashboard.",
      image: "/api/placeholder/400/250",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      category: "fullstack",
      github: "https://github.com/username/ecommerce",
      demo: "https://ecommerce-demo.com",
      featured: true,
    },
    {
      id: 2,
      title: "Social Media Mobile App",
      description:
        "Cross-platform social media app with real-time messaging, story features, and social interactions.",
      image: "/api/placeholder/400/250",
      tech: ["React Native", "Firebase", "Redux"],
      category: "mobile",
      github: "https://github.com/username/social-app",
      demo: "https://social-app-demo.com",
      featured: true,
    },
    {
      id: 3,
      title: "Task Management Dashboard",
      description:
        "Modern task management system with team collaboration, real-time updates, and advanced analytics.",
      image: "/api/placeholder/400/250",
      tech: ["Next.js", "PostgreSQL", "Prisma"],
      category: "web",
      github: "https://github.com/username/task-manager",
      demo: "https://task-manager-demo.com",
    },
    {
      id: 4,
      title: "Fitness Tracking App",
      description:
        "Native mobile app for fitness tracking with workout plans, progress monitoring, and social features.",
      image: "/api/placeholder/400/250",
      tech: ["React Native", "GraphQL", "MongoDB"],
      category: "mobile",
      github: "https://github.com/username/fitness-app",
      demo: "https://fitness-app-demo.com",
    },
    {
      id: 5,
      title: "Real Estate Platform",
      description:
        "Comprehensive real estate platform with property listings, virtual tours, and mortgage calculator.",
      image: "/api/placeholder/400/250",
      tech: ["React", "Express.js", "MySQL"],
      category: "fullstack",
      github: "https://github.com/username/real-estate",
      demo: "https://real-estate-demo.com",
    },
    {
      id: 6,
      title: "Portfolio Website",
      description:
        "Modern, responsive portfolio website with advanced animations and interactive features.",
      image: "/api/placeholder/400/250",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      category: "web",
      github: "https://github.com/username/portfolio",
      demo: "https://portfolio-demo.com",
    },
  ];

  const experience = [
    {
      company: "TechCorp Solutions",
      role: "Senior Full-Stack Developer",
      duration: "2022 - Present",
      description:
        "Lead development of enterprise applications using React, Node.js, and cloud technologies. Mentored junior developers and implemented CI/CD pipelines.",
      achievements: [
        "Led team of 5 developers",
        "Reduced app load time by 40%",
        "Implemented microservices architecture",
      ],
    },
    {
      company: "StartupXYZ",
      role: "React Native Developer",
      duration: "2020 - 2022",
      description:
        "Developed cross-platform mobile applications serving 100k+ users. Implemented real-time features and optimized app performance.",
      achievements: [
        "Built 3 successful mobile apps",
        "Achieved 4.8+ app store rating",
        "Optimized app bundle size by 50%",
      ],
    },
    {
      company: "WebDev Agency",
      role: "Frontend Developer",
      duration: "2019 - 2020",
      description:
        "Created responsive web applications for various clients using modern frontend technologies and best practices.",
      achievements: [
        "Delivered 20+ client projects",
        "Improved website performance by 60%",
        "Implemented accessibility standards",
      ],
    },
  ];

  const education = [
    {
      institution: "University of Technology",
      degree: "Bachelor of Computer Science",
      duration: "2015 - 2019",
      gpa: "3.8/4.0",
      achievements: [
        "Dean's List",
        "Coding Competition Winner",
        "CS Student Association President",
      ],
    },
  ];

  const blogs = [
    {
      title: "Building Scalable React Applications",
      excerpt:
        "Best practices for building large-scale React applications that can grow with your team and user base.",
      date: "2024-01-15",
      readTime: "8 min read",
      tags: ["React", "Architecture", "Best Practices"],
      link: "#",
    },
    {
      title: "React Native Performance Optimization",
      excerpt:
        "Comprehensive guide to optimizing React Native apps for better performance and user experience.",
      date: "2023-12-20",
      readTime: "12 min read",
      tags: ["React Native", "Performance", "Mobile"],
      link: "#",
    },
    {
      title: "Modern State Management in React",
      excerpt:
        "Comparing different state management solutions and when to use each approach in your React applications.",
      date: "2023-11-10",
      readTime: "10 min read",
      tags: ["React", "State Management", "Redux"],
      link: "#",
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesFilter =
      activeFilter === "all" || project.category === activeFilter;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tech.some((tech) =>
        tech.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesFilter && matchesSearch;
  });

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        darkMode ? "dark bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 backdrop-blur-md transition-all duration-300 ${
          darkMode
            ? "bg-gray-900/80 border-gray-700"
            : "bg-white/80 border-gray-200"
        } border-b`}
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Portfolio
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {[
              "Hero",
              "About",
              "Skills",
              "Projects",
              "Experience",
              "Blogs",
              "Contact",
            ].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`transition-colors duration-300 hover:text-blue-600 ${
                  activeSection === item.toLowerCase()
                    ? "text-blue-600 font-semibold"
                    : ""
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full"
            >
              {darkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden rounded-full"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className={`md:hidden border-t ${
              darkMode
                ? "border-gray-700 bg-gray-900"
                : "border-gray-200 bg-white"
            }`}
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {[
                "Hero",
                "About",
                "Skills",
                "Projects",
                "Experience",
                "Blogs",
                "Contact",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 -z-10"></div>
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="mb-8 relative">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-blue-600 to-purple-600 p-1 animate-pulse">
              <div
                className={`w-full h-full rounded-full ${
                  darkMode ? "bg-gray-900" : "bg-white"
                } flex items-center justify-center text-6xl`}
              >
                👨‍💻
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-fadeIn">
            John Developer
          </h1>

          <h2 className="text-2xl md:text-3xl mb-6 text-gray-600 dark:text-gray-300 animate-slideUp">
            Full-Stack | React | React Native Developer
          </h2>

          <p
            className="text-xl mb-8 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto animate-slideUp"
            style={{ animationDelay: "0.2s" }}
          >
            Crafting exceptional digital experiences with modern technologies.
            Passionate about building scalable applications that make a
            difference.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-slideUp"
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              onClick={() => scrollToSection("projects")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full text-lg transition-all duration-300 transform hover:scale-105"
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 rounded-full text-lg border-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300"
            >
              Get In Touch
            </Button>
          </div>

          <div
            className="flex justify-center space-x-6 mt-12 animate-slideUp"
            style={{ animationDelay: "0.6s" }}
          >
            <a
              href="#"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-2xl transform hover:scale-110 duration-300"
            >
              <Github className="h-8 w-8" />
            </a>
            <a
              href="#"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-2xl transform hover:scale-110 duration-300"
            >
              <Linkedin className="h-8 w-8" />
            </a>
            <a
              href="#"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-2xl transform hover:scale-110 duration-300"
            >
              <Mail className="h-8 w-8" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-gray-400" />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className={`py-20 ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I'm a passionate Full-Stack Developer with 5+ years of
                experience building web and mobile applications. I specialize in
                React, React Native, and Node.js, creating scalable solutions
                that deliver exceptional user experiences.
              </p>

              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                My journey in tech started with a curiosity for how things work,
                which led me to discover the art of coding. I love turning
                complex problems into simple, beautiful, and intuitive
                solutions.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <Trophy className="h-6 w-6 text-blue-600" />
                  <div>
                    <div className="font-semibold">50+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Projects Completed
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-blue-600" />
                  <div>
                    <div className="font-semibold">30+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Happy Clients
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-6 w-6 text-blue-600" />
                  <div>
                    <div className="font-semibold">5 Years</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Experience
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                  <div>
                    <div className="font-semibold">15+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Articles Published
                    </div>
                  </div>
                </div>
              </div>

              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-full flex items-center space-x-2 transition-all duration-300 transform hover:scale-105">
                <Download className="h-5 w-5" />
                <span>Download Resume</span>
              </Button>
            </div>

            <div
              className={`p-8 rounded-2xl ${
                darkMode ? "bg-gray-900" : "bg-white"
              } shadow-xl`}
            >
              <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <span>john@example.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-blue-600" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <span>Available for freelance</span>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-semibold mb-4">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Open Source",
                    "AI/ML",
                    "Blockchain",
                    "IoT",
                    "Photography",
                    "Travel",
                  ].map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Skills & Tech Stack
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className={`p-6 rounded-xl ${
                  darkMode ? "bg-gray-800" : "bg-white"
                } shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <h3 className="text-lg font-semibold">{skill.name}</h3>
                  </div>
                  <span className="text-sm font-medium text-blue-600">
                    {skill.level}%
                  </span>
                </div>

                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>

                <div className="mt-3">
                  <span className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full capitalize">
                    {skill.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className={`py-20 ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          {/* Project Filters */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-4 md:space-y-0">
            <div className="flex flex-wrap gap-2">
              {["all", "web", "mobile", "fullstack"].map((filter) => (
                <Button
                  key={filter}
                  variant={activeFilter === filter ? "default" : "outline"}
                  onClick={() => setActiveFilter(filter)}
                  className={`capitalize px-4 py-2 rounded-full transition-all duration-300 ${
                    activeFilter === filter
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  {filter}
                </Button>
              ))}
            </div>

            <div className="relative">
              <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`pl-10 pr-4 py-2 rounded-full border ${
                  darkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300`}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`group ${
                  darkMode ? "bg-gray-900" : "bg-white"
                } rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105`}
              >
                {project.featured && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      ⭐ Featured
                    </span>
                  </div>
                )}

                <div className="relative overflow-hidden">
                  <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                    {project.category === "mobile" ? (
                      <Smartphone className="h-16 w-16 text-gray-400" />
                    ) : project.category === "fullstack" ? (
                      <Database className="h-16 w-16 text-gray-400" />
                    ) : (
                      <Globe className="h-16 w-16 text-gray-400" />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex space-x-4">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="rounded-full"
                      >
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </Button>
                      <Button
                        size="sm"
                        className="rounded-full bg-blue-600 hover:bg-blue-700"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Demo
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400 capitalize bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                      {project.category}
                    </span>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm" className="p-2">
                        <Github className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No projects found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Experience & Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Experience Timeline */}
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3"></div>
                Professional Experience
              </h3>
              <div className="space-y-8">
                {experience.map((exp, index) => (
                  <div key={index} className="relative">
                    <div
                      className={`p-6 rounded-xl ${
                        darkMode ? "bg-gray-800" : "bg-white"
                      } shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-blue-600">
                            {exp.role}
                          </h4>
                          <h5 className="text-lg font-semibold">
                            {exp.company}
                          </h5>
                        </div>
                        <span className="text-sm bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                          {exp.duration}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="space-y-2">
                        <h6 className="font-semibold text-sm">
                          Key Achievements:
                        </h6>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-gray-600 dark:text-gray-400 flex items-start"
                            >
                              <span className="text-blue-600 mr-2">•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-3"></div>
                Education
              </h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-xl ${
                      darkMode ? "bg-gray-800" : "bg-white"
                    } shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-green-600">
                          {edu.degree}
                        </h4>
                        <h5 className="text-lg font-semibold">
                          {edu.institution}
                        </h5>
                      </div>
                      <span className="text-sm bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                        {edu.duration}
                      </span>
                    </div>
                    <div className="mb-4">
                      <span className="text-sm font-semibold">GPA: </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {edu.gpa}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h6 className="font-semibold text-sm">Achievements:</h6>
                      <ul className="space-y-1">
                        {edu.achievements.map((achievement, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-gray-600 dark:text-gray-400 flex items-start"
                          >
                            <span className="text-green-600 mr-2">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3"></div>
                  Certifications
                </h3>
                <div className="grid gap-4">
                  {[
                    {
                      name: "AWS Certified Developer",
                      issuer: "Amazon Web Services",
                      year: "2023",
                    },
                    {
                      name: "React Developer Certification",
                      issuer: "Meta",
                      year: "2022",
                    },
                    {
                      name: "Node.js Application Development",
                      issuer: "IBM",
                      year: "2022",
                    },
                  ].map((cert, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg ${
                        darkMode ? "bg-gray-800" : "bg-white"
                      } shadow-md hover:shadow-lg transition-all duration-300`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h5 className="font-semibold text-purple-600">
                            {cert.name}
                          </h5>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {cert.issuer}
                          </p>
                        </div>
                        <span className="text-sm bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-2 py-1 rounded-full">
                          {cert.year}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blogs Section */}
      <section
        id="blogs"
        className={`py-20 ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Latest Blogs & Articles
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Sharing insights, tutorials, and thoughts on modern web
              development and technology trends.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <article
                key={index}
                className={`${
                  darkMode ? "bg-gray-900" : "bg-white"
                } rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105 group`}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex flex-wrap gap-2">
                      {blog.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2">
                      {blog.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed line-clamp-3">
                    {blog.excerpt}
                  </p>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(blog.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-blue-600 hover:text-blue-700 p-0"
                    >
                      Read More →
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
              View All Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Have a project in mind? Let's discuss how we can bring your ideas
              to life.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                  I'm always interested in new opportunities and exciting
                  projects. Whether you're a company looking to hire, or you're
                  someone with a project in mind, I'd love to hear from you!
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      john@example.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Phone</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      +1 (555) 123-4567
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Location</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      San Francisco, CA
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <h4 className="font-semibold mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-110"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-110"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-110"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className={`p-8 rounded-2xl ${
                darkMode ? "bg-gray-800" : "bg-white"
              } shadow-xl`}
            >
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      className={`w-full px-4 py-3 rounded-lg border ${
                        darkMode
                          ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                          : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                      } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300`}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className={`w-full px-4 py-3 rounded-lg border ${
                        darkMode
                          ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                          : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                      } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300`}
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    className={`w-full px-4 py-3 rounded-lg border ${
                      darkMode
                        ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                    } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300`}
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    rows="5"
                    className={`w-full px-4 py-3 rounded-lg border resize-none ${
                      darkMode
                        ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                    } focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300`}
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`py-12 border-t ${
          darkMode
            ? "bg-gray-900 border-gray-700"
            : "bg-gray-50 border-gray-200"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                John Developer
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Full-Stack Developer passionate about creating exceptional
                digital experiences.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                {["About", "Skills", "Projects", "Experience", "Contact"].map(
                  (link) => (
                    <button
                      key={link}
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      {link}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <div className="space-y-2">
                {[
                  "Web Development",
                  "Mobile App Development",
                  "Full-Stack Solutions",
                  "Technical Consulting",
                  "Code Review",
                ].map((service) => (
                  <div
                    key={service}
                    className="text-gray-600 dark:text-gray-400"
                  >
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} John Developer. All rights reserved.
              Built with React, Tailwind CSS, and ❤️
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-50 ${
          darkMode
            ? "hover:from-blue-500 hover:to-purple-500"
            : "hover:from-blue-700 hover:to-purple-700"
        }`}
        style={{ display: "block" }}
      >
        <ChevronDown className="h-5 w-5 transform rotate-180" />
      </button>
    </div>
  );
};

export default Portfolio;
