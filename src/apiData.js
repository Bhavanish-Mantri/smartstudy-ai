export const knowledgeBase = {
  "javascript": {
    topic: "JavaScript",
    explanation: "JavaScript is a versatile, high-level programming language primarily used for building interactive web pages. It is an essential technology of the World Wide Web, alongside HTML and CSS. JavaScript allows developers to implement complex features like dynamic content updates, interactive maps, and animated graphics.",
    keyPoints: [
      "Core technology of the web alongside HTML and CSS",
      "Executes directly in the web browser (Client-side)",
      "Can also run on the server side using Node.js",
      "Supports dynamic typing and first-class functions",
      "Used for creating interactive features like animations and async requests"
    ],
    quiz: [
      { 
        question: "What is JavaScript primarily used for?", 
        options: ["Database management", "Styling web pages", "Making web pages interactive", "Operating systems"], 
        answer: "Making web pages interactive" 
      },
      { 
        question: "Which of these is not a JavaScript data type?", 
        options: ["String", "Boolean", "Float", "Undefined"], 
        answer: "Float" 
      },
      { 
        question: "What does DOM stand for?", 
        options: ["Document Object Model", "Data Object Model", "Document Oriented Model", "Display Object Management"], 
        answer: "Document Object Model" 
      }
    ]
  },
  "react": {
    topic: "React",
    explanation: "React is a powerful open-source front-end library maintained by Meta, used for building user interfaces based on components. It allows developers to create reusable UI pieces that efficiently update and render when data changes, using a Virtual DOM to optimize performance for single-page applications.",
    keyPoints: [
      "Component-based architecture builds reusable UI pieces",
      "Utilizes a Virtual DOM to improve rendering performance",
      "Maintained by Facebook (Meta) and a large community",
      "Uses JSX, a syntax extension combining JavaScript and HTML",
      "Follows a unidirectional data flow for predictable state management"
    ],
    quiz: [
      { 
        question: "What company maintains React?", 
        options: ["Google", "Microsoft", "Meta", "Amazon"], 
        answer: "Meta" 
      },
      { 
        question: "What syntax does React mainly use?", 
        options: ["TypeScript", "JSX", "HTML", "Handlebars"], 
        answer: "JSX" 
      },
      { 
        question: "What concept does React use to improve performance?", 
        options: ["Real DOM", "Virtual DOM", "Shadow DOM", "Server-Side Rendering"], 
        answer: "Virtual DOM" 
      }
    ]
  },
  "machine learning": {
    topic: "Machine Learning",
    explanation: "Machine Learning is a subset of artificial intelligence that involves training algorithms to recognize patterns in data and make predictions without explicit programming. It relies on mathematical models built directly from historical data to continuously learn, adapt, and improve system performance over time.",
    keyPoints: [
      "A core branch of Artificial Intelligence (AI)",
      "Systems learn from data instead of explicit human-coded rules",
      "Includes Supervised, Unsupervised, and Reinforcement learning modes",
      "Requires large amounts of quality training data to spot patterns",
      "Powers modern tools like personal assistants, translation, and recommendations"
    ],
    quiz: [
      { 
        question: "Which of the following is a type of Machine Learning?", 
        options: ["Supervised Learning", "Linear Learning", "Abstract Learning", "Hard Learning"], 
        answer: "Supervised Learning" 
      },
      { 
        question: "What does a machine learning model heavily rely on to 'learn'?", 
        options: ["A powerful GPU", "Internet stability", "Training data", "Explicit logical rules"], 
        answer: "Training data" 
      },
      { 
        question: "Which field is Machine Learning a subset of?", 
        options: ["Data Visualization", "Artificial Intelligence", "Web Development", "Blockchain"], 
        answer: "Artificial Intelligence" 
      }
    ]
  }
};

export const simulateAI = async (query) => {
  return new Promise((resolve) => {
    // Artificial delay to simulate AI thinking
    setTimeout(() => {
      const normalizedQuery = query.toLowerCase().trim();
      const match = knowledgeBase[normalizedQuery];
      
      if (match) {
        resolve({ success: true, data: match });
      } else {
        resolve({ success: false, message: "Topic not found. Try JavaScript, React, or Machine Learning." });
      }
    }, 1500); // 1.5 seconds loading
  });
};
