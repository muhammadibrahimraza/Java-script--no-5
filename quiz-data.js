const quizzes = {
  html: {
    title: "HTML Quiz",
    questions: [
      { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language"], ans: 0 },
      { q: "Which tag is used for the largest heading?", options: ["<h6>", "<h1>", "<head>", "<header>"], ans: 1 },
      { q: "What is the correct HTML for a paragraph?", options: ["<p>", "<para>", "<paragraph>"], ans: 0 },
      { q: "Which attribute is used to define the inline style?", options: ["style", "class", "id"], ans: 0 },
      { q: "How many heading tags are there in HTML?", options: ["3", "5", "6", "7"], ans: 2 },
      { q: "<br> tag is used for?", options: ["Line break", "Bold text", "New paragraph"], ans: 0 },
      { q: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>"], ans: 1 },
      { q: "What is the correct way to comment in HTML?", options: ["// comment", "<!-- comment -->", "/* comment */"], ans: 1 },
      { q: "Which HTML tag is used for an unordered list?", options: ["<ol>", "<ul>", "<list>"], ans: 1 },
      { q: "The <title> tag must be inside which tag?", options: ["<body>", "<head>", "<html>"], ans: 1 }
    ]
  },

  css: {
    title: "CSS Quiz",
    questions: [
      { q: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"], ans: 1 },
      { q: "How do you change text color in CSS?", options: ["color", "text-color", "font-color"], ans: 0 },
      { q: "Which property is used to change the background color?", options: ["bgcolor", "background-color", "color"], ans: 1 },
      { q: "Which is the correct way to apply external CSS?", options: ["<style>", "<link rel='stylesheet'>", "<css>"], ans: 1 },
      { q: "What is the default display value of a <div>?", options: ["inline", "block", "flex"], ans: 1 },
      { q: "Which property controls the space inside an element?", options: ["margin", "padding", "border"], ans: 1 },
      { q: "How do you make text bold in CSS?", options: ["font-weight: bold", "text-bold: true", "bold: true"], ans: 0 },
      { q: "Which selector targets an element by ID?", options: [".id", "#id", "id"], ans: 1 },
      { q: "What does 'em' unit represent?", options: ["Pixels", "Relative to font-size", "Percentage"], ans: 1 },
      { q: "Which property is used for flexbox layout?", options: ["display: flex", "layout: flex", "flex: true"], ans: 0 }
    ]
  },

  javascript: {
    title: "JavaScript Quiz",
    questions: [
      { q: "Which keyword is used to declare a variable in modern JS?", options: ["var", "let", "const", "All of above"], ans: 3 },
      { q: "What does '===' mean?", options: ["Equal value", "Equal value and type", "Assignment"], ans: 1 },
      { q: "How do you write a comment in JavaScript?", options: ["<!-- -->", "//", "/* */", "Both // and /* */"], ans: 3 },
      { q: "Which method is used to display output in console?", options: ["alert()", "console.log()", "print()"], ans: 1 },
      { q: "What is the result of 2 + '2' in JS?", options: ["4", "22", "Error"], ans: 1 },
      { q: "Which function is used to convert string to number?", options: ["parseInt()", "toNumber()", "Number()"], ans: 0 },
      { q: "What does NaN mean?", options: ["Not a Number", "Null and None", "New Array Node"], ans: 0 },
      { q: "How do you create a function in JS?", options: ["function myFunc()", "def myFunc()", "create function"], ans: 0 },
      { q: "Which loop is best for iterating over arrays?", options: ["for", "while", "forEach", "All"], ans: 3 },
      { q: "What is the correct way to check if a variable is an array?", options: ["typeof", "Array.isArray()", "isArray()"], ans: 1 }
    ]
  }
};