const errorHandler = (err, req, res, next) => {
  const timestamp = new Date().toISOString();

  console.error(`[${timestamp}] Error: ${err.message}`);
  console.error(`Request: ${req.method} ${req.path}`);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    message: err.message || 'Internal server error'
  });
};

module.exports = errorHandler;
