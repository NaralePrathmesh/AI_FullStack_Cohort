
const express = require('express');
const app = express();

const style = `
<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}
body {
    background: #0b0b16;
    color: white;
}
nav {
    padding: 22px 10%;
    display: flex;
    justify-content: space-between;
    background: #151525;
}
nav h2 { color: #9b7cff; }
nav a {
    color: white;
    text-decoration: none;
    margin-left: 20px;
}
nav a:hover { color: #9b7cff; }
.container {
    padding: 100px 10%;
    min-height: 85vh;
}
h1 {
    font-size: 48px;
    margin: 15px 0;
}
h1 span, h2 span { color: #9b7cff; }
p {
    color: #bbb;
    line-height: 1.8;
    margin: 15px 0;
}
.btn {
    display: inline-block;
    background: #9b7cff;
    color: white;
    padding: 12px 25px;
    text-decoration: none;
    border-radius: 6px;
    margin-top: 15px;
}
.card {
    background: #19192b;
    padding: 22px;
    margin: 15px 0;
    border-radius: 10px;
    border: 1px solid #33334c;
}
.skills {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 20px;
}
.skills span {
    background: #292440;
    padding: 12px 20px;
    border-radius: 6px;
    color: #c8b8ff;
}
footer {
    text-align: center;
    padding: 20px;
    color: #aaa;
    background: #151525;
}
@media(max-width:600px) {
    nav { padding: 18px; flex-wrap: wrap; gap: 15px; }
    nav a { margin-left: 8px; }
    .container { padding: 60px 7%; }
    h1 { font-size: 34px; }
}
</style>
`;

const navbar = `
<nav>
    <h2>Prathmesh.</h2>
    <div>
        <a href="/">Home</a>
        <a href="/about">About</a>
    </div>
</nav>
`;

const footer = `
<footer>© 2026 Prathmesh Narale | Portfolio</footer>
`;

// HOME ROUTE
app.get('/', (req, res) => {
    res.send(`
    ${style}
    ${navbar}
    <div class="container">
        <p>HELLO, WELCOME TO MY PORTFOLIO</p>
        <h1>I'm <span>Prathmesh Narale</span></h1>
        <h2>AI Full Stack Developer</h2>
        <p>
            I create modern websites, full-stack applications
            and AI-powered solutions.
            Passionate about learning new technologies
            and building real-world projects.
        </p>
        <a href="/about" class="btn">Explore About Me →</a>
    </div>
    ${footer}
    `);
});

// ABOUT ROUTE
app.get('/about', (req, res) => {
    res.send(`
    ${style}
    ${navbar}
    <div class="container">
        <h1>About <span>Me</span></h1>
        <p>
            I am Prathmesh Narale, an AI Full Stack Developer
            based in Pune, Maharashtra.
        </p>

        <div class="card">
            <h2>Education</h2>
            <p>Master's in Computer Applications</p>
            <p>Dr. D.Y. Patil Institute of Management and Research</p>
            <p>2023 - 2025</p>
        </div>

        <div class="card">
            <h2>Technical Skills</h2>
            <div class="skills">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React.js</span>
                <span>Next.js</span>
                <span>Node.js</span>
                <span>Python</span>
                <span>MySQL</span>
                <span>Generative AI</span>
            </div>
        </div>

        <div class="card">
            <h2>Experience</h2>
            <p>AI Engineer Intern - Cloud Infotech IT Hub</p>
            <p>July 2026</p>
        </div>

        <div class="card">
            <h2>My Projects</h2>
            <p>1. Aegis AI Security</p>
            <p>2. LS Academy CRM</p>
            <p>3. Saanvi Masale E-commerce</p>
            <p>4. Diamond Spaces Interior Website</p>
        </div>

        <a href="/" class="btn">← Back to Home</a>
    </div>
    ${footer}
    `);
});

const PORT = 3000;
const HOST = '127.0.0.1';

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});
