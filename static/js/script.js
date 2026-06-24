function myFunction() {
  const menu = document.getElementById("menuOculto");
  const botaoX = document.getElementById("button-ham-x");

  if (menu.classList.contains("menuOculto")) {
    menu.classList.remove("menuOculto");
    menu.classList.add("menuOculto2");

    botaoX.style.display = "block";
  } else {
    menu.classList.remove("menuOculto2");
    menu.classList.add("menuOculto");

    botaoX.style.display = "none";
  }
}

function fecharMenu() {
  const menu = document.getElementById("menuOculto");
  const botaoX = document.getElementById(".button-ham-x");

  menu.classList.remove("menuOculto2");
  menu.classList.add("menuOculto");

  botaoX.style.display = "none";
}

document.querySelectorAll("#menuOculto a").forEach(item => {
  item.addEventListener("click", fecharMenu);
});