export default function get_users(req, res) {
  const users = ["Diyon", "Andreas", "Margret"];
  res.status(200).json(users);
}
