export default function new_user(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  let username = req.body.username;

  if (!username) {
    return res.status(400).json({ error: "Username fehlt" });
  }

  // Hier würdest du den User speichern, z.B. in DB (hier nur Dummy-Response)
  console.log("Neuer User:", username);

  return res
    .status(201)
    .json({ message: `User ${username} wurde hinzugefügt` });
}
