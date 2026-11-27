const express = require('express');
const path = require('path');
const mysql = require("mysql");
const app = express()

app.use(express.static(path.join(__dirname, 'public')));

let conexion = mysql.createConnection({
    /*
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    database: process.env.MYSQLDATABASE,
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD
    */
    host: "localhost",
    database: "academia",
    user: "root",
    password: ""
});
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: false }))

app.get('/', function (req, res) {
    res.sendFile(__dirname + '/index.html')
})

app.post('/validar', function (req, res) {
    const datos = req.body;
    let usuario = datos.usuario;
    let password = datos.password;

    let login = "SELECT * FROM academia WHERE usuario = ? and password = ?";

    conexion.query(login, [usuario, password], function (error, resultados) {
        if (error) {
            //throw error;
            console.log("Error en la consulta: " + error);

            return res.send(`
                <script>
                    alert("Error en el servidor al intentar iniciar sesion");
                    window.location.href="/login.html";
                </script>
            `);
        }

        if (resultados.length > 0) {
            res.send(`
                <script>
                    alert("Inicio de sesión exitoso");
                    window.location.href="/pagina.html";
                </script>
            `);
        } else {
            res.send(`
                <script>
                    alert("Usuario o contraseña incorrectos");
                    window.location.href="/login.html";
                </script>
            `);
        }
    });
});

app.post('/contacto', function (req, res) {
    const datos = req.body;
    let nombres = datos.nombres;
    let direction = datos.direction;
    let correo = datos.correo;
    let comentarios = datos.comentarios;

    let insertar = "INSERT INTO datos (nombres, direction, correo, comentarios) VALUES(?, ?, ?, ?)";

    conexion.query(insertar, [nombres, direction, correo, comentarios], function (error) {
        if (error) {
            console.error(error);
            return res.send(`
                <script>
                    alert("Error al enviar los datos");
                    window.location.href="/contactos.html";
                </script>
            `);
        }

        res.send
        (`
            <script>
                alert("Datos enviados correctamente");
                window.location.href="/";
            </script>
        `);
    });
});

app.listen(3000, () => {
    console.log("Servidor creado en localhost");
})