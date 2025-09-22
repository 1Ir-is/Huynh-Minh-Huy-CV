import "./App.css";
import profileImage from "./assets/huy.png";
import vnpayLogo from "./assets/vnpay-logo-inkythuatso-01.png";
import auto2 from "./assets/auto-marketing/auto_2.png";
import auto3 from "./assets/auto-marketing/auto_3.png";
import auto4 from "./assets/auto-marketing/auto_4.png";
import auto5 from "./assets/auto-marketing/auto_5.png";
import auto6 from "./assets/auto-marketing/auto_6.png";
import auto7 from "./assets/auto-marketing/auto_7.png";
import auto8 from "./assets/auto-marketing/auto_8.png";
import auto9 from "./assets/auto-marketing/auto_9.png";
import book1 from "./assets/4book/4book_1.png";
import book2 from "./assets/4book/4book_2.png";
import book3 from "./assets/4book/4book_3.png";
import book4 from "./assets/4book/4book_4.png";
import book5 from "./assets/4book/4book_5.png";
import book6 from "./assets/4book/4book_6.png";
import { useState } from "react";
import {
  FaReact,
  FaFacebook,
  FaGoogle,
  FaChevronLeft,
  FaChevronRight,
  FaJava,
  FaFileExcel,
} from "react-icons/fa";
import {
  SiSpring,
  SiOpenai,
  SiMysql,
  SiCloudinary,
  SiJsonwebtokens,
  SiBootstrap,
} from "react-icons/si";
import { TbFileTypeXls } from "react-icons/tb";

// Move image arrays outside component to prevent re-renders
const autoMarketingImages = [
  auto2,
  auto3,
  auto4,
  auto5,
  auto6,
  auto7,
  auto8,
  auto9,
];

const bookManagementImages = [book1, book2, book3, book4, book5, book6];

