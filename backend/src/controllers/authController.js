exports.getMe = (req, res) => {
  if (req.isAuthenticated()) return res.json(req.user);
  res.status(401).json({ message: 'Not authenticated' });
};

exports.logout = (req, res) => {
  req.logout(() => res.json({ message: 'Logged out' }));
};
