const http = require('http');

const servidor = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    res.end(`
        <html>
        <head>
            <title>Horario escolar</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    background: #e8f5e9;
                }
                h1 { color: green; }
                p { font-size: 20px; }
            </style>
        </head>
        <body>
            <h1>Mi horario escolar</h1>
            <p>7:00 - Programación</p>
            <p>8:00 - Matemáticas</p>
            <p>9:00 - Inglés</p>
        </body>
        </html>
    `);
});

servidor.listen(3000, () => {
    console.log('Visita http://localhost:3000');
});