const errorMiddleware = (err, req, res, next) => {
  console.error("AI Service Error:", {
    message: err.message,
    path: req.originalUrl,
    method: req.method,
  });

  const statusCode = err.status || 500;

  const message =
    statusCode >= 500
      ? "Internal server error"
      : err.message || "Something went wrong";

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorMiddleware;
