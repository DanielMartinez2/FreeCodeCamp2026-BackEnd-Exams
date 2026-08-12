export function authorizeModification(req, res, next) {
  const role = req.user.role;
  const id = Number(req.user.id);
  const userId = Number(req.params.userId);

  if (role === "parent" || (role === "child" && userId === id)) {
    return next();
  }

  return res.status(403).json({
    error: "Access denied"
  });
}