//https://jsonplaceholder.typicode.com/users
const wrapperCard = document.querySelector(".card__wrapper");
const btn = document.querySelector("button");
const getInfo = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    data.forEach((user) => {
      wrapperCard.innerHTML += `
        <div class="card">
          <ul>
            <li title="${user.name}">name: ${user.name}</li>
            <li>id: ${user.id}</li>
            <li title="${user.email}">email: ${user.email}</li>
            <li title="${user.username}">username: ${user.username}</li>
          </ul>
        </div>
      `;
    });
  } catch (error) {
    console.error("Ошибка при получении данных:", error);
  }
};

btn.addEventListener("click", getInfo);

