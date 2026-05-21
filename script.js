console.log("Сайт клиники загружен 💗");

// Анимация клика на кнопки
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll("button");

  buttons.forEach(btn => {
    btn.addEventListener("click", function () {
      btn.style.transform = "scale(0.95)";

      setTimeout(() => {
        btn.style.transform = "scale(1)";
      }, 150);
    });
  });
});

function bookDoctor(name) {
  alert("Вы записались к врачу: " + name + " 💗");
}

document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".doctor-card");

  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {
      card.style.transition = "0.5s";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 150);
  });
});