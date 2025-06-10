
"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { BookMarked, FileText, Search } from "lucide-react";

const allSyllabusCategories = [
  {
    id: "web-dev",
    title: "Web Development",
    courses: [
      {
        id: "wd-bootcamp",
        name: "Web Development Bootcamp",
        summary: "Full-stack development covering HTML, CSS, JavaScript, React, Node.js, databases, and project work.",
        topics: [
          "Introduction to Web Technologies",
          "HTML5 & CSS3 Fundamentals",
          "JavaScript Programming",
          "React.js & State Management",
          "Node.js & Express.js",
          "Database Design & Integration (SQL/NoSQL)",
          "API Development & Consumption",
          "Deployment & DevOps Basics",
          "Capstone Project",
        ],
      },
      {
        id: "wd-advanced-frontend",
        name: "Advanced Frontend Techniques",
        summary: "Deep dive into modern frontend frameworks, performance optimization, and advanced CSS.",
        topics: [
            "Advanced React Patterns",
            "State Management (Redux/Zustand)",
            "Next.js/Remix Frameworks",
            "Frontend Performance Optimization",
            "Advanced CSS & Animations",
            "Testing Frontend Applications"
        ],
      },
    ],
  },
  {
    id: "data-science",
    title: "Data Science",
    courses: [
      {
        id: "ds-fundamentals",
        name: "Data Science Fundamentals",
        summary: "Learn to analyze data, build machine learning models, and visualize insights using Python, Pandas, Scikit-learn, and Matplotlib.",
        topics: [
          "Introduction to Data Science & Python",
          "Data Collection & Cleaning with Pandas",
          "Exploratory Data Analysis (EDA)",
          "Data Visualization with Matplotlib & Seaborn",
          "Introduction to Machine Learning with Scikit-learn",
          "Model Evaluation & Validation",
          "SQL for Data Analysis",
          "Communicating Data Insights",
        ],
      },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    courses: [
      {
        id: "cs-essentials",
        name: "Cybersecurity Essentials",
        summary: "Understand core cybersecurity concepts, threat landscapes, and defensive strategies. Covers network security, cryptography, and ethical hacking.",
        topics: [
          "Introduction to Cybersecurity Landscape",
          "Network Security Fundamentals",
          "Cryptography Basics",
          "Ethical Hacking Principles",
          "Web Application Security",
          "Operating System Security",
          "Incident Response & Forensics Basics",
          "Security Policies & Compliance",
        ],
      },
    ],
  },
   {
    id: "cloud-computing",
    title: "Cloud Computing",
    courses: [
      {
        id: "cc-aws",
        name: "Cloud Computing with AWS",
        summary: "Master Amazon Web Services (AWS) for scalable and reliable cloud solutions. Explore EC2, S3, Lambda, RDS, and more.",
        topics: [
            "Introduction to Cloud Computing & AWS",
            "Core AWS Services (EC2, S3, VPC)",
            "Databases on AWS (RDS, DynamoDB)",
            "Serverless Computing with AWS Lambda",
            "Networking & Content Delivery",
            "Security & Identity Management in AWS",
            "Cost Management & Optimization",
            "Cloud Architecture Best Practices"
        ],
      },
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    courses: [
      {
        id: "uiux-fundamentals",
        name: "UI/UX Design Fundamentals",
        summary: "Learn the core principles of User Interface (UI) and User Experience (UX) design, including user research, wireframing, prototyping, and usability testing.",
        topics: [
          "Introduction to UI/UX Design",
          "User Research & Persona Creation",
          "Information Architecture & Sitemaps",
          "Wireframing & Prototyping (Low & High Fidelity)",
          "Visual Design Principles (Color, Typography, Layout)",
          "Usability Testing & Heuristics",
          "Introduction to Design Tools (e.g., Figma, Adobe XD)",
          "Portfolio Development",
        ],
      },
      {
        id: "uiux-advanced",
        name: "Advanced UI/UX Prototyping",
        summary: "Master advanced prototyping techniques, interaction design, and creating design systems.",
        topics: [
            "Advanced Prototyping Tools & Techniques",
            "Microinteractions & Animations",
            "Design Systems & Component Libraries",
            "Accessibility (A11y) in Design",
            "Responsive & Adaptive Design",
            "User Journey Mapping",
            "Advanced Figma/XD Features"
        ],
      },
    ],
  },
  {
    id: "python-programming",
    title: "Python Programming",
    courses: [
      {
        id: "python-intro",
        name: "Introduction to Python",
        summary: "Grasp the fundamentals of Python programming, including syntax, data structures, control flow, and object-oriented principles.",
        topics: [
          "Python Basics: Syntax, Variables, Data Types",
          "Control Flow: Loops & Conditionals",
          "Functions & Modules",
          "Data Structures: Lists, Tuples, Dictionaries, Sets",
          "Object-Oriented Programming (OOP) in Python",
          "File Handling & Error Management",
          "Introduction to Python Libraries (e.g., NumPy, Pandas)",
        ],
      },
      {
        id: "python-data",
        name: "Python for Data Analysis",
        summary: "Utilize Python libraries like Pandas, NumPy, and Matplotlib for data manipulation, analysis, and visualization.",
        topics: [
            "Advanced Pandas for Data Wrangling",
            "NumPy for Numerical Computing",
            "Data Visualization with Matplotlib & Seaborn",
            "Statistical Analysis with SciPy",
            "Working with APIs and Web Scraping",
            "Introduction to Machine Learning with Scikit-learn (overlap with DS)",
        ],
      },
    ],
  },
  {
    id: "java-programming",
    title: "Java Programming",
    courses: [
      {
        id: "java-fundamentals",
        name: "Java Fundamentals",
        summary: "Learn core Java concepts, object-oriented programming, and essential Java SE libraries.",
        topics: [
          "Java Syntax and Basic Structure",
          "Object-Oriented Programming (OOP) in Java",
          "Data Types, Operators, and Control Flow",
          "Classes, Objects, and Methods",
          "Inheritance, Polymorphism, and Abstraction",
          "Exception Handling",
          "Java Collections Framework",
          "File I/O and Basic Networking",
        ],
      },
      {
        id: "java-advanced",
        name: "Advanced Java & Spring Boot",
        summary: "Explore advanced Java features, multithreading, and build web applications with the Spring Boot framework.",
        topics: [
            "Multithreading and Concurrency",
            "Generics and Annotations",
            "JDBC for Database Connectivity",
            "Introduction to Spring Framework & Spring Boot",
            "Building RESTful APIs with Spring Boot",
            "Spring Data JPA",
            "Spring Security Basics",
            "Unit Testing with JUnit/Mockito",
        ],
      },
    ],
  },
  {
    id: "php-development",
    title: "PHP Development",
    courses: [
      {
        id: "php-mysql",
        name: "PHP & MySQL Web Development",
        summary: "Build dynamic websites using PHP for server-side scripting and MySQL for database management.",
        topics: [
          "PHP Syntax and Fundamentals",
          "Working with Forms and User Input",
          "Session Management and Cookies",
          "MySQL Database Design and SQL Basics",
          "CRUD Operations with PHP and MySQL",
          "Object-Oriented PHP",
          "Security Best Practices in PHP",
          "Introduction to AJAX with PHP",
        ],
      },
      {
        id: "php-laravel",
        name: "Laravel Framework Essentials",
        summary: "Learn the popular Laravel PHP framework for rapid application development, covering routing, controllers, views, and Eloquent ORM.",
        topics: [
            "Introduction to Laravel & MVC Architecture",
            "Routing and Controllers",
            "Blade Templating Engine",
            "Eloquent ORM & Database Migrations",
            "Forms and Validation",
            "Middleware and Authentication",
            "API Development with Laravel",
            "Basic Deployment Strategies",
        ],
      },
    ],
  },
  {
    id: "ms-excel",
    title: "Microsoft Excel",
    courses: [
      {
        id: "excel-beginners",
        name: "Excel for Beginners",
        summary: "Master the basics of Microsoft Excel, from navigating the interface to creating simple spreadsheets and performing basic calculations.",
        topics: [
          "Excel Interface and Navigation",
          "Entering and Formatting Data",
          "Basic Formulas and Functions (SUM, AVERAGE, COUNT)",
          "Working with Cells, Rows, and Columns",
          "Creating Basic Charts",
          "Page Setup and Printing",
          "Introduction to Data Sorting and Filtering",
        ],
      },
      {
        id: "excel-advanced",
        name: "Advanced Excel Formulas & Functions",
        summary: "Unlock the power of Excel with advanced formulas, functions, data analysis tools, and an introduction to VBA.",
        topics: [
            "Advanced Functions (VLOOKUP, HLOOKUP, INDEX, MATCH, IF/IFS)",
            "PivotTables and PivotCharts",
            "Data Validation and Conditional Formatting",
            "What-If Analysis Tools (Goal Seek, Scenario Manager)",
            "Introduction to Macros and VBA",
            "Data Import and Export",
            "Advanced Charting Techniques",
        ],
      },
    ],
  },
];

interface Course {
  id: string;
  name: string;
  summary: string;
  topics: string[];
}

interface SyllabusCategory {
  id: string;
  title: string;
  courses: Course[];
}


export default function SyllabusPage() {
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredSyllabusCategories = React.useMemo(() => {
    if (!searchTerm.trim()) {
      return allSyllabusCategories;
    }
    const lowerSearchTerm = searchTerm.toLowerCase();

    return allSyllabusCategories
      .map(category => {
        const categoryTitleMatches = category.title.toLowerCase().includes(lowerSearchTerm);

        const coursesMatchingSearch = category.courses.filter(course =>
          course.name.toLowerCase().includes(lowerSearchTerm)
        );

        if (categoryTitleMatches) {
          return {
            ...category,
            courses: category.courses 
          };
        } else if (coursesMatchingSearch.length > 0) {
          return {
            ...category,
            courses: coursesMatchingSearch
          };
        }
        return null; 
      })
      .filter((category): category is SyllabusCategory => category !== null);
  }, [searchTerm]);

  return (
    <div className="space-y-12">
      <section className="text-center py-8">
        <div className="overflow-hidden">
          <h1 className="text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3 animate-slide-in-from-bottom">
              <BookMarked className="h-10 w-10" />
              Course Syllabus
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Explore the detailed curriculum for our wide range of technology courses. Each syllabus outlines the topics covered, learning objectives, and expected outcomes.
        </p>
      </section>

      <section className="mb-8">
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by category or course name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border shadow-sm"
          />
        </div>
      </section>

      <section>
        {filteredSyllabusCategories.length > 0 ? (
          <Accordion type="single" collapsible className="w-full space-y-4">
            {filteredSyllabusCategories.map((category) => (
              <div key={category.id} className="bg-card p-4 sm:p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold text-primary mb-4">{category.title}</h2>
                {category.courses.map((course) => (
                  <AccordionItem key={course.id} value={course.id} className="border-b-0 mb-3 last:mb-0">
                    <AccordionTrigger className="text-lg font-medium hover:no-underline text-left bg-secondary/50 hover:bg-secondary/70 px-4 py-3 rounded-md transition-colors">
                      <div className="flex items-center gap-2">
                          <FileText className="h-5 w-5 text-accent" />
                          {course.name}
                      </div>
                      </AccordionTrigger>
                    <AccordionContent className="pt-4 px-4 text-muted-foreground">
                      <p className="mb-3 text-sm">{course.summary}</p>
                      <h4 className="font-semibold text-foreground mb-2">Key Topics Covered:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        {course.topics.map((topic, index) => (
                          <li key={index}>{topic}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </div>
            ))}
          </Accordion>
        ) : (
          <div className="text-center py-10">
            <p className="text-xl text-muted-foreground">No courses found matching your search criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
}
