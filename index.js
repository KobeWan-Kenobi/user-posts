// APIs:

// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: 

async function main() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  const userCardsHtml = users.map((user) => userHTML(user)).join("");
  const userListContainer = await document.querySelector(".user-list");
  userListContainer.innerHTML = userCardsHtml;
}
function showUserPosts(id){
  localStorage.setItem("id", id);
  window.location.href = `${window.location.origin}/user.html`
}
function userHTML(user) {
  return `
      <div class="user-card" onclick="showUserPosts(${user.id})">
        <div class="user-card__container">
          <h3>${user.name}</h3>
          <p><b>Email:</b> ${user.email}</p>
          <p><b>Phone:</b> ${user.phone}</p>
          <p><b>Website:</b> ${user.website}</p>
        </div>
      </div>
    `;
}

main();
