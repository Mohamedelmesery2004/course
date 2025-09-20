class errors extends Error {
  constructor(message, statusCode, statusText) {
    super(message);
    this.statusCode = statusCode;
    this.statusText = statusText || undefined;
  }
}

module.exports = errors; 