const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// Save Application Data
app.post('/apply', (req, res) => {
    const userData = req.body;
    fs.readFile('applications.json', (err, data) => {
        let apps = [];
        if (!err && data.length > 0) {
            try { apps = JSON.parse(data); } catch(e) { apps = []; }
        }
        apps.push({ ...userData, date: new Date().toLocaleString() });
        fs.writeFile('applications.json', JSON.stringify(apps, null, 2), (err) => {
            if (err) return res.status(500).send("Error saving data");
            res.json({ success: true });
        });
    });
});

// Placeholder for M-Pesa STK Push
app.post('/pay', (req, res) => {
    console.log("Initiating M-Pesa prompt for: " + req.body.phone);
    res.json({ status: "Prompt Sent" });
});

app.listen(3001, () => console.log('Startup Loans is LIVE on Port 3001'));
app.use(express.json());
app.use(express.static('public'));

// Save Application Data
app.post('/apply', (req, res) => {
    const userData = req.body;
    fs.readFile('applications.json', (err, data) => {
        let apps = [];
        if (!err && data.length > 0) {
            try { apps = JSON.parse(data); } catch(e) { apps = []; }
        }
        apps.push({ ...userData, date: new Date().toLocaleString() });
        fs.writeFile('applications.json', JSON.stringify(apps, null, 2), (err) => {
            if (err) return res.status(500).send("Error saving data");
// This tells the user's phone that the 150k is being processed!
res.json({ success: true, message: "Thank you! Your application for Ksh 150,000 is being processed." });        });
    });
});

// Placeholder for M-Pesa STK Push
app.post('/pay', (req, res) => {
    console.log("Initiating M-Pesa prompt for: " + req.body.phone);
    res.json({ status: "Prompt Sent" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Startup Loans is LIVE on Port ${PORT}`));