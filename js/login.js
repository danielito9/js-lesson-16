document.querySelector(".login-form").addEventListener("submit", login);
const login = async (e) => {
  e.preventDefault();

  const username = document.querySelector("#username").value;
  const password = document.querySelector("#password").value;

  try {
    const res = await fetch(
      `https://68c7b9ad5d8d9f514732c30b.mockapi.io/api/v1/user?username=${username}&password=${password}`
    );

    if (!res.ok) throw new Error("Ошибка сети");

    const data = await res.json();

    if (data.length > 0) {
      console.log("Вход успешен!");
      window.location.href = "http://127.0.0.1:5500/";
    } else {
      alert("Неправильный логин или пароль");
    }
  } catch (err) {
    console.error(err);
    alert("Произошла ошибка, попробуйте снова");
  }
};

