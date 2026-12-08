async function main() {
  const id = localStorage.getItem("id");
  const rawPosts = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${id}`,
  );
  const posts = await rawPosts.json();

  const postListContainer = await document.querySelector(".post-list");
  postListContainer.innerHTML = posts.map((post) => postHTML(post)).join("");
}

function postHTML(post) {
  return `<div class="post-list">
  <div class="post">
    <div class="post__title">
      <h3>${post.title}</h3>
    </div>
    <p class="post__body">
      ${post.body}
    </p>
  </div>
</div>`;
}

async function searchPostById(id) {
  const rawPosts = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${id}`,
  );
  const posts = await rawPosts.json();

  const postListContainer = await document.querySelector(".post-list");
  postListContainer.innerHTML = posts.map((post) => postHTML(post)).join("");
}
main();
