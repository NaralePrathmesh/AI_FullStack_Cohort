// Node Js - Node.js is a JavaScript library , and its runtime environment that allows us to run JavaScript outside the browser.
    // Asynchronous and Non-blocking (fast operations)
    // Cross platform
    // Open-Source
    // Single threaded but highly scalable

// Realtime feature -
    // real time apps - Handle heavy I/O Operations easily
    // SPA - Update data without page reload
    // Popular Apps - NASA , Netflix , Walmart , Twitter

// API works - Request <--> Response


// Web socket - use for live request response don't wait for response
    // eg - google meet , live streaming apps


// 1. What is Monolithic Architecture?
    // Monolithic architecture means building the entire application as one single project.
    // In this architecture, all parts of the application are connected and work together in one application.

// advantages
    // 1. Easy to develop for small applications.
    // 2. Easy to test initially.
    // 3. Simple deployment.
    // 4. Easy to manage when the project is small.

// Disadvantages
    // 1. If one major part has a problem, it can affect the entire application.
    // 2. Difficult to manage when the project becomes large.
    // 3. Changing one module may require deploying the whole application.
    // 4. Scaling only one feature is difficult.



// 2. What is Microservices Architecture?
    // Microservices architecture means dividing one big application into multiple small, independent services.
    // Each service handles a specific responsibility.

// Advantages
    // 1. Easy to scale individual services.
    // 2. Independent deployment.
    // 3. Easier to maintain large applications when services are well designed.
    // 4. Different services can use different technologies.
    // 5. Failure in one service may not affect the entire application if properly isolated.

// Disadvantages
    // 1. More complex to develop.
    // 2. Communication between services is required.
    // 3. Deployment and monitoring are more difficult.
    // 4. Debugging can be challenging.
    // 5. Data management becomes more complicated.