function register() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (name === "" || email === "" || password === "") {
    alert("Please fill all fields!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  users.push({
    name: name,
    email: email,
    password: password
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration Successful!");

  window.location.href = "login.html";
}
function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert("Login Successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid Email or Password!");
  }
}