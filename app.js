var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');

var productos = require('./data/jsonStoreSync');
var indexRouter = require('./routes/index');
var authRouter = require('./routes/auth');
var adminRouter = require('./routes/admin');

var app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'camisetasshop-secreto-de-clase',
  resave: false,
  saveUninitialized: false
}));

// datos del alumno
app.locals.alumno = {
  nombre: 'Angel Paneque Morales',
  curso: '2º',
  ciclo: 'DAW',
  anio: '2026'
};

// variables para todas las vistas
app.use(function (req, res, next) {
  res.locals.logged = req.session.logged === true;
  res.locals.estilos = Array.from(productos.getDistinct('estilo'));
  res.locals.activo = '';
  res.locals.titulo = 'CamisetasShop';
  next();
});

app.use('/', indexRouter);
app.use('/', authRouter);
app.use('/', adminRouter);

app.use(function (req, res, next) {
  next(createError(404, 'La página que buscas no existe'));
});

app.use(function (err, req, res, next) {
  res.status(err.status || 500);
  res.render('error', {
    status: err.status || 500,
    message: err.status ? err.message : 'Ha ocurrido un error en el servidor',
    titulo: 'Error',
    activo: ''
  });
});

module.exports = app;