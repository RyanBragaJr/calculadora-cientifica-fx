// 💸 O Lobo de Wall Street (homenagem): chove dinheiro pela tela e o resultado sobe como uma ação na bolsa
CalcFX.registrar({
  id: "lobo-de-wall-street",
  nome: "💸 O Lobo de Wall Street",
  grupo: "Cinema",

  async rodar(fx) {
    const calc = fx.calculadora.getBoundingClientRect();

    fx.som("moeda");
    for (let i = 0; i < 22; i++) {
      const nota = fx.criar("div", "fx-emoji fx-nota");
      nota.textContent = "💵";
      nota.style.left = `${calc.left - 40 + Math.random() * (calc.width + 80)}px`;
      fx.animar(nota, [
        { transform: `translateY(-80px) rotate(${Math.random() * 60 - 30}deg)`, opacity: 1 },
        { transform: `translateY(${window.innerHeight + 40}px) rotate(${Math.random() * 360}deg)`, opacity: 0.8 },
      ], { duration: 1300 + Math.random() * 700, delay: Math.random() * 500, easing: "ease-in", fill: "both" });
    }

    await fx.esperar(600);
    fx.som("sucesso");
    const alta = fx.criar("div", "fx-alta", fx.visor);
    alta.textContent = "▲ ALTA";
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "translateY(30px)", color: "#4ade80", opacity: 0 },
      { transform: "translateY(0)", color: "#4ade80", opacity: 1, offset: 0.5 },
      { transform: "translateY(0)", color: "#e6edf3", opacity: 1 },
    ], { duration: 1000, easing: "ease-out" });
    await fx.esperar(1000);
  },
});
