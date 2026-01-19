const router = require('express').Router();
const connection = require('../conexion');


router.get('/buscarUsuarioCedula/:cedula', (req, res) => {
    const { cedula } = req.params;
    let sql = 'SELECT * FROM usuario WHERE cedulausuario = ?';
    connection.query(sql, [cedula], (err, rows) => {
        if (err) throw err;
        res.json(rows);
    });
});

router.get('/buscarUsuarios', (req, res) => {
    const { cedula } = req.params;
    let sql = 'SELECT * FROM usuario';
    connection.query(sql, [cedula], (err, rows) => {
        if (err) throw err;
        res.json(rows);
    });
});



router.post('/insertarUsuario', (req, res) => {

    const { nombre, cedula, telefono, direccion, correo } = req.body;
    let sql = `INSERT INTO usuario (nombreusuario, cedulausuario, telefonousuario, direccionusuario, correousuario) 
               VALUES (?, ?, ?, ?, ?)`;
    connection.query(sql, [nombre, cedula, telefono, direccion, correo], (err, result) => {
        if (err) throw err;
        res.json({ status: 'Usuario registrado exitosamente' });
    });
});


router.put('/actualizarUsuario/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, telefono, direccion, correo } = req.body;
    let sql = `UPDATE usuario SET 
               nombreusuario = ?, 
               telefonousuario = ?, 
               direccionusuario = ?, 
               correousuario = ? 
               WHERE idusuario = ?`;
    connection.query(sql, [nombre, telefono, direccion, correo, id], (err, result) => {
        if (err) throw err;
        res.json({ status: 'Usuario actualizado exitosamente' });
    });
});

module.exports = router;