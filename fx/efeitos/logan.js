// 🐺 Logan (homenagem): três garras de metal riscam o visor, soltando faíscas
CalcFX.registrar({
  id: "logan",
  nome: "🐺 Logan",
  grupo: "Cinema",

  async rodar(fx) {
    const visor = fx.visor.getBoundingClientRect();

    for (let i = 0; i < 3; i++) {
      const garra = fx.criar("div", "fx-garra", fx.visor);
      garra.style.top = `${22 + i * 22}%`;
      fx.som("laser");
      fx.animar(garra, [
        { transform: "rotate(-24deg) scaleX(0)", opacity: 1 },
        { transform: "rotate(-24deg) scaleX(1)", opacity: 1 },
      ], { duration: 160, easing: "ease-in", fill: "forwards" });
      fx.faiscas(visor.right - 40, visor.top + visor.height * (0.15 + i * 0.22), { quantidade: 6, cores: ["#ffd166", "#ffffff"], distancia: 40, tamanho: 4 });
      await fx.esperar(70);
    }

    fx.tremer(fx.calculadora, 5, 250);
    await fx.esperar(200);
    fx.revelar();
    fx.animar(fx.elResultado, [{ opacity: 0, transform: "scale(1.2)" }, { opacity: 1, transform: "scale(1)" }], { duration: 300, easing: "ease-out" });
    await fx.esperar(600);
  },
});
