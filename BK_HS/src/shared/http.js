function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function notFound(req, _res, next) {
  const error = new Error(`Ruta no encontrada: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
}

function errorHandler(error, _req, res, _next) {
  const status = error.status || (error.code === '23505' ? 409 : error.message?.includes('debe') || error.message?.includes('obligatorio') ? 400 : 500);
  const message = status === 500 ? 'Error interno del servidor' : error.message;
  if (status === 500) console.error(error);
  res.status(status).json({ error: { message } });
}

module.exports = { asyncHandler, notFound, errorHandler };
