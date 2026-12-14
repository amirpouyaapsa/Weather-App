# Weather App · Karyar Project · [README_FA](README_FA.md)

## Live Demo

**[View the Demo Website](https://amirpouyaapsa.github.io/weather-app/)**

Click the link above to explore the live version of the project.

# Weather App

A simple weather application built with HTML, CSS, and JavaScript. This project is part of my JavaScript learning journey, where I practice web development concepts and document what I learn week by week.

## Project Overview

Weather App is a simple interface designed to display weather information, including:

- City name
- Current temperature
- Weather condition
- Minimum temperature
- Maximum temperature

The project currently uses static JavaScript data to display weather information. It will be developed further as I learn new JavaScript concepts.

## Project Structure

```text
weather-app/
│
├── css/
│   ├── reset.css
│   ├── style_index.css
│   └── style_learning.css
│
├── font/
│   └── Vazirmatn[wght].woff2
│
├── js/
│   └── app.js
│
├── pic/
│   ├── 01_location.svg
│   ├── 02_location_blue.svg
│   ├── 03_Sun_cloud_angled_rain_optimized.svg
│   ├── 04_calender.svg
│   ├── 05_Cloud_3_zap_optimized.svg
│   ├── 06_Cloud_angled_rain_optimized.svg
│   ├── 07_Cloud_little_rain_optimized.svg
│   ├── 08_Cloud_mid_rain_optimized.svg
│   ├── 09_Sun_cloud_hailstone_optimized.svg
│   ├── 10_Sun_cloud_mid_rain_optimized.svg
│   └── 11_header_learning.jpeg
│
├── index.html
├── learning.html
├── week00.html
├── week01.html
├── week02.html
├── week03.html
├── LICENSE
├── README_FA.md
└── README.md
```

## Technologies Used

- **HTML5:** Structuring the application and learning journal pages.
- **CSS3:** Styling, layout, Flexbox, CSS variables, and visual design.
- **JavaScript:** Working with variables, objects, arrays, functions, loops, DOM manipulation, events, asynchronous programming, API requests, and error handling.
- **Vazirmatn:** A local Persian typeface used for typography.
- **SVG:** Scalable vector graphics for weather and location icons.
- **Git & GitHub:** Version control and project management.

## Features

- Simple and clean user interface.
- Persian language support and right-to-left layout.
- Local Vazirmatn font integration.
- Separate CSS files for the main application and learning journal.
- JavaScript-based rendering of weather information.
- A dedicated learning journal with separate pages for each learning week.
- Navigation between weekly lessons and the main weather application.

## Learning Journal

The `learning.html` page is dedicated to documenting my JavaScript learning journey.

Each week contains explanations, examples, practical applications, and important notes about the concepts I have studied.

### Week 0 — JavaScript Script Loading

**Topic: The `defer` Attribute**

- How browsers process HTML and JavaScript.
- Problems caused by loading scripts inside the `<head>` without `defer`.
- How the `defer` attribute works.
- Downloading JavaScript while HTML is being parsed.
- Executing deferred scripts after HTML parsing is complete.
- Execution order of multiple deferred scripts.
- The relationship between `defer` and `DOMContentLoaded`.
- Comparing `defer` with placing scripts at the end of the `<body>`.
- Understanding the difference between `defer` and `async`.

### Week 1 — JavaScript Fundamentals and DOM Manipulation

**Topics: Working with Data, Functions, and the DOM**

- Connecting external JavaScript files to HTML using `defer`.
- Using `console.log()` for debugging and testing.
- Declaring variables and working with JavaScript data.
- Creating and using JavaScript objects.
- Accessing object properties.
- Defining and calling functions.
- Understanding function parameters and arguments.
- Selecting HTML elements using `document.querySelector()`.
- Changing element content using `textContent`.
- Updating input values using the `value` property.
- Using functions to separate data from presentation.
- Passing objects to functions.
- Rendering weather information dynamically.

**Practical Application:**

Implementing the `renderCurrent(data)` function to display weather information from a JavaScript object in the HTML document.

### Week 2 — Arrays, Loops, Dynamic DOM Elements, and Events

**Topics: Working with Collections and User Interaction**

- Creating and managing arrays, accessing elements by index, and using `length`.
- Adding and removing array elements with `push()`, `pop()`, `unshift()`, and `shift()`.
- Iterating over arrays using the `for...of` loop.
- Working with arrays of objects to organize data for multiple cities.
- Creating HTML elements dynamically with `document.createElement()`.
- Setting element content and attributes, and adding elements to the page using `append()`.
- Separating element creation from rendering by using reusable functions.
- Handling user interactions with the `click` event and `addEventListener()`.
- Using callback functions to run code in response to user actions.

**Practical Application:**

Building weather cards dynamically from an array of city objects and displaying them when the user clicks a button.

### Week 3 — Fetch, Promises, Async/Await, and Error Handling

**Topics: Working with APIs and Asynchronous JavaScript**

- Understanding client-server communication and API requests.
- Fetching data from external APIs using `fetch()`.
- Understanding asynchronous operations and Promises.
- Working with Promise states: `Pending`, `Fulfilled`, and `Rejected`.
- Handling Promises using `then()`, `catch()`, and `finally()`.
- Writing asynchronous code using `async` and `await`.
- Checking HTTP responses using `response.ok` and `response.status`.
- Handling network and HTTP errors using `try`, `catch`, and `throw`.
- Converting JSON responses into JavaScript objects using `response.json()`.
- Inspecting requests and responses using the browser's Network tab.

**Practical Application:**

Fetching weather data for multiple cities from the Open-Meteo API, dynamically creating weather cards, and handling loading and error states.

## Project Goals

- Strengthen my understanding of JavaScript fundamentals.
- Practice writing clean and organized code.
- Understand how JavaScript interacts with HTML elements.
- Apply newly learned concepts to a practical project.
- Gradually improve the application as my programming skills develop.
- Maintain clear documentation of my learning progress.

## Future Improvements

The following features are planned for future development as I learn the required concepts:

- Integrating a real weather API.
- Searching for weather information by city.
- Handling user input and events.
- Displaying dynamic weather information.
- Improving responsive design.
- Handling errors and loading states.

## License

This project is licensed under the terms of the MIT License. See the [LICENSE](LICENSE) file for details.

---

**Note:** This project is continuously evolving as part of my web development learning journey.