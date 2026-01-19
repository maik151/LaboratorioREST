const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(function (req, res, next) {
    res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    next();
});

app.use(require('./routes/usuarios'));
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});