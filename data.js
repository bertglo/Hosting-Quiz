// Questions Array
const quiz = [
  {
    id: "siteType",
    text: "What are you building?",
    options: ["Blog or Personal", "Business", "Online store", "Portfolio", "Not sure"]
  },
  {
    id: "traffic",
    text: "How much traffic do you expect at the start?",
    options: ["Just starting out", "Hundreds per month", "Thousands per month", "Not sure"]
  },
  {
    id: "technical",
    text: "How comfortable are you with technical setup?",
    options: ["Beginner", "Some experience", "Technical"]
  },
  {
    id: "wordpress",
    text: "Will you be using WordPress?",
    options: ["Yes", "No", "Not sure"]
  },
  {
    id: "support",
    text: "How important is customer support to you?",
    options: ["Very important", "Nice to have", "Not important"]
  },
  {
    id: "priority",
    text: "What matters most to you right now?",
    options: ["Cost", "Ease of use", "Performance"]
  }
];

// Result explanations
const explanations = {
  "Shared Hosting": "Shared hosting is beginner-friendly, affordable, and ideal for blogs and small sites. It has limits, so you may need to upgrade as your site grows.",
  "Managed WordPress Hosting": "Managed WordPress hosting makes WordPress easy. Updates, security, and performance are handled for you, perfect for beginners wanting convenience.",
  "VPS / Cloud Hosting": "VPS or cloud hosting is more powerful and flexible, suited for growing sites or higher traffic. It may require some technical knowledge."
};

// Example providers
const providers = {
  "Shared Hosting": ["EZHostCloud ", "BlueHost", "HostC"],
  "Managed WordPress Hosting": ["EZHostCloud", "Hostinger"],
  "VPS / Cloud Hosting": ["EZHostCloud", "Contabo"]
};

