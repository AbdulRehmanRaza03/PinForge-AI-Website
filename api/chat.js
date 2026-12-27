// PinForge chatbot is intentionally off during beta.
module.exports = function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.status(503).json({
    error: 'chatbot_disabled',
    reply: 'The PinForge chatbot is not available during the free beta. Please use the FAQ or contact page.'
  });
};
