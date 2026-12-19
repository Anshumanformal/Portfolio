/*
 * Portfolio content — the single place to edit the site.
 * index.html + main.js render every section from this object, so adding a
 * project, role, skill or certification only needs a change here.
 */
window.PORTFOLIO = {
  name: "Anshuman Ranjan",
  firstName: "Anshuman",
  photo: "assets/img/me.jpg",
  taglines: [
    { lead: "I'm a passionate", highlight: "Computer Science Enthusiast" },
    { lead: "I'm interested in", highlight: "Software Development & Backend Development" }
  ],
  headline: "Web & Software development Enthusiast",
  objective:
    "To secure a challenging position where I can effectively contribute my skills, and innovative ideas to gain knowledge in the work- oriented environment and to devote my energy to perform my best at all time and grow better.",
  bio:
    "I love to work hard as well as face new challenges. I am curious and a bit of unconventional. I try to reconfigure options and ideas in different ways. When I am not working proactively, I ponder about the anatomy of the universe, or work on solving social problems.",

  details: [
    { key: "university", label: "University", value: "University of Petroleum and Energy Studies(UPES) Dehradun" },
    { key: "degree", label: "Degree", value: "B.Tech (CSE) with specialization in E-Commerce, Retail and Automation" },
    { key: "city", label: "City", value: "Delhi/NCR" },
    { key: "dob", label: "Date of Birth", value: "15th January, 1999" },
    { key: "phone", label: "Contact Number", value: "+91 8789180090", href: "tel:+918789180090" },
    { key: "email", label: "Email", value: "anshumanformal@gmail.com", href: "mailto:anshumanformal@gmail.com" }
  ],

  contact: {
    address: "Delhi/NCR",
    email: "anshumanformal@gmail.com",
    phone: "+91 8789180090",
    phoneHref: "tel:+918789180090"
  },

  links: {
    resume: "https://drive.google.com/file/d/1NN7pbrJF1WnHLVam-YwVShDJbgA2lYb1/view?usp=sharing",
    github: "https://github.com/Anshumanformal",
    linkedin: "https://www.linkedin.com/in/anshuman-ranjan-formal"
  },

  socials: [
    { id: "github", label: "GitHub", title: "Github profile", url: "https://github.com/Anshumanformal" },
    { id: "linkedin", label: "LinkedIn", title: "LinkedIn profile", url: "https://www.linkedin.com/in/anshuman-ranjan-formal" },
    { id: "gitzilla", label: "Gitzilla", title: "Gitzilla-Github repo visualizer", url: "https://gitzilla.netlify.app/users/Anshumanformal" },
    { id: "aboutme", label: "About.me", title: "About.me", url: "https://about.me/anshumanranjan/getstarted" }
  ],

  experience: [
    { company: "Ernst & Young India", role: "Fullstack Software Engineer (MERN Stack)", current: true },
    {
      company: "Celebal Technologies Pvt. Ltd.",
      role: "Microsoft Teams Chatbot Developer using NodeJS",
      doc: { label: "Experience Letter", url: "https://drive.google.com/file/d/1jUCQRFe8FzDewvcjbhiEniFSwcWoYOAI/view?usp=sharing" }
    },
    { company: "ClickLabs(JungleWorks)", role: "NodeJS internship" },
    {
      company: "Apptunix",
      role: "NodeJS internship",
      doc: { label: "Internship Certificate", url: "https://drive.google.com/file/d/1DMqQ_g3-a6MdUJ_Hz_R9O20SJrJYtGjK/view?usp=sharing" }
    },
    {
      company: "Peacock Solar",
      role: "Data Analytics internship",
      doc: { label: "Internship Certificate", url: "https://drive.google.com/file/d/1HoexGqdqsLjQK9V8b7LRUB1OlAUG7yBo/view?usp=sharing" }
    },
    {
      company: "IBM(Jamura Robotics)",
      role: "ReactJS internship",
      doc: { label: "Internship Certificate", url: "https://drive.google.com/file/d/1_OJkXGuwB9avEZJq5H5ISQdisUYrm3xT/view?usp=sharing" }
    }
  ],

  statsIntro: "Some stats related to my experience and projects.",
  stats: [
    { value: 10, suffix: "+", label: "Projects" },
    { value: 1, suffix: "k+", label: "Programs" },
    { value: 10, suffix: "+", label: "Organizations worked with" },
    { value: 10, suffix: "k+", label: "Lines of Code" }
  ],

  skillGroups: ["Languages & Web", "Backend", "Databases", "Cloud & DevOps", "Tools"],
  skills: [
    { name: "C & C++", level: 70, group: "Languages & Web" },
    { name: "Data Structures & Algorithms", level: 55, group: "Languages & Web" },
    { name: "JavaScript", level: 60, group: "Languages & Web" },
    { name: "NodeJs", level: 70, group: "Backend" },
    { name: "ExpressJS & Restify", level: 70, group: "Backend" },
    { name: "HTML & CSS", level: 65, group: "Languages & Web" },
    { name: "ReactJS", level: 40, group: "Languages & Web" },
    { name: "Python", level: 80, group: "Languages & Web" },
    { name: "Tkinter & Django", level: 60, group: "Backend" },
    { name: "Git & GitHub", level: 80, group: "Tools" },
    { name: "Bitbucket", level: 50, group: "Tools" },
    { name: "Deployment(Heroku/Netlify)", level: 80, group: "Cloud & DevOps" },
    { name: "Azure DevOps", level: 70, group: "Cloud & DevOps" },
    { name: "Cosmos DB", level: 30, group: "Databases" },
    { name: "GraphQL", level: 20, group: "Backend" },
    { name: "Messaging queue(RabbitMQ)", level: 30, group: "Backend" },
    { name: "Basic of AWS", level: 40, group: "Cloud & DevOps" },
    { name: "Docker", level: 40, group: "Cloud & DevOps" },
    { name: "Kubernetes", level: 20, group: "Cloud & DevOps" },
    { name: "Microsoft Bot Framework", level: 50, group: "Backend" },
    { name: "MySQL & Sequelize", level: 70, group: "Databases" },
    { name: "MongoDB & Mongoose", level: 70, group: "Databases" },
    { name: "Oracle DB", level: 50, group: "Databases" },
    { name: "PostgreSQL", level: 70, group: "Databases" },
    { name: "Redis", level: 60, group: "Databases" },
    { name: "Tableau", level: 40, group: "Tools" },
    { name: "MS Office", level: 50, group: "Tools" }
  ],

  certifications: [
    { title: "Server side Development with NodeJS, Express and MongoDB", url: "https://drive.google.com/file/d/1ib4dktJqyQGzeCxKoRFEEpKrSoGEoJXn/view?usp=sharing" },
    { title: "Self Awareness and the Effective Leader by Rice University", url: "https://www.coursera.org/account/accomplishments/certificate/JM6B8P83EF8X" },
    { title: "EF SET Standard English Proficiency Test", url: "https://www.efset.org/cert/J6k4Nh" },
    { title: "Udemy certified Jira - for beginners", url: "http://ude.my/UC-X6MFBPYW" },
    { title: "Personality Enhancement Programme by Dale Carnegie" }
  ],

  interests: [
    { name: "Coding", icon: "code", color: "#ffbb2c" },
    { name: "Web Development", icon: "globe", color: "#5578ff" },
    { name: "Databases", icon: "database", color: "#47aeff" },
    { name: "ML & AI", icon: "bulb", color: "#e361ff" },
    { name: "Working Out", icon: "dumbbell", color: "#e80368" },
    { name: "Problem Solving", icon: "puzzle", color: "#ffa76e" },
    { name: "Adventure Tour", icon: "mountain", color: "#11dbcf" },
    { name: "Listening Music", icon: "music", color: "#b20969" },
    { name: "Learning About New Technology", icon: "sparkles", color: "#29cc61" }
  ],

  projects: [
    {
      title: "Expense Management Application App",
      period: "06/2023 - 10/2023",
      icon: "https://cdn-icons-png.flaticon.com/64/10243/10243547.png",
      links: [
        { label: "Github Repo", url: "https://github.com/Anshumanformal/expense-management-app" },
        { label: "Live URL", url: "https://tasty-scrubs-bat.cyclic.app/" }
      ],
      points: [
        "This is an expense management application built using MERN Stack.",
        "User can add income or expenses as amount type.",
        "User can view analytics of the income and expenses.",
        "User can filter from the given frequencies."
      ],
      tech: ["ReactJS", "NodeJS", "MongoDB", "ExpressJS"]
    },
    {
      title: "Todo List App",
      period: "02/2023 - 02/2023",
      icon: "https://cdn-icons-png.flaticon.com/64/2490/2490402.png",
      links: [
        { label: "Github Repo", url: "https://github.com/Anshumanformal/Todo-list-application" },
        { label: "Live URL", url: "https://anshumanformal.github.io/Todo-list-application/" }
      ],
      points: [
        "This is a todo list application built using ReactJS.",
        "User can create activity, delete activity and/or remove all activities at once.",
        "For styling, react-bootstrap package is used.",
        "For fonts, fontawesome library is used."
      ],
      tech: ["ReactJS", "fontawesome library", "react-bootstrap", "gh-pages(for deployment)"]
    },
    {
      title: "Telegram Bot",
      period: "12/2022 - 12/2022",
      icon: "https://img.icons8.com/color/64/telegram-app--v2.png",
      links: [
        { label: "Github Repo", url: "https://github.com/Anshumanformal/Anshu_4_bot" },
        { label: "Live URL", url: "https://web.telegram.org/k/#@Anshu_4_bot" }
      ],
      points: [
        "This telegram bot can be used to fetch latest hashnode posts, echo anything to the user etc.",
        "This bot is created for practice purposes.",
        {
          text: "Further use cases where this bot can be used:-",
          sub: ["Get weather info", "Get random memes", "Get latest movies info ... and many more"]
        }
      ],
      tech: ["NodeJS", "Telegram API", "HashNode's GraphQL API", "Netlify(for deployment and serverless functions)"]
    },
    {
      title: "Uber Web App",
      period: "10/2022 - 10/2022",
      icon: "https://img.icons8.com/color/64/uber-app.png",
      links: [
        { label: "Github Repo", url: "https://github.com/Anshumanformal/UberWebApp" },
        { label: "Live URL", url: "https://anshumanformal.github.io/UberWebApp/" }
      ],
      points: [
        "In this uber web app clone, user can register as a customer or a driver",
        "User and Driver can book,cancel,update and complete a ride.",
        "User can view ride status by booking id."
      ],
      tech: ["NodeJS", "MySQL", "HTML"]
    },
    {
      title: "wishythewisher-Anniversary wishing app",
      period: "03/2022 - 03/2022",
      icon: "https://img.icons8.com/cute-clipart/64/000000/confetti.png",
      links: [{ label: "Github Repo", url: "https://wishy-the-wisher.herokuapp.com/" }],
      points: [
        "Here, I have created a NodeJS application, which can be used to send custom emails on specified events.",
        "According to the requirements, the user can add as many events to wish to and as many people to remind to.",
        "This is a boilerplate code which can also be used for creating reminders as well."
      ],
      tech: ["NodeJS"]
    },
    {
      title: "E-Commerce shopping cart",
      period: "12/2021 - 01/2022",
      icon: "https://img.icons8.com/external-smashingstocks-circular-smashing-stocks/65/000000/external-shopping-cart-shopping-and-commerce-activities-smashingstocks-circular-smashing-stocks.png",
      links: [{ label: "Github Repo", url: "https://github.com/Anshumanformal/ecommerce-web-app" }],
      points: [
        "This is an e-commerce web application shopping cart backend.",
        "This backend application includes functionalities like user panel, admin panel, authentication, payment checkout.",
        "User and Admin consist of sign up and sign in along with their respective CRUD operations.",
        "The Product and Cart CRUD implements the functionality of Add to cart and checkout."
      ],
      tech: ["NodeJS", "ExpressJS", "MongoDB", "Stripe(for Payments)"]
    },
    {
      title: "EKAA Chatbot",
      period: "09/2021 - 04/2022",
      company: true,
      icon: "https://img.icons8.com/arcade/64/bot.png",
      links: [{ label: "Product URL", url: "https://celebaltech.com/ekaa-chatbot" }],
      points: [
        "This is an AI powered chatbot.",
        "This application has been designed to work like Ticket Management System for HR tasks, general user queries and IT assets.",
        "It consists of roles such as User, Agent, Manager and Admin along with their respective CRUD operations.",
        "For AI language understanding, LUIS was used."
      ],
      tech: ["NodeJS", "Restify", "MySQL(Sequelize)", "ReactJS(for frontend Task Modules)", "LUIS framework", "Microsoft Azure"]
    },
    {
      title: "Dating Application",
      period: "04/2021 - 07/2021",
      company: true,
      icon: "https://img.icons8.com/external-wanicon-flat-wanicon/64/000000/external-dating-valentines-day-wanicon-flat-wanicon.png",
      links: [],
      points: [
        "Implemented NodeJS backend for user application and admin panel.",
        "Utilised MongoDB for implementing fast, scalable and maintainable NoSQL database.",
        "Implemented functionalities like Gift cards, Subscriptions, Time slots, Promocodes.",
        "Used automation(through cron jobs) to give users credits on a timely basis.",
        "Performed video call functionality through socket.IO and openTok."
      ],
      tech: ["NodeJS", "ExpressJS", "MongoDB"]
    },
    {
      title: "Image Processing Using command line",
      period: "05/2021 - 05/2021",
      company: true,
      icon: "https://img.icons8.com/external-itim2101-flat-itim2101/64/000000/external-image-processing-smartphone-application-itim2101-flat-itim2101.png",
      links: [],
      points: [
        "Used command line to improve image quality by 60% of chess-score sheet images present in tabular format.",
        "Enhanced contrast, white balance, sharpness and gamma level.",
        "Used ImageMagick for execution.",
        "Used AWS textract with NodeJS to perform OCR(Optical Character Recognition)."
      ],
      tech: ["NodeJS", "AWS Textract", "ImageMagick", "MongoDB", "ExpressJS"]
    },
    {
      title: "On Demand Service Application",
      period: "03/2021 - 04/2021",
      company: true,
      icon: "https://img.icons8.com/color/48/000000/food-truck.png",
      links: [],
      points: [
        "Implemented NodeJS backend for user application, food truck owners, vendors and admin panel.",
        "Utilised MongoDB for implementing fast, scalable and maintainable NoSQL database.",
        "Used MVC architecture for software development."
      ],
      tech: ["NodeJS", "ExpressJS", "MongoDB", "Stripe(for Payments)"]
    },
    {
      title: "File upload implementation using multer in NodeJS",
      period: "01/2022 - 01/2022",
      icon: "https://img.icons8.com/external-xnimrodx-lineal-color-xnimrodx/64/000000/external-upload-web-hosting-xnimrodx-lineal-color-xnimrodx.png",
      links: [{ label: "Github Repo", url: "https://github.com/Anshumanformal/File-upload-implementation-using-Multer-in-NodeJS" }],
      points: [
        "Here, I have created an express application, which can be used to upload files to the server.",
        "Depending upon the requirements, we can configure route to upload single or multiple media files at the same time.",
        "This is a boilerplate code which can be integrated into any existing NodeJS application."
      ],
      tech: ["NodeJS", "ExpressJS"]
    },
    {
      title: "Cloud application for hospital bill payment",
      period: "08/2020 - 12/2020",
      company: true,
      icon: "https://img.icons8.com/bubbles/64/hospital.png",
      links: [],
      context: "Many patients can't afford hospital bills, which can affect their treatment.",
      points: [
        "This cloud application would be the link between Micro Finance Companies (MFCs) and the hospitals.",
        "At the time of payment, the bills will be paid by the MFCs and the amount will be created as a loan in the patient's bank account.",
        "Afterwards, the patient has time to pay back the bill as per bank norms."
      ],
      tech: ["ReactJS", "NodeJS", "MySQL"]
    },
    {
      title: "Python Tkinter Gui Program",
      period: "05/2018 - 05/2018",
      icon: "https://img.icons8.com/external-flaticons-lineal-color-flat-icons/64/000000/external-python-mobile-app-development-flaticons-lineal-color-flat-icons-3.png",
      links: [{ label: "Github Repo", url: "https://github.com/Anshumanformal/Python-Tkinter-resume-program" }],
      points: [
        "Created a graphical user interface in Python.",
        "It lets users view my portfolio with help of a native software application."
      ],
      tech: ["Python(Tkinter)"]
    },
    {
      title: "Mini Restaurant management system",
      period: "12/2019 - 12/2019",
      icon: "https://img.icons8.com/external-flaticons-lineal-color-flat-icons/64/external-restaurant-street-food-flaticons-lineal-color-flat-icons.png",
      links: [{ label: "Github Repo", url: "https://github.com/Anshumanformal/Python_Scripts/tree/master/Python_database_assignment_using_MySQL" }],
      points: [
        "Created a menu driven restaurant management system in Python.",
        "Here add, update, delete and read operations are performed on restaurant database."
      ],
      tech: ["Python", "SQLite3"]
    }
  ]
};