function App() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState("auto-marketing"); // "auto-marketing" or "book-management"
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isImageFading, setIsImageFading] = useState(false);

  const getCurrentImages = () => {
    return selectedProject === "auto-marketing"
      ? autoMarketingImages
      : bookManagementImages;
  };

  const getProjectDetails = () => {
    if (selectedProject === "auto-marketing") {
      return {
        title: "PROJECT: AUTO MARKETING",
        duration: "1 Month",
        role: "Fullstack Developer",
        techStack:
          "React • Spring Boot • OpenAI API • MySQL • Cloudinary • Facebook API • Google API • VNPay • JWT Authentication",
        description:
          "AI-powered marketing automation platform that streamlines content creation for businesses. Generates creative content with efficiency, accuracy, and real-time automation.",
        features: [
          "Complete content creation solution with AI content generation, custom image creation, and automatic Facebook posting. Intuitive workflow tracking from topic creation to publishing.",
          "Advanced integrations: OpenAI API, Cloudinary storage, Facebook API, VNPay payment gateway, and JWT authentication for secure user sessions.",
          "Key Contribution: Integrated OpenAI API for intelligent content generation, implemented automated workflows and AI-powered topic suggestions.",
        ],
      };
    } else {
      return {
        title: "PROJECT: 4BOOK - ONLINE BOOKSTORE",
        duration: "2 Months",
        role: "Full-Stack Developer",
        techStack:
          "Java Servlet • JSP • MySQL • Cloudinary • Apache POI • Bootstrap",
        description:
          "Comprehensive e-commerce bookstore built with Java Servlet and JSP using MVC architecture. Features user authentication, catalog browsing, shopping cart, and order management.",
        features: [
          "Complete e-commerce functionality with user registration, book catalog with search/filtering, real-time shopping cart updates, and order management. Admin dashboard for inventory and user control.",
          "Advanced integrations: Cloudinary for image storage, MySQL with connection pooling, and Apache POI for Excel report generation.",
          "Key Contribution: Designed complete MVC architecture, integrated Cloudinary and Excel export, developed responsive admin dashboard with Bootstrap.",
        ],
      };
    }
  };

  const getTechnicalIcons = () => {
    if (selectedProject === "auto-marketing") {
      return [
        { icon: <FaReact />, color: "text-blue-500", name: "React" },
        { icon: <SiSpring />, color: "text-green-600", name: "Spring" },
        { icon: <SiOpenai />, color: "text-orange-500", name: "OpenAI" },
        { icon: <SiMysql />, color: "text-gray-600", name: "MySQL" },
        {
          icon: <SiCloudinary />,
          color: "text-orange-600",
          name: "Cloudinary",
        },
        { icon: <FaGoogle />, color: "text-red-500", name: "Google" },
        { icon: <FaFacebook />, color: "text-blue-700", name: "Facebook" },
        {
          icon: (
            <img
              src={vnpayLogo}
              alt="VNPay"
              className="w-12 h-12 object-contain"
            />
          ),
          color: "",
          name: "VNPay",
        },
        { icon: <SiJsonwebtokens />, color: "text-gray-800", name: "JWT" },
      ];
    } else {
      return [
        { icon: <FaJava />, color: "text-red-600", name: "Java" },
        { icon: <TbFileTypeXls />, color: "text-orange-500", name: "JSP" },
        { icon: <SiMysql />, color: "text-gray-600", name: "MySQL" },
        {
          icon: <SiCloudinary />,
          color: "text-orange-600",
          name: "Cloudinary",
        },
        { icon: <FaFileExcel />, color: "text-green-600", name: "Apache POI" },
        { icon: <SiBootstrap />, color: "text-purple-600", name: "Bootstrap" },
      ];
    }
  };

  const nextImage = () => {
    setIsImageFading(true);
    setTimeout(() => {
      setSelectedImageIndex((prev) => (prev + 1) % getCurrentImages().length);
      setTimeout(() => {
        setIsImageFading(false);
      }, 50);
    }, 500);
  };

  const prevImage = () => {
    setIsImageFading(true);
    setTimeout(() => {
      setSelectedImageIndex(
        (prev) =>
          (prev - 1 + getCurrentImages().length) % getCurrentImages().length
      );
      setTimeout(() => {
        setIsImageFading(false);
      }, 50);
    }, 500);
  };

  const selectImage = (index) => {
    setIsImageFading(true);
    setTimeout(() => {
      setSelectedImageIndex(index);
      setTimeout(() => {
        setIsImageFading(false);
      }, 50);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-4xl mx-auto bg-white shadow-xl">
        {/* Header Section */}
        <header className="bg-slate-800 text-white px-8 py-8">
          <div className="flex flex-col md:flex-row items-center md:items-center gap-6">
            <div className="flex-shrink-0">
              <div className="bg-white p-1.5 rounded-full">
                <img
                  src={profileImage}
                  alt="Huỳnh Minh Huy Profile"
                  className="w-36 h-36 md:w-40 md:h-40 rounded-full object-cover"
                  style={{ objectPosition: "50% 70%" }}
                />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left min-w-0">
              <h1 className="text-3xl md:text-4xl font-bold mb-2 break-words">
                Huỳnh Minh Huy
              </h1>
              <h2 className="text-lg md:text-xl text-slate-300 mb-4">
                Fresher Java Developer
              </h2>
            </div>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center">
                  📧
                </span>
                <span>mhuynk1005@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center">
                  📱
                </span>
                <span>0914 048 099</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center">
                  📍
                </span>
                <span>Ngu Hanh Son Ward, Da Nang City, Viet Nam</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center">
                  🎂
                </span>
                <span>10/05/2003</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center">
                  💼
                </span>
                <a
                  href="https://www.linkedin.com/in/minh-huy-hu%E1%BB%B3nh-82ba86327/"
                  className="text-blue-300 hover:text-blue-200 transition-colors"
                >
                  LinkedIn
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center">
                  🔗
                </span>
                <a
                  href="https://github.com/1Ir-is"
                  className="text-blue-300 hover:text-blue-200 transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </header>

        <div className="px-8 py-8">
          {/* About Section */}
          <section className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 pb-2 border-b-2 border-blue-600">
              About Me
            </h3>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed">
                Recent Computer Science graduate with a strong passion for Java
                development and software engineering. Through academic projects
                and self-learning, I have gained solid foundations in Java
                programming, object-oriented design, and modern development
                frameworks. I am eager to apply my knowledge in a professional
                environment and continue learning from experienced developers.
              </p>
            </div>
          </section>

          {/* Skills Section */}
          <section className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 pb-2 border-b-2 border-blue-600">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <h4 className="text-lg font-medium text-slate-700 mb-3">
                  Programming Languages
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    Java
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    JavaScript
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    HTML
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    CSS
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    SQL
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-slate-700 mb-3">
                  Frameworks & Libraries
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Spring Boot
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Spring MVC
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    ReactJS
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-slate-700 mb-3">
                  Databases
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    MySQL
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    MongoDB
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-slate-700 mb-3">
                  Tools & Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    Git
                  </span>
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    Gradle
                  </span>
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    VS Code
                  </span>
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    IntelliJ IDEA
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 pb-2 border-b-2 border-blue-600">
              Academic & Personal Projects
            </h3>
            <div className="space-y-6">
              <div className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow relative">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-medium text-slate-800 flex-1 pr-4">
                    Auto Marketing Platform
                  </h4>
                  <a
                    href="https://github.com/vinhnd03/Auto-Marketing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 font-medium text-sm hover:text-blue-800 transition-colors whitespace-nowrap"
                  >
                    View on GitHub →
                  </a>
                </div>
                <p className="text-blue-600 text-sm font-medium mb-3">
                  ReactJS • Spring Boot • OpenAI API • MySQL • Cloudinary •
                  Facebook API • Google API • VNPay • JWT Authentication
                </p>
                <p className="text-slate-700 leading-relaxed">
                  AI-powered marketing automation platform that generates
                  creative content effortlessly. Features OpenAI API
                  integration, automated Facebook posting, Google OAuth
                  authentication, and VNPay payment gateway. Collaborative team
                  project with comprehensive JWT security.
                </p>
                <div className="mt-4">
                  <button
                    onClick={() => {
                      setSelectedProject("auto-marketing");
                      setSelectedImageIndex(0);
                      setShowModal(true);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>

              <div className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow relative">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-medium text-slate-800 flex-1 pr-4">
                    4Book - Online Bookstore Management System
                  </h4>
                  <a
                    href="https://github.com/1Ir-is/Book-Management"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 font-medium text-sm hover:text-blue-800 transition-colors whitespace-nowrap"
                  >
                    View on GitHub →
                  </a>
                </div>
                <p className="text-blue-600 text-sm font-medium mb-3">
                  Java Servlet • JSP • MySQL • Cloudinary • Apache POI •
                  Bootstrap
                </p>
                <p className="text-slate-700 leading-relaxed">
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium mr-2">
                    First Java Web Project
                  </span>
                  Comprehensive e-commerce bookstore built with Java Servlet and
                  JSP using MVC architecture. Features user authentication,
                  shopping cart, order management, and admin dashboard.
                  Integrated Cloudinary for image storage, MySQL database, and
                  Apache POI for Excel export functionality.
                </p>
                <div className="mt-4">
                  <button
                    onClick={() => {
                      setSelectedProject("book-management");
                      setSelectedImageIndex(0);
                      setShowModal(true);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>

              <div className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <h4 className="text-xl font-medium text-slate-800 mb-2">
                  E-commerce Web Application
                </h4>
                <p className="text-blue-600 text-sm font-medium mb-3">
                  Java • JSP • Servlet • MySQL
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Created a full-stack e-commerce platform with product catalog,
                  shopping cart, and order management. Implemented user
                  authentication, product search and filtering, and payment
                  simulation. Used MVC architecture with JSP and Servlets for
                  presentation and business logic.
                </p>
                <div className="mt-4">
                  <span className="text-blue-600 font-medium text-sm cursor-pointer hover:text-blue-800 transition-colors">
                    View on GitHub →
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 pb-2 border-b-2 border-blue-600">
              Education
            </h3>
            <div className="bg-slate-50 rounded-lg p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h4 className="text-xl font-medium text-slate-800">
                    Bachelor of Computing
                  </h4>
                  <p className="text-blue-600 font-medium">
                    Greenwich University
                  </p>
                </div>
                <div className="mt-2 md:mt-0">
                  <span className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">
                    2021 - 2025
                  </span>
                </div>
              </div>
              <p className="text-slate-700">
                <strong>GPA:</strong> 3.4/4.0 | <strong>Specialization:</strong>{" "}
                Software Engineering
              </p>
              <div className="mt-4">
                <p className="text-slate-600 text-sm font-medium mb-2">
                  Relevant Coursework:
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white text-slate-700 px-3 py-1 rounded border text-sm">
                    Object-Oriented Programming
                  </span>
                  <span className="bg-white text-slate-700 px-3 py-1 rounded border text-sm">
                    Data Structures & Algorithms
                  </span>
                  <span className="bg-white text-slate-700 px-3 py-1 rounded border text-sm">
                    Database Systems
                  </span>
                  <span className="bg-white text-slate-700 px-3 py-1 rounded border text-sm">
                    Web Development
                  </span>
                  <span className="bg-white text-slate-700 px-3 py-1 rounded border text-sm">
                    Software Engineering
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Certifications & Learning Section */}
          <section className="mb-12">
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 pb-2 border-b-2 border-blue-600">
              Certifications & Online Learning
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-800">
                    Java Web Fullstack
                  </p>
                  <p className="text-red-600 text-sm">CodeGym</p>
                </div>
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  2025
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-800">
                    Oracle Java SE 8 Programming
                  </p>
                  <p className="text-blue-600 text-sm">Oracle University</p>
                </div>
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  2024
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-800">
                    Spring Framework Fundamentals
                  </p>
                  <p className="text-green-600 text-sm">Udemy</p>
                </div>
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  2024
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-800">
                    MySQL Database Administration
                  </p>
                  <p className="text-purple-600 text-sm">Coursera</p>
                </div>
                <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  2023
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-800">
                    Git & GitHub Masterclass
                  </p>
                  <p className="text-orange-600 text-sm">Udemy</p>
                </div>
                <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  2023
                </span>
              </div>
            </div>
          </section>

          {/* Additional Information */}
          <section>
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 pb-2 border-b-2 border-blue-600">
              Additional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-medium text-slate-700 mb-3">
                  Languages
                </h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-700 font-medium">
                        Vietnamese
                      </span>
                      <span className="text-sm text-slate-500">Native</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-700 font-medium">
                        English
                      </span>
                      <span className="text-sm text-slate-500">
                        Intermediate
                      </span>
                    </div>
                    <div className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded inline-block">
                      IELTS 5.5 (2021)
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-700 font-medium">
                        Japanese
                      </span>
                      <span className="text-sm text-slate-500">Elementary</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                        JLPT N4 (2025)
                      </span>
                      <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                        JLPT N5 (2015)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-slate-700 mb-3">
                  Interests
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm">
                    Open Source Contributing
                  </span>
                  <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm">
                    Algorithm Challenges
                  </span>
                  <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm">
                    Tech Blogs
                  </span>
                  <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm">
                    Code Reviews
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Modal for project details */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-1">
                    {getProjectDetails().title}
                  </h2>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <span className="w-4 h-4 flex items-center justify-center text-red-600">
                        ⏱
                      </span>
                      <span>
                        <strong>Duration:</strong>{" "}
                        <span className="text-red-600 font-semibold">
                          {getProjectDetails().duration}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-4 h-4 flex items-center justify-center">
                        ⚡
                      </span>
                      <span>
                        <strong>Role:</strong>{" "}
                        <span className="text-red-600 font-semibold">
                          {getProjectDetails().role}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors text-lg font-bold"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Description */}
                <div className="lg:col-span-1">
                  <div className="space-y-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      <strong>
                        {getProjectDetails().description.split(".")[0]}.
                      </strong>{" "}
                      {getProjectDetails()
                        .description.split(".")
                        .slice(1)
                        .join(".")}
                    </p>

                    {getProjectDetails().features.map((feature, index) => (
                      <p
                        key={index}
                        className="text-gray-700 text-sm leading-relaxed"
                      >
                        {index === getProjectDetails().features.length - 1 ? (
                          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mt-4">
                            <p className="text-blue-800 text-sm leading-relaxed">
                              <strong>{feature}</strong>
                            </p>
                          </div>
                        ) : (
                          <span>
                            <strong>{feature.split(".")[0]}.</strong>{" "}
                            {feature.split(".").slice(1).join(".")}
                          </span>
                        )}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Right Column - Image Carousel */}
                <div className="lg:col-span-2">
                  <div className="space-y-6">
                    {/* Main Image Display with Navigation */}
                    <div className="relative">
                      <div className="bg-white border-2 border-blue-400 rounded-lg p-4 shadow-lg">
                        <img
                          src={getCurrentImages()[selectedImageIndex]}
                          alt={`Project Screenshot ${selectedImageIndex + 1}`}
                          className={`w-full h-96 object-contain rounded transition-opacity duration-700 ease-in-out ${
                            isImageFading ? "opacity-0" : "opacity-100"
                          }`}
                        />

                        {/* Navigation Arrows */}
                        <button
                          onClick={prevImage}
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-700 hover:text-blue-600 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
                        >
                          <FaChevronLeft className="text-lg" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-700 hover:text-blue-600 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
                        >
                          <FaChevronRight className="text-lg" />
                        </button>
                      </div>

                      {/* Image Counter */}
                      <div className="text-center mt-2 text-sm text-gray-600">
                        {selectedImageIndex + 1} / {getCurrentImages().length}
                      </div>
                    </div>

                    {/* Thumbnail List */}
                    <div className="flex flex-wrap justify-center gap-3">
                      {getCurrentImages().map((image, index) => (
                        <div
                          key={index}
                          className={`cursor-pointer rounded-lg p-1 transition-all duration-200 ${
                            selectedImageIndex === index
                              ? "bg-blue-200 border-2 border-blue-500 scale-110"
                              : "bg-gray-100 border border-gray-300 hover:bg-gray-200 hover:scale-105"
                          }`}
                          onClick={() => selectImage(index)}
                        >
                          <img
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-16 h-12 object-cover rounded"
                          />
                          <div className="text-xs text-center mt-1 text-gray-600">
                            {index + 1}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Section */}
              <div className="mt-6">
                <div className="bg-purple-100 rounded-2xl p-4">
                  <h3 className="text-lg font-semibold mb-3 text-center">
                    Technical
                  </h3>
                  <div className="flex justify-center items-center gap-6">
                    {/* Technology icons */}
                    {getTechnicalIcons().map((tech, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center gap-1"
                      >
                        <div
                          className={`w-16 h-16 flex items-center justify-center ${tech.color} text-3xl`}
                        >
                          {tech.icon}
                        </div>
                        <span className="text-xs">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
