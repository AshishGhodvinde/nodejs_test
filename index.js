const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to Ashish Ghodvinde's App</h1>
        <p>This is a basic Node.js application created for Ashish Ghodvinde.</p>
        <p>Current time: ${new Date().toLocaleString()}</p>
    `);
});

app.get('/about', (req, res) => {
    res.json({
        name: "Ashish Ghodvinde",
        message: "This is a basic Node.js app configured with Docker",
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to see the app`);
});