(function () {
  var buttons = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".card");
  var empty = document.querySelector(".empty");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var theme = button.getAttribute("data-filter");
      var visible = 0;

      buttons.forEach(function (other) {
        var active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });

      cards.forEach(function (card) {
        var show = theme === "tous" || card.getAttribute("data-theme") === theme;
        card.hidden = !show;
        if (show) visible += 1;
      });

      empty.hidden = visible !== 0;
    });
  });
})();
