var express = require('express');
var router = express.Router();

// admin de prueba
var ADMIN_USER = 'admin';
var ADMIN_PASS = 'admin1234';

// formulario de login
router.get('/login', function (req, res) {
  if (req.session.logged) return res.redirect('/');
  res.render('login', { error: false, titulo: 'Acceso administrador', activo: 'login' });
});

// comprobar credenciales
router.post('/login', function (req, res) {
  var usuario = req.body.usuario;
  var password = req.body.password;

  if (usuario === ADMIN_USER && password === ADMIN_PASS) {
    req.session.logged = true;
    return res.redirect('/');
  }
  res.status(401).render('login', { error: true, titulo: 'Acceso administrador', activo: 'login' });
});

// cerrar sesion
router.get('/logout', function (req, res) {
  req.session.destroy(function () {
    res.redirect('/');
  });
});

module.exports = router;