// 🪚 Chainsaw Man (homenagem): uma serra corta o visor ao meio e as metades se abrem mostrando o resultado
CalcFX.registrar({
  id: "chainsaw-man",
  nome: "🪚 Chainsaw Man",
  grupo: "Animes",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-sem-expressao");
    const cima = fx.criar("div", "fx-metade fx-metade-cima", fx.visor);
    const baixo = fx.criar("div", "fx-metade fx-metade-baixo", fx.visor);
    const serra = fx.criar("div", "fx-serra", fx.visor);
    serra.textContent = "🪚";

    fx.som("motor");
    const corte = fx.animar(serra, [
      { transform: "translate(-40px, -50%)" },
      { transform: `translate(${fx.visor.clientWidth}px, -50%)` },
    ], { duration: 700, easing: "linear", fill: "forwards" });
    for (let i = 0; i < 5; i++) {
      await fx.esperar(130);
      const { x, y } = fx.centro(serra);
      fx.faiscas(x, y, { quantidade: 6, cores: ["#ff7a00", "#ffd166", "#ff3b30"], distancia: 40, tamanho: 4 });
    }
    await corte;

    fx.revelar();
    fx.tremer();
    await Promise.all([
      fx.animar(cima, [{ transform: "translateY(0)" }, { transform: "translateY(-105%)" }], { duration: 380, easing: "ease-in", fill: "forwards" }),
      fx.animar(baixo, [{ transform: "translateY(0)" }, { transform: "translateY(105%)" }], { duration: 380, easing: "ease-in", fill: "forwards" }),
    ]);
    await fx.esperar(300);
  },
});
