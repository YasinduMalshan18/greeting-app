const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

let storedName = "";

const customCSS = `
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');
        
        body {
            background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
            color: #ffffff;
            font-family: 'Poppins', sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            overflow: hidden;
        }
        .container {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
            padding: 50px 40px;
            border-radius: 20px;
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
            border: 1px solid rgba(255, 255, 255, 0.18);
            text-align: center;
            width: 380px;
            transition: transform 0.3s ease;
        }
        .container:hover {
            transform: translateY(-5px);
        }
        h2 {
            color: #00ffd5;
            text-shadow: 0 0 10px rgba(0, 255, 213, 0.5);
            font-size: 2.8rem;
            margin-bottom: 15px;
            margin-top: 0;
            letter-spacing: 1px;
        }
        p {
            color: #d1d5db;
            margin-bottom: 30px;
            font-size: 1rem;
            line-height: 1.5;
        }
        input {
            width: 85%;
            padding: 15px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            background: rgba(0, 0, 0, 0.2);
            color: #fff;
            margin-bottom: 25px;
            font-size: 1rem;
            transition: all 0.3s ease;
        }
        input:focus {
            outline: none;
            border-color: #00ffd5;
            box-shadow: 0 0 15px rgba(0, 255, 213, 0.3);
            background: rgba(0, 0, 0, 0.4);
        }
        input::placeholder {
            color: rgba(255, 255, 255, 0.5);
        }
        button {
            width: 100%;
            padding: 15px;
            border: none;
            border-radius: 12px;
            background: linear-gradient(45deg, #00b4db, #0083b0);
            color: white;
            font-size: 1.2rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 180, 219, 0.4);
        }
        button:hover {
            background: linear-gradient(45deg, #0083b0, #00b4db);
            box-shadow: 0 6px 20px rgba(0, 180, 219, 0.6);
            transform: scale(1.02);
        }
        a {
            color: #00ffd5;
            text-decoration: none;
            font-size: 1.1rem;
            display: inline-block;
            margin-top: 25px;
            font-weight: bold;
            transition: color 0.3s ease;
        }
        a:hover {
            color: #ffffff;
            text-shadow: 0 0 8px rgba(255, 255, 255, 0.8);
        }
    </style>
`;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Welcome</title>
            ${customCSS}
        </head>
        <body>
            <div class="container">
                <h2>Welcome</h2>
                <p>Please enter your name below to receive a special greeting.</p>
                <form action="/submit-name" method="POST">
                    <input type="text" name="userName" placeholder="Enter your name..." required>
                    <button type="submit">Get Greeting</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

app.post('/submit-name', (req, res) => {
    storedName = req.body.userName;
    res.redirect('/greeting');
});

app.get('/greeting', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Greeting</title>
            ${customCSS}
        </head>
        <body>
            <div class="container">
                <h2>Hello, ${storedName}!</h2>
                <a href="/">Go Back</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});