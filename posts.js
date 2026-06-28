let likes = JSON.parse(localStorage.getItem("likes")) || {};
let currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (
  window.location.pathname.includes("create.html") &&
  !localStorage.getItem("currentUser")
) {
  alert("Please login first!");
  window.location.href = "login.html";
}

// Welcome message
if (currentUser && document.getElementById("welcome")) {
  document.getElementById("welcome").innerText =
    "Welcome, " + currentUser.name;
}

// Add new post
function addPost() {
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;

  if (title === "" || content === "") {
    alert("Please fill all fields!");
    return;
  }

  let posts = JSON.parse(localStorage.getItem("posts")) || [];
let post = {
  title: title,
  content: content,
  author: currentUser.name,
  date: new Date().toLocaleString()
};

  posts.push(post);

  localStorage.setItem("posts", JSON.stringify(posts));

  alert("Blog Published Successfully!");
  window.location.href = "index.html";
}

// Display posts on home page
let posts = JSON.parse(localStorage.getItem("posts")) || [];
let postsDiv = document.getElementById("posts");

if (postsDiv) {
  postsDiv.innerHTML = "";

  if (posts.length === 0) {
    postsDiv.innerHTML = "<p>No posts available.</p>";
  } else {
    posts.forEach(function(post, index) {
      postsDiv.innerHTML += `
        <div>
          <h3 onclick="openPost(${index})">${post.title}</h3>
          <p>${post.content}</p>
          <small>By ${post.author}</small>
          <br>
<small>📅 ${post.date || "Old Post"}</small>
          <br><br>

          <button onclick="likePost(${index})">❤️ Like</button>
          <span id="like-${index}">
            ${likes[index] ? likes[index] + " Likes" : "0 Likes"}
          </span>
          <button onclick="editPost(${index})">✏️ Edit</button>
<button onclick="deletePost(${index})">🗑️ Delete</button>
          <hr>
        </div>
      `;
    });
  }
}

// Open single post
function openPost(index) {
  localStorage.setItem("selectedPost", index);
  window.location.href = "post.html";
}

// Like a post
function likePost(index) {
  let likes = JSON.parse(localStorage.getItem("likes")) || {};

  if (!likes[index]) {
    likes[index] = 0;
  }

  likes[index]++;

  localStorage.setItem("likes", JSON.stringify(likes));

  document.getElementById("like-" + index).innerText =
    likes[index] + " Likes";
}
function logout() {
  localStorage.removeItem("currentUser");
  alert("Logged Out Successfully!");
  window.location.href = "login.html";
}
function deletePost(index) {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];

  posts.splice(index, 1);

  localStorage.setItem("posts", JSON.stringify(posts));

  alert("Post Deleted Successfully!");

  window.location.reload();
}
function editPost(index) {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];

  let newTitle = prompt(
    "Edit Title:",
    posts[index].title
  );

  let newContent = prompt(
    "Edit Content:",
    posts[index].content
  );

  if (newTitle === null || newContent === null) {
    return;
  }

  posts[index].title = newTitle;
  posts[index].content = newContent;

  localStorage.setItem("posts", JSON.stringify(posts));

  alert("Post Updated Successfully!");

  window.location.reload();
}
function searchPosts() {
  let search = document.getElementById("searchInput").value.toLowerCase();

  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  let postsDiv = document.getElementById("posts");

  postsDiv.innerHTML = "";

  posts.forEach(function(post, index) {
    if (post.title.toLowerCase().includes(search)) {
      postsDiv.innerHTML += `
        <div>
          <h3 onclick="openPost(${index})">${post.title}</h3>
          <p>${post.content}</p>
          <small>By ${post.author}</small>
          <br>
          <small>📅 ${post.date || "Old Post"}</small>
          <br><br>

          <button onclick="likePost(${index})">❤️ Like</button>
          <span id="like-${index}">
            ${likes[index] ? likes[index] + " Likes" : "0 Likes"}
          </span>

          <button onclick="editPost(${index})">✏️ Edit</button>
          <button onclick="deletePost(${index})">🗑️ Delete</button>

          <hr>
        </div>
      `;
    }
  });
}
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}