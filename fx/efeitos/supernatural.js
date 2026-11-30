// 🕯️ Supernatural (homenagem): as luzes piscam, um círculo de runas gira no visor e o resultado aparece
CalcFX.registrar({
  id: "supernatural",
  nome: "🕯️ Supernatural",
  grupo: "Séries",

  async rodar(fx) {
    // Luzes falhando
    fx.som("zumbido");
    await fx.animar(fx.visor, [
      { filter: "brightness(1)" }, { filter: "brightness(.2)" }, { filter: "brightness(1)" },
      { filter: "brightness(.1)" }, { filter: "brightness(.9)" }, { filter: "brightness(.15)" }, { filter: "brightness(1)" },
    ], { duration: 650, easing: "steps(7, end)" });

    // Círculo de runas
    const circulo = fx.criar("div", "fx-runas", fx.visor);
    const runas = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ";
    circulo.innerHTML = [...runas].map((runa, i) => `<span style="rotate:${i * 30}deg">${runa}</span>`).join("");
    fx.som("magia");
    await fx.animar(circulo, [
      { transform: "translate(-50%, -50%) scale(0) rotate(0deg)", opacity: 0 },
      { transform: "translate(-50%, -50%) scale(1) rotate(120deg)", opacity: 1 },
    ], { duration: 600, easing: "ease-out", fill: "forwards" });

    fx.revelar();
    fx.animar(fx.elResultado, [
      { opacity: 0, textShadow: "0 0 16px #ff9f1c" },
      { opacity: 1, textShadow: "0 0 0 transparent" },
    ], { duration: 500 });
    await fx.animar(circulo, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: "forwards" });
  },
});
