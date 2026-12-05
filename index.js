// APIs:

// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: "https://jsonplaceholder.typicode.com/posts?userId=:id"

async function main() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  console.log(users);
  const userCardsHtml = users.map((user) => userHTML(user)).join("");
  const userListContainer = await document.querySelector(".user-list");
  userListContainer.innerHTML = userCardsHtml;
}

function userHTML(user) {
  return `
      <div class="user">
        <div class="user-card">
          <h3>${user.name}</h3>
          <p><b>Email:</b> ${user.email}</p>
          <p><b>Phone:</b> ${user.phone}</p>
          <p><b>Website:</b> ${user.website}</p>
        </div>
      </div>
    `;
}
main();
