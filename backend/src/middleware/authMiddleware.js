exports.isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ message: 'Login required' });
};

exports.isManager = (req, res, next) => {
  if (req.user && req.user.role === 'manager') return next();
  res.status(403).json({ message: 'Manager access only' });
};
