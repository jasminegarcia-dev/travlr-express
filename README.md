## CS 465 Module 8 Journal Reflection

# Architecture
## Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).
In this project, I used server-rendered Express HTML and a single-page application, or SPA. The Express HTML pages were used for the customer's side and on the server by using Pug templates. The user navigated to a new page, and then the server would send a full HTML page. However, the SPA worked differently. Rather than reloading the entire page, JavaScript was used to update content. This made the admin side much quicker and more interactive. The main difference is that Express renders full pages from the server, while the SPA updates content in the browser without full page reloads.

## Why did the backend use a NoSQL MongoDB database?
It integrates easily with Node.js and Express, which made development smoother. The backend used MongoDB because it stores data in flexible document format instead of strict tables like a SQL database. Since the trip data did not require complex relationships, MongoDB was a good fit.

# Functionality
## How is JSON different from JavaScript and how does JSON tie together the frontend and backend development pieces?
JavaScript is a programming language, while JSON is just a data format used to send structured data. In this project, the backend sent data in JSON format, and the frontend used that data to display information. JSON acts as the connection between frontend and backend because it allows both sides to communicate in a structured way.

## Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.
I refactored code by separating routes, controllers, and models into organized folders instead of keeping everything in one place. This made the application easier to read and maintain. I also reused components and functions instead of rewriting similar logic multiple times. Reusable UI components improve efficiency, reduce duplicated code, and make future updates easier.

# Testing
## Explain your understanding of methods, endpoints, and security in a full stack application.
In a full stack application, endpoints define where requests are sent, and methods like GET, POST, PUT, and DELETE determine what action is performed. GET retrieves data, POST creates data, PUT updates data, and DELETE removes data. Testing involves making sure each endpoint responds correctly to its method.

When security was added using authentication and tokens, testing became more detailed. Some endpoints required a valid token in the request header. Without the token, the request failed. With a valid token, the request succeeded. This showed how security protects sensitive parts of the application and ensures only authorized users can make certain changes.

# Reflection
## How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?
This course helped me understand how frontend and backend systems connect to build a complete application. Before this class, I didn’t really understand how APIs, databases, routing, and authentication worked together. Building this project step by step helped me develop practical experience in full stack development.

I improved my skills in Express, MongoDB, API development, authentication, and debugging. I now feel more confident working with both client-side and server-side development. These skills will hopefully make me more prepared and marketable for a career in software development!
