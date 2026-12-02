const express = require('express');
const mysql = require("mysql2");
const app = express();

app.use("/css", express.static(__dirname + "/css"));
app.use("/img", express.static(__dirname + "/img"));
app.use("/galeria", express.static(__dirname + "/galeria"));

let conexion = mysql.createConnection({
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    database: process.env.MYSQLDATABASE,
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Paginas
app.get('/', function (req, res) {
    res.sendFile(__dirname + '/index.html');
});
["index", "nosotros", "galeria", "contactos", "login", "pagina"].forEach(function (pagina) {
    app.get('/' + pagina + '.html', function (req, res) {
        res.sendFile(__dirname + '/' + pagina + '.html');
    });
});

// Login
app.post('/login', function (req, res) {
    let usuario = req.body.usuario;
    let password = req.body.password;
    conexion.query("SELECT * FROM academia WHERE usuario=? AND password=?", [usuario, password], function (error, filas) {
        if (!error && filas.length == 1) {
            res.redirect('/pagina.html');
        } else {
            res.send(`
                <script>
                    alert("Usuario Incorrecto");
                    window.location.href="/login.html";
                </script>
            `);
        }
    });
});

// Contactos
app.post('/envio', function (req, res) {
    let datos = req.body;
    conexion.query("INSERT INTO datos VALUES (?,?,?,?)", [datos.nombres, datos.direction, datos.correo, datos.comentarios], function (error) {
        let mensaje = error ? "Problemas al Enviar" : "Datos enviados correctamente";
        res.send(`
            <script>
                alert("${mensaje}");
                window.location.href="/";
            </script>
        `);
    });
});

app.listen(3000, () => {
    console.log("Servidor creado en localhost");
});
