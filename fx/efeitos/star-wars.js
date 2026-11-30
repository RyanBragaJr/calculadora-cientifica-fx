// 🗡️ Star Wars (homenagem): uma espada de laser acende e corta o visor, revelando o resultado
CalcFX.registrar({
  id: "star-wars",
  nome: "🗡️ Star Wars",
  grupo: "Cinema",

  async rodar(fx) {
    const visor = fx.visor.getBoundingClientRect();

    // Cabo da espada no canto de baixo à esquerda do visor
    const espada = fx.criar("div", "fx-sabre");
    espada.style.left = `${visor.left - 10}px`;
    espada.style.top = `${visor.bottom + 6}px`;
    espada.style.setProperty("--comprimento", `${visor.width * 1.15}px`);
    const lamina = fx.criar("div", "fx-sabre-lamina", espada);
    fx.criar("div", "fx-sabre-cabo", espada);

    // Acende...
    fx.som("zumbido");
    espada.style.rotate = "-75deg";
    await fx.animar(lamina, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 260, easing: "ease-out", fill: "forwards" });

    // ...e corta em diagonal
    fx.som("laser");
    await fx.animar(espada, [
      { rotate: "-75deg" },
      { rotate: "-8deg" },
    ], { duration: 260, easing: "cubic-bezier(.5,0,.2,1)", fill: "forwards" });

    // O corte brilha no visor e o resultado aparece
    const corte = fx.criar("div", "fx-corte", fx.visor);
    fx.animar(corte, [{ opacity: 1, transform: "rotate(-14deg) scaleX(0)" }, { opacity: 0, transform: "rotate(-14deg) scaleX(1)" }], { duration: 420, fill: "forwards" });
    fx.revelar();
    fx.animar(fx.elResultado, [
      { clipPath: "inset(0 100% 0 0)", textShadow: "0 0 18px #52d6b4" },
      { clipPath: "inset(0 0 0 0)", textShadow: "0 0 0 transparent" },
    ], { duration: 380, easing: "ease-out" });

    // Desliga a espada
    await fx.esperar(250);
    await fx.animar(lamina, [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: 220, easing: "ease-in", fill: "forwards" });
  },
});
