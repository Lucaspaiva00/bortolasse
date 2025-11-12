  // Suavizar rolagem
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
        .scrollIntoView({behavior:"smooth"});
    });
  });

  // Ver mais / menos
  const btnVerMais = document.getElementById("btnVerMais");
  const cardsOcultos = document.querySelectorAll(".card.oculto");
  btnVerMais.addEventListener("click", () => {
    cardsOcultos.forEach(card => card.classList.toggle("oculto"));
    btnVerMais.textContent =
      btnVerMais.textContent === "Ver mais" ? "Ver menos" : "Ver mais";
  });