import jwt from "jsonwebtoken";

function yetkisiz(res) {
  return res.status(401).json({ error: { message: "Unauthorized" } });
}

export function auth(req, res, next) {
  const baslik = req.headers.authorization;
  if (!baslik || !baslik.startsWith("Bearer ")) return yetkisiz(res);

  const token = baslik.slice("Bearer ".length).trim();
  try {
    // decode değil verify: imza ve süre kontrol edilir
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.sub };
    next();
  } catch {
    return yetkisiz(res);
  }
}
