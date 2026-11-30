// 🌊 Onda: anéis verde-água saem do botão "=" e se espalham por trás da calculadora
CalcFX.registrar({
  id: "onda",
  nome: "🌊 Onda",
  grupo: "Clássicos",

  async rodar(fx) {
    const { x, y } = fx.centro(fx.botaoIgual);
    fx.som("onda");

    for (let i = 0; i < 3; i++) {
      const anel = fx.criar("div", "fx-onda", fx.fundo);
      anel.style.left = `${x}px`;
      anel.style.top = `${y}px`;
      fx.animar(anel, [
        { transform: "translate(-50%, -50%) scale(0)", opacity: 0.9 },
        { transform: "translate(-50%, -50%) scale(1)", opacity: 0 },
      ], { duration: 1200, delay: i * 160, easing: "cubic-bezier(.2,.7,.3,1)", fill: "both" });
    }

    await fx.esperar(180);
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "scale(.8)", opacity: 0 },
      { transform: "scale(1.06)", opacity: 1, offset: 0.6 },
      { transform: "scale(1)", opacity: 1 },
    ], { duration: 420, easing: "ease-out" });

    await fx.esperar(1100);
  },
});
