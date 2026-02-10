module.exports = (err, req, res, next) => {
  res.status(400).json({
    is_success: false,
    message: err.message || 'Something went wrong'
  });
};
