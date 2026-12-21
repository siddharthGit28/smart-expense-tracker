function notFoundHandler(request, response, next) {
  const error = new Error(`Route not found: ${request.method} ${request.originalUrl}`);
  error.status = 404;
  next(error);
}

function errorHandler(error, _request, response, _next) {
  if (response.headersSent) {
    return;
  }

  if (error.name === "ValidationError" || error.type === "entity.parse.failed") {
    return response.status(400).json({ error: "Invalid request" });
  }

  if (error.name === "CastError") {
    return response.status(400).json({ error: "Invalid value" });
  }

  const status = Number.isInteger(error.status) ? error.status : 500;
  const message = status < 500 ? error.message : "Internal server error";
  response.status(status).json({ error: message });
}

export { errorHandler, notFoundHandler };
