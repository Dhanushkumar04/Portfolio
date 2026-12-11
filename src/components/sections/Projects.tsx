import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, Filter } from 'lucide-react';
import TiltCard from '@/components/ui/TiltCard';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      title: 'ResumePro — AI-Powered ATS Resume Builder & Analyzer',
      description: 'A full-stack, enterprise-grade ATS resume builder and analyzer engineered to maximize applicant tracking system compatibility. Features a real-time ATS scoring engine benchmarked against the Google X-Y-Z formula, automated PDF/DOCX parsing, section-by-section content optimization with one-click quantified rewrites, job description keyword gap matching, priority reordering, a live A4 template previewer, and a vector PDF/Word export engine.',
      image: '/projects/resumepro_image.png',
      tags: ['React', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'Tailwind CSS', 'PDFKit', 'Zustand'],
      category: 'Full-Stack & Web',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'CodeOrbit — Full-Stack Interactive Programming Education Platform',
      description: 'A production-minded, full-stack programming education and institutional learning platform built with Next.js 15 App Router, featuring a 10-language online compiler powered by Judge0 CE, an in-browser SQLite IDE, a multi-file HTML/CSS/JS playground with ZIP export, an interactive Python/JS execution visualizer, 100+ automated coding challenges, 15 guided projects with gamification and QR-coded PDF certificates, an AI Tutor, and multi-tenant RBAC.',
      image: '/projects/codeorbit_image.png',
      tags: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Monaco Editor', 'SQLite', 'Judge0 CE', 'Zustand', 'Zod', 'Gemini / OpenAI API'],
      category: 'Full-Stack & Web',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'PanoStudio — 360° Virtual Tour Authoring Studio',
      description: 'An independent Windows desktop application built to replicate Pano2VR-style virtual-tour authoring workflows, featuring a hardware-accelerated 360° equirectangular WebGL viewer with Three.js, interactive point/polygon/info hotspots, a visual drag-and-drop Skin Editor, a multi-level Floor Plan editor with live camera radar cones, a keyframe Animation Studio with WebM export, and a standalone HTML5 tour exporter.',
      image: '/projects/panostudio_image.png',
      tags: ['Electron', 'React', 'TypeScript', 'Three.js', 'WebGL', 'Zustand', 'Zod', 'Tailwind CSS', 'Sharp', 'Vite'],
      category: '3D, Desktop & UI/UX',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'DataVision AI — Automated Business Intelligence & Dashboard Generator',
      description: 'An enterprise-grade, 100% client-side Business Intelligence web application that transforms raw CSV and multi-sheet Excel files into interactive, cross-filtered executive dashboards. Engineered with an autonomous 11-step data pipeline featuring statistical schema profiling, a 0–100 data quality audit, 8 commercial BI themes, real-time cross-filtering across 6 dynamic SVG chart types, a Natural Language Query (NLQ) copilot, and Excel/PDF exporting.',
      image: '/projects/datavision_image.png',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'SheetJS', 'PapaParse'],
      category: 'Business Intelligence & Dashboards',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04/datavision-ai',
      featured: true,
    },
    {
      title: 'SEO Genius AI — AI-Powered SEO Auditing & Marketing Intelligence Platform',
      description: 'A modern, glassmorphic single-page application for digital agencies and SaaS teams, featuring a simulated real-time web crawler, interactive Core Web Vitals SVG gauges (LCP, CLS, FID, TTFB, FCP), side-by-side competitor gap analysis, a live content optimizer with readability and keyword density scoring, a keyword cluster planner, a multi-client agency dashboard, and an inline AI chat assistant.',
      image: '/projects/seo_image.png',
      tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Lucide React'],
      category: 'AI & Machine Learning',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'NutriFlow AI — AI-Powered Fitness & Nutrition Tracker',
      description: 'A full-stack, AI-driven health and wellness platform featuring an interactive metabolic dashboard, dynamic macronutrient and calorie tracking, optimistic UI syncing for instant step, hydration, and weight updates, automated walking workout synthesis, a daywise summary calendar, and a personalized AI Nutrition Coach powered by Google Gemini.',
      image: '/projects/nutriflow_image.png',
      tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Google Gemini AI'],
      category: 'AI & Machine Learning',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'WattWise India — Smart Electricity & Bill Estimator',
      description: 'A full-stack, interactive web application for Indian households to track appliance power consumption and forecast electricity bills, featuring a 3D smart meter visualization with Three.js, a 4-step appliance consumption wizard, a cumulative slab-based state tariff bill estimator, side-by-side efficiency & ROI payback comparisons, and Supabase authentication.',
      image: '/projects/wattwise_image.png',
      tags: ['React', 'Three.js', 'Recharts', 'Framer Motion', 'Supabase', 'Vite'],
      category: 'Full-Stack & Web',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'TravelMind AI (Lumina) — Luxury AI Travel Concierge Platform',
      description: 'A full-stack, luxury travel planning and booking platform featuring a dark-mode glassmorphic UI, an AI-powered trip planner and conversational concierge assistant, real-time OTP authentication with SMTP email and Twilio SMS verification, interactive flight seat selection and hotel booking flows, a live travel wallet, and weather-aware packing suggestions.',
      image: '/projects/travelmind_image.png',
      tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Django', 'Django REST Framework', 'JWT', 'SQLite'],
      category: 'Full-Stack & Web',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'Customer Shopping Behavior Analysis – Retail Customer Insights',
      description: 'An end-to-end retail analytics solution that processes and analyzes customer transaction data using Python, PostgreSQL, and Power BI. Features comprehensive data cleaning and EDA, customer segmentation, purchasing behavior analysis, product category performance, discount effectiveness evaluation, subscription retention insights, and an interactive Power BI dashboard.',
      image: '/projects/customer_shopping_behavior_image.png',
      tags: ['Python', 'Pandas', 'NumPy', 'PostgreSQL', 'SQL', 'Power BI', 'DAX'],
      category: 'Data Analytics & SQL',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'Apple Retail Sales Analysis – Advanced SQL & Business Intelligence',
      description: 'A comprehensive retail database analysis project built using PostgreSQL, analyzing over 1 million sales records across five interconnected datasets. Features relational database design with primary and foreign keys, complex multi-table JOINs, CTEs, subqueries, and Window Functions to investigate store performance, product category sales, revenue trends, and warranty claims.',
      image: '/projects/apple_retail_sales_image.png',
      tags: ['PostgreSQL', 'SQL', 'Advanced SQL', 'CTEs', 'Window Functions', 'Database Design'],
      category: 'Data Analytics & SQL',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'Walmart Sales Analysis – Retail Performance & Profitability Analytics',
      description: 'An end-to-end retail sales analytics project that integrates Python-based data preprocessing with PostgreSQL database analysis. Features automated data cleaning using Pandas, SQLAlchemy-based database ingestion, payment method analysis, branch performance evaluation, customer ratings, product category profitability, and year-over-year comparisons.',
      image: '/projects/walmart_image.png',
      tags: ['Python', 'Pandas', 'PostgreSQL', 'SQLAlchemy', 'SQL', 'NumPy'],
      category: 'Data Analytics & SQL',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'HR Analytics Dashboard – Workforce & Employee Insights',
      description: 'An interactive human resources analytics solution developed using Power BI and DAX to transform employee data into actionable workforce insights. Features employee demographics analysis, attrition analysis, job satisfaction tracking, promotion insights, KPI scorecards, interactive slicers, drill-through matrices, and employee risk heatmaps.',
      image: '/projects/hr_analysis_image.png',
      tags: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Data Visualization'],
      category: 'Business Intelligence & Dashboards',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'Wave Shoes Sales Analytics – Retail Sales & Profitability Dashboard',
      description: 'An interactive retail business intelligence dashboard developed using Google Looker Studio to analyze 7,830+ sales transactions, 24,000+ units sold, and ₹113.33M in revenue. Features calculated profitability metrics, revenue tracking, product and category analysis, geographical insights, interactive filters, and KPI scorecards.',
      image: '/projects/shoe_analysis.png',
      tags: ['Google Looker Studio', 'Data Analytics', 'Data Visualization', 'Calculated Fields', 'Business Intelligence'],
      category: 'Business Intelligence & Dashboards',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'Zepto E-Commerce Inventory & Pricing Analysis – SQL Data Analytics',
      description: 'An e-commerce inventory and pricing analytics project developed using PostgreSQL to investigate product-level pricing, stock availability, and revenue opportunities. Features SKU-level data cleaning, discount evaluation, revenue potential calculations, and identification of inventory anomalies and stockout risks using advanced SQL.',
      image: '/projects/zepto_image.png',
      tags: ['PostgreSQL', 'SQL', 'CTEs', 'Window Functions', 'Data Cleaning', 'Exploratory Data Analysis'],
      category: 'Data Analytics & SQL',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: false,
    },
    {
      title: 'Monday Coffee Sales & Market Analysis – Business Expansion Insights',
      description: 'A business intelligence project developed using PostgreSQL to analyze coffee sales, customer purchasing patterns, and geographical market performance. Features multi-table SQL JOINs, CTEs, Window Functions, city-wise revenue comparisons, and identification of expansion opportunities across Pune, Delhi, and Jaipur.',
      image: '/projects/monday_coffee_image.png',
      tags: ['PostgreSQL', 'SQL', 'Advanced SQL', 'CTEs', 'Window Functions', 'Business Analytics'],
      category: 'Data Analytics & SQL',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: false,
    },
    {
      title: 'Starbucks Beverage & Global Store Analytics – Power BI Dashboard',
      description: 'An interactive Power BI analytics solution combining Starbucks beverage nutritional information and global store distribution data. Features beverage comparisons across nutritional attributes, caffeine and protein analysis, global store distribution insights, Power Query transformations, DAX calculations, and interactive filters.',
      image: '/projects/starbucks_image.png',
      tags: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Data Visualization'],
      category: 'Business Intelligence & Dashboards',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: false,
    },
    {
      title: 'Netflix Data Analysis – Streaming Content Insights Using SQL',
      description: 'An exploratory data analytics project developed using PostgreSQL to investigate Netflix\'s global content library and streaming catalog trends. Features analysis of movies vs. TV shows, country-wise distribution, genre popularity, ratings, release-year trends, and keyword-based categorization through 16+ business-oriented SQL questions.',
      image: '/projects/netflix_image.png',
      tags: ['PostgreSQL', 'SQL', 'CTEs', 'Window Functions', 'Data Analysis'],
      category: 'Data Analytics & SQL',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: false,
    },
    {
      title: 'Spotify Data Analysis – Music Streaming Insights Using SQL',
      description: 'A SQL-based music data analytics project focused on exploring streaming-related data and extracting meaningful patterns through database queries. Uses PostgreSQL to investigate music data, perform analytical queries, identify trends, and derive insights from structured datasets.',
      image: '/projects/spotify_image.png',
      tags: ['PostgreSQL', 'SQL', 'Data Analysis', 'Database Queries'],
      category: 'Data Analytics & SQL',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: false,
    },
    {
      title: 'Student Course & Revenue Dashboard – Education Analytics',
      description: 'An interactive Power BI dashboard designed to explore student enrollment and course revenue performance. Focuses on educational data analysis, student and course-level performance, revenue tracking, KPI monitoring, and interactive business intelligence visualizations.',
      image: '/projects/student_course_revenue_image.png',
      tags: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Data Visualization'],
      category: 'Business Intelligence & Dashboards',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: false,
    },
    {
      title: 'Sales Insights & Performance Dashboard – Business Intelligence',
      description: 'A business intelligence dashboard developed using Power BI to analyze sales performance and transform business data into meaningful visual insights. Focuses on sales KPIs, revenue monitoring, performance comparisons, interactive reporting, and data visualization.',
      image: '/projects/sales_insights_performance_image.png',
      tags: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Business Intelligence'],
      category: 'Business Intelligence & Dashboards',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: false,
    },
    {
      title: 'Bus Booking & Reservation System',
      description: 'Developed a bus booking application with user authentication, PostgreSQL integration, and Row Level Security policies for protecting user-specific records.',
      image: '/projects/bus_booking.jpg',
      tags: ['React.js', 'Supabase', 'PostgreSQL'],
      category: 'Full-Stack & Web',
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'Topi Vappa Biryani - Premium Restaurant Website',
      description: 'A high-fidelity, interactive single-page application for a luxury restaurant, featuring a hardware-accelerated 3D serving cloche/pot lid epicenter with Three.js, responsive particle steam effects, GSAP scroll triggers, a real-time menu search/filter system, a custom cart dashboard, and dine-in reservation validation.',
      image: '/projects/topi_vappa.png',
      tags: ['Three.js', 'GSAP', 'JavaScript', 'HTML5/CSS3'],
      demoLink: 'https://restaurant-website-two-gray.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/restaurant_website',
      featured: true,
    },
    {
      title: '3DMania - Immersive Virtual Tours & Drone Showcase',
      description: 'An interactive React-based SPA built with React 19, Vite, React Router, Three.js (@react-three/fiber/@react-three/drei), and Framer Motion. Features a global 3D orbiting dodecahedron particle background, a programmatically synthesized 3D drone model, responsive services detail pages, and direct-action Google Street View integrations.',
      image: '/projects/3dmania.png',
      tags: ['React', 'Three.js', 'React Three Fiber', 'Framer Motion'],
      demoLink: 'https://3dmania.in/',
      githubLink: 'https://github.com/Dhanushkumar04/3dmania_project',
      featured: true,
    },
    {
      title: 'Taj Furniture - Luxury Showroom Platform',
      description: 'A hybrid SPA/MPA showroom platform designed with a dark, gold-accented "quiet luxury" aesthetic. Features an interactive 3D WebGL showroom system using OBJLoader and custom OrbitControls for realistic lighting, normal/roughness mapping material reflections, a state-driven local-storage cart system, and responsive layouts.',
      image: '/projects/taj_furniture.png',
      tags: ['Tailwind CSS', 'Three.js', 'WebGL', 'JavaScript'],
      demoLink: 'https://furniture-website-six-sooty.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/furniture_website',
      featured: true,
    },
    {
      title: 'Ajith Pyro Park — Premium Fireworks E-Commerce Platform',
      description: 'A feature-rich, high-performance single-page web application (SPA) designed for S. Ajith Pyro Park, a premium Sivakasi fireworks distributor. The application provides an engaging shopping experience, dynamic product filtering, seamless checkout, secure online payment options, and instant receipt generation.',
      image:'/projects/fireworks.png',
      tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'JavaScript', 'Razorpay', 'Vite'],
      demoLink: 'https://ajith-pyro-park-website.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/ajith_pyro_park_website',
      featured: true,
    },
    {
      title: 'MultiModel AI Hub – Unified Predictive Intelligence Center',
      description: 'A premium, unified AI model prediction dashboard hosting 7 specialized machine learning models (Heart Disease, Customer Segmentation, Loan Approval, News Title, YouTube Sentiment, Salary, and Timeseries Forecasting) in a single, high-performance web interface.',
      image: '/projects/data_forecasting.png',
      tags: ['Python', 'Scikit-learn', 'Flask', 'HTML/CSS', 'ML'],
      demoLink: 'https://multimodel-dashboard-ml.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/Multimodel_dashboard_ML',
      featured: true,
    },
    {
      title: 'Job Portal – Full-Stack Web Application',
      description: 'A comprehensive job portal built with Django and React, featuring user authentication, job listings, application tracking, and an admin dashboard for managing postings and users.',
      image: '/projects/job_portal_new.jpg',
      tags: ['Django', 'React', 'PostgreSQL', 'Tailwind CSS'],
      demoLink: 'https://jobportal-website-tau.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/jobportal_website',
    },
    {
      title: 'Gemini Clone - AI Chat Application',
      description: 'A React-based clone of Google\'s Gemini AI chat application, featuring natural language processing and seamless integration with the Gemini API.',
      image: '/projects/gemini_clone.png',
      tags: ['React', 'AI', 'API Integration'],
      demoLink: 'https://gemini-clone-lemon-one.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/Gemini_Clone_React',
    },
    {
      title: 'YouTube Clone – Video Streaming Platform',
      description: 'A React-based clone of YouTube, featuring video playback, search functionality, and a responsive UI.',
      image: '/projects/youtube_clone.png',
      tags: ['React', 'JavaScript', 'API Integration'],
      demoLink: 'https://dk-media.netlify.app/',
      githubLink: 'https://github.com/Dhanushkumar04/DKmedia_YoutubeClone',
    },
    {
      title: 'Golf Charity Platform – Subscription-Based Web Application',
      description: 'A subscription-based web application for a golf charity, built with Django and React. Features include user registration, subscription management, event listings, and a donation system.',
      image: '/projects/golf_platform.png',
      tags: ['Next.js', 'Stripe API', 'CSS','PostgreSQL','Supabase'],
      demoLink: 'https://golf-charity-subscription-platform-lilac.vercel.app/',
      githubLink: 'https://github.com/DigitalHeroes07/Golf_Charity_Subscription_Platform',
    },
    {
      title: 'Explainable Multi-Level Diabetes Prediction System – AI/ML Web Application',
      description: 'An AI/ML web application that predicts diabetes risk using a multi-level model. Built with Django and React, it provides users with personalized risk assessments and actionable insights based on their health data.',
      image: '/projects/diabetes_prediction.png',
      tags: ['Django', 'React', 'Machine Learning', 'XGBoost', 'SHAP'],
      demoLink: 'https://diabetes-prediction-system-topaz.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/diabetes_prediction_system',
    },
    {
      title: 'LearnHub – Mobile App UI/UX Design (Figma)',
      description: 'A mobile app UI/UX design for LearnHub, an online learning platform. Created using Figma, the design focuses on user-friendly navigation, engaging visuals, and a seamless learning experience.',
      image: '/projects/learnhub_design.png',
      tags: ['Figma', 'UI/UX Design', 'Mobile App'],
      demoLink: 'https://www.figma.com/design/mPtt8y4092NLARHVrr8z1b/First-App?node-id=0-1&t=JFaPBw26WXzsOYDp-1',
    },
    {
      title: 'E-Commerce Sales Dashboard – Data Visualization (Tableau)',
      description: 'A data visualization project using Tableau to create an interactive sales dashboard for an e-commerce company. The dashboard provides insights into sales performance, customer demographics, and product trends.',
      image: '/projects/sales_dashboard.png',
      tags: ['Tableau', 'Data Visualization', 'E-Commerce'],
      demoLink: 'https://public.tableau.com/app/profile/dhanush.kumar.s6833/viz/Sales_17760506447220/ECOMMERCESALES',
    },
    {
      title: 'E-Commerce Website',
      description: 'A feature-rich e-commerce platform built with Django and MySQL. Includes user authentication, cart management, and product favoriting.',
      image: '/projects/ecommerce_store.png',
      tags: ['Django', 'MySQL', 'Bootstrap', 'HTML/CSS'],
      demoLink: 'https://shopkart-ecommerce-eta.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/Shopkart_Ecommerce',
      featured: true,
    },
    {
      title: 'Movie Database App',
      description: 'A modern UI application using React and TMDB API to explore and search for movie details, ratings, and posters.',
      image: '/projects/movie_database.jpg',
      tags: ['React', 'Bootstrap', 'TMDB API'],
      demoLink: 'https://moviespot-webapp.netlify.app/',
      githubLink: 'https://github.com/Dhanushkumar04/movie_react',
      featured: true,
    },
    {
      title: 'Bookshop Management System',
      description: 'A complete website to manage book sales and inventory using Django, HTML, and CSS.',
      image: '/projects/bookshop_management.jpg',
      tags: ['Django', 'HTML', 'CSS'],
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: false,
    },
    {
      title: 'Hand Sign Detection Model',
      description: 'Real-time hand gesture recognition using YOLOv5 and OpenCV. Supports webcam-based live detection of signs like Hello, Thanks, Yes.',
      image: '/projects/hand_sign.png',
      tags: ['Python', 'YOLOv5', 'Computer Vision', 'AI'],
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04',
      featured: true,
    },
    {
      title: 'Chat App',
      description: 'A real-time chat application built with React for seamless messaging.',
      image: '/projects/chat_app.jpg',
      tags: ['React', 'JavaScript'],
      demoLink: 'https://sparkchat-web.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/sparkchat_chatapp',
      featured: false,
    },
    {
      title: 'Instagram Clone',
      description: 'Clone of Instagram UI showcasing posts, profiles, and interactions.',
      image: '/projects/instagram_clone.jpg',
      tags: ['React', 'JavaScript'],
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04/instagramClone_React',
      featured: false,
    },
    {
      title: 'YOLO Object Detection',
      description: 'Fork of the YOLO object detection framework for real-time recognition.',
      image: '/projects/yolo_detection.jpg',
      tags: ['C', 'YOLO', 'Darknet'],
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04/object_detection_yolo',
      featured: false,
    },
    {
      title: 'Heart Disease Prediction Model',
      description: 'Developed an ML model using Logistic Regression on the UCI Heart Disease Dataset to predict heart disease based on medical attributes with 85% accuracy.',
      image: '/projects/heart_disease.jpg',
      tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Logistic Regression', 'ML'],
      demoLink: 'https://heart-disease-prediction-ml-one.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/HeartDiseasePrediction_ML',
      featured: true,
    },
    {
      title: 'Salary Prediction Model',
      description: 'Built and deployed a Linear Regression model to predict salaries based on years of experience. Deployed using a serialized model with API testing via Postman.',
      image: '/projects/salary_prediction.png',
      tags: ['Python', 'Scikit-learn', 'Linear Regression', 'ML', 'API'],
      demoLink: 'https://salary-prediction-ml.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/salaryPrediction_ML',
      featured: false,
    },
    {
      title: 'Loan Risk Prediction',
      description: 'Developed a Random Forest ML model to predict loan approval based on financial and demographic features. Achieved 98% accuracy and deployed with model.pkl for real-time predictions via Postman.',
      image: '/projects/loan_risk.png',
      tags: ['Python', 'Scikit-learn', 'Random Forest', 'ML', 'EDA','ML'],
      demoLink: 'https://loan-risk-prediction-ml.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/loanRiskRediction_ML',
      featured: false,
    },
    {
      title: 'YouTube Comments Sentiment Analysis',
      description: 'Built an NLP model using SVM to classify 18k+ YouTube comments into Positive, Neutral, and Negative sentiments. Used TF-IDF for feature extraction, achieved balanced accuracy, and visualized sentiment trends with keyword insights.',
      image: '/projects/nlp_sentiment.png',
      tags: ['Python', 'NLP', 'SVM', 'TF-IDF', 'Scikit-learn','ML'],
      demoLink: 'https://youtube-sentiment-analysis-ml.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/YoutubeSentimentAnalysis_ML',
      featured: false,
    },
    {
      title: 'News Title Classification Model',
      description: 'Developed an NLP-based text classification model using Logistic Regression to categorize news article titles into Politics, Business, Sports, Health, and Entertainment. Applied TF-IDF vectorization, Label Encoding, and scikit-learn pipeline for preprocessing and training.',
      image: '/projects/news_classification.png',
      tags: ['Python', 'NLP', 'Logistic Regression', 'TF-IDF', 'Scikit-learn','ML'],
      demoLink: 'https://news-title-classification-ml.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/NewsTitleClassification_ML',
      featured: false,
    },
    {
      title: 'Customer Segmentation Model',
      description: 'Built a customer segmentation system using K-Means Clustering to group users by gender, age, income, and spending score. Enabled targeted marketing by identifying Low Spenders and High Spenders, with insights visualized through PCA scatter plots and distribution charts.',
      image: '/projects/customer_segmentation.png',
      tags: ['Python', 'K-Means', 'Machine Learning', 'Pandas', 'Matplotlib','ML'],
      demoLink: 'https://customer-segmentation-ml-iota.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/CustomerSegmentation_ML',
      featured: false,
    },
    {
      title: 'Personality Prediction Model',
      description: 'Developed a personality classification system using behavioral trait data (600k+ entries) to predict Introvert, Ambivert, or Extrovert. Built an MLP model with TensorFlow/Keras, applied PCA for visualization, and achieved reliable accuracy with EarlyStopping.',
      image: '/projects/personality_prediction.png',
      tags: ['Python', 'TensorFlow', 'Keras', 'MLP', 'Pandas', 'Scikit-learn','ML'],
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04/Personality_Prediction',
      featured: false,
    },
    {
      title: 'Credit Card Fraud Detection',
      description: 'Built an anomaly detection model using Autoencoders to identify fraudulent credit card transactions. Trained on normal data, used reconstruction error as anomaly score, and achieved ~97% accuracy with strong AUC-ROC performance.',
      image: '/projects/credit_card_fraud.png',
      tags: ['Python', 'TensorFlow', 'Keras', 'Autoencoder', 'Scikit-learn','ML'],
      demoLink: '#',
      githubLink: 'https://github.com/Dhanushkumar04/CreditCard_Fraud_Detection',
      featured: false,
    },
    {
      title: 'Time Series Forecasting',
      description: 'Developed a SARIMAX-based forecasting model with exogenous features to predict future values up to 2025. Achieved low error (1.59% relative RMSE) with strong handling of seasonality and trends for reliable future predictions.',
      image: '/projects/time_series_forecasting.svg',
      tags: ['Python', 'SARIMAX', 'Time Series', 'Statsmodels','ML'],
      demoLink: 'https://timeseries-forecasting-ml.vercel.app/',
      githubLink: 'https://github.com/Dhanushkumar04/TimeseriesForecasting_ML',
      featured: false,
    },
  ];

  const filters = [
    'All',
    'Full-Stack & Web',
    'AI & Machine Learning',
    'Data Analytics & SQL',
    'Business Intelligence & Dashboards',
    '3D, Desktop & UI/UX',
  ];

  const getProjectCategory = (project: { category?: string; tags: string[] }) => {
    if (project.category) return project.category;
    if (project.tags.some((t) => ['ML', 'AI', 'Machine Learning', 'XGBoost', 'SHAP'].includes(t))) {
      return 'AI & Machine Learning';
    }
    if (project.tags.some((t) => ['Three.js', 'WebGL', 'Figma', 'UI/UX Design'].includes(t))) {
      return '3D, Desktop & UI/UX';
    }
    if (project.tags.some((t) => ['Tableau', 'Power BI', 'Data Visualization'].includes(t))) {
      return 'Business Intelligence & Dashboards';
    }
    return 'Full-Stack & Web';
  };

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => getProjectCategory(project) === activeFilter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-background">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-lines opacity-[0.02] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/5 to-background pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient pb-3">
              Projects
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Some of my recent work and projects
            </p>
          </motion.div>

          {/* Filter Pills with layout animations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mb-16 relative z-20"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 relative border ${
                  activeFilter === filter
                    ? 'border-portfolio-purple/50 bg-portfolio-purple/10 text-white shadow-[0_0_25px_rgba(139,92,246,0.25)]'
                    : 'border-white/5 bg-white/[0.02] text-muted-foreground hover:text-white hover:border-white/15 hover:bg-white/[0.05]'
                }`}
              >
                {activeFilter === filter && (
                  <motion.div
                    layoutId="activeFilterPill"
                    className="absolute inset-0 rounded-full bg-portfolio-purple/10 -z-10"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
                {filter}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid with fluid layout transition */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
                  className="h-full"
                >
                  <TiltCard className="h-full flex flex-col justify-between p-6 border-white/5 hover:border-portfolio-purple/35 transition-all duration-300">
                    <div>
                      {project.featured && (
                        <div className="absolute top-4 right-4 z-20">
                          <span className="bg-gradient-to-r from-portfolio-purple to-portfolio-pink px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest text-white shadow-md">
                            Featured
                          </span>
                        </div>
                      )}

                      {/* Premium Graphic Card */}
                      <div className="w-full h-48 bg-[#050b18]/60 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden border border-white/5 group-hover:scale-[1.02] transition-transform duration-300 p-2">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-contain select-none transition-transform duration-500 group-hover:scale-[1.03]"
                          onError={(e) => {
                            e.currentTarget.src = '/placeholder.svg';
                          }}
                        />
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white group-hover:text-portfolio-purple-light transition-colors leading-tight">
                          {project.title}
                        </h3>

                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 bg-white/[0.03] border border-white/5 text-portfolio-cyan-light rounded-md text-xs font-semibold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex gap-4 pt-2 border-t border-white/5">
                        <a
                          href={project.demoLink}
                          target={project.demoLink && project.demoLink !== '#' ? '_blank' : undefined}
                          rel={project.demoLink && project.demoLink !== '#' ? 'noopener noreferrer' : undefined}
                          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-portfolio-cyan hover:text-portfolio-cyan-light transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Demo
                        </a>
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-white transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
