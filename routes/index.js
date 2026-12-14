var express = require('express');
var createError = require('http-errors');
var router = express.Router();
var productos = require('../data/jsonStoreSync');

// inicio
router.get('/', function (req, res) {
  var ofertas = productos.getAll().filter(function (c) { return c.oferta; });
  res.render('inicio', { camisetas: ofertas, titulo: 'Camisetas en oferta', activo: 'inicio' });
});

// sobre nosotros
router.get('/nosotros', function (req, res) {
  res.render('nosotros', { titulo: 'Sobre nosotros', activo: 'nosotros' });
});

// listado por estilo
router.get('/estilo/:estilo', function (req, res, next) {
  var estilo = req.params.estilo;
  var delEstilo = productos.getByEstilo(estilo);

  // estilo que no existe
  if (delEstilo.length === 0) {
    return next(createError(404, 'El estilo "' + estilo + '" no existe'));
  }

  // colores de ese estilo
  var colores = Array.from(new Set(delEstilo.map(function (c) { return c.color; })));
  var color = req.query.color || '';
  var lista = delEstilo;
  if (color) {
    lista = delEstilo.filter(function (c) { return c.color === color; });
  }

  res.render('estilo', {
    estilo: estilo,
    camisetas: lista,
    colores: colores,
    color: color,
    titulo: 'Estilo ' + estilo,
    activo: estilo
  });
});

// ficha
router.get('/camiseta/:id', function (req, res, next) {
  var camiseta = productos.getById(req.params.id);

  // camiseta que no existe
  if (!camiseta) {
    return next(createError(404, 'La camiseta que buscas no existe'));
  }

  res.render('ficha', { c: camiseta, titulo: camiseta.nombre, activo: camiseta.estilo });
});

module.exports = router;