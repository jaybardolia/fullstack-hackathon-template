const success = (res, data, extra = {}) => {
  return res.json({
    success: true,
    ...extra,
    data
  });
};

const error = (res, message) => {
  return res.json({
    success: false,
    message
  });
};

module.exports = { success, error };
