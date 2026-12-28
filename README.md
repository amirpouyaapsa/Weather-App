# Weather App | [README_FA](README_FA.md)

A simple weather application built with HTML, CSS, and JavaScript. This project is part of my JavaScript learning journey, where I practice web development concepts and document what I learn week by week.

## Live Demo

**[View the Demo Website](https://amirpouyaapsa.github.io/Weather-App/)**

Click the link above to explore the live version of the project.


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
├── assets/
│   ├── font/
│   │   └── Vazirmatn[wght].woff2
│   └── images/
│       ├── ui/
│       │   ├── calendar.svg
│       │   ├── close.svg
│       │   ├── header_learning.jpeg
│       │   ├── location_blue.svg
│       │   ├── location.svg
│       │   ├── spinner_animated.svg
│       │   └── waves.svg
│       └── weather/
│           ├── cloudy/
│           │   ├── cloud.svg
│           │   └── fog.svg
│           ├── day/
│           │   ├── sun_cloud.svg
│           │   └── sun.svg
│           ├── night/
│           │   ├── moon_cloud.svg
│           │   ├── moon_stars.svg
│           │   └── moon.svg
│           ├── rain/
│           │   ├── cloud_angled_rain.svg
│           │   ├── cloud_big_rain.svg
│           │   ├── cloud_little_rain.svg
│           │   ├── cloud_mid_rain.svg
│           │   ├── moon_cloud_angled_rain.svg
│           │   ├── moon_cloud_big_rain.svg
│           │   ├── moon_cloud_little_rain.svg
│           │   └── moon_cloud_mid_rain.svg
│           ├── snow/
│           │   ├── big_snow_little_snow.svg
│           │   ├── cloud_little_snow.svg
│           │   ├── cloud_mid_snow.svg
│           │   ├── cloud_snow.svg
│           │   ├── moon_cloud_little_snow.svg
│           │   ├── moon_cloud_mid_snow.svg
│           │   └── moon_cloud_snow.svg
│           └── storm/
│               ├── cloud_3_zap.svg
│               ├── cloud_hailstones.svg
│               ├── cloud_zap.svg
│               ├── moon_cloud_hailstones.svg
│               └── moon_cloud_zap.svg
├── css/
│   ├── reset.css
│   ├── style_index.css
│   └── style_learning.css
├── js/
│   └── app.js
├── index.html
├── learning.html
├── LICENSE
├── README_FA.md
├── README.md
├── week00.html
├── week01.html
├── week02.html
├── week03.html
└── week04.html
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

### Week 4 — Completing and Deploying the Weather App with Day and Night Themes, Persian Date, and Mobile Version

**Topics: Date, `Intl.DateTimeFormat`, Conditional Logic, Media Queries, and `localStorage`**

- Creating day and night themes based on the current time.
- Using a time-based condition to display the appropriate theme: day theme from 6:00 AM to before 6:00 PM, and night theme otherwise.
- Displaying the Persian date using `Intl.DateTimeFormat` and the Persian calendar (`persian`).
- Updating the displayed time while the page remains open.
- Implementing responsive layouts for desktop and mobile screens using media queries.
- Adapting weather cards, city selection, and loading states to mobile screens.
- Saving the selected city in `localStorage` and restoring it after page refresh.
- Testing the themes with sample times before connecting them to the actual current time.
- Deploying the final application using GitHub Pages.

**Practical Application:**

Completing the weather application with automatic day and night themes, a Persian date display, persistent city selection, and a responsive mobile layout. Publishing the final version on GitHub Pages and testing the complete weather selection and forecast flow on both desktop and mobile screens.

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