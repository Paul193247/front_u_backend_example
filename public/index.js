users_div = document.getElementById("users");

async function main() {
  res = await fetch(window.location.origin + "/api/get_users", {
    method: "GET",
  });

  body = await res.json();

  for (user of body) {
    users_div.innerHTML += user + ", ";
  }
}

document.getElementById("submit").onclick = () => {
  const user_name = document.getElementById("user_name").value;
  fetch(window.location.origin + "/api/new_user", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: user_name }),
  });
  console.log("test");
};

main();
