var express = require('express');
var createError = require('http-errors');
var router = express.Router();
var productos = require('../data/jsonStoreSync');
var Auth = require('../middleware/auth');

// borrar camiseta, solo admin
router.post('/camiseta/:id/eliminar', Auth, function (req, res, next) {
  var borrada = productos.remove(req.params.id);
  if (!borrada) {
    return next(createError(404, 'La camiseta que intentas eliminar no existe'));
  }
  res.redirect('/');
});

module.exports = router;