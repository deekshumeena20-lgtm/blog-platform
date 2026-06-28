let posts = JSON.parse(localStorage.getItem("posts")) || [];
let index = localStorage.getItem("selectedPost");

let post = posts[index];

document.getElementById("singlePost").innerHTML = `
  <h2>${post.title}</h2>
  <p>${post.content}</p>
  <small>By ${post.author}</small>
`;

function addComment() {
  let commentText = document.getElementById("commentInput").value;

  if (commentText === "") {
    alert("Enter comment!");
    return;
  }

  let comments = JSON.parse(localStorage.getItem("comments")) || [];

  comments.push({
    postId: index,
    text: commentText
  });

  localStorage.setItem("comments", JSON.stringify(comments));

  loadComments();
  document.getElementById("commentInput").value = "";
}

function loadComments() {
  let comments = JSON.parse(localStorage.getItem("comments")) || [];
  let commentsDiv = document.getElementById("comments");

  commentsDiv.innerHTML = "";

  comments.forEach(function(c) {
    if (c.postId == index) {
      commentsDiv.innerHTML += `
        <p>💬 ${c.text}</p>
      `;
    }
  });
}

loadComments();