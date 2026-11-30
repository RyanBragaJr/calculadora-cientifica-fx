// 🧢 Peaky Blinders (homenagem): Birmingham dos anos 1920: fumaça, tons de sépia e uma ordem dada
CalcFX.registrar({
  id: "peaky-blinders",
  nome: "🧢 Peaky Blinders",
  grupo: "Séries",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-sepia");
    fx.marcar(fx.visor, "fx-sem-expressao");
    const visor = fx.visor.getBoundingClientRect();

    // Fumaça subindo das chaminés
    fx.som("fogo");
    for (let i = 0; i < 3 && !fx.cancelado; i++) {
      fx.faiscas(visor.left + visor.width * (0.2 + i * 0.3), visor.bottom - 10, {
        quantidade: 6, cores: ["rgba(200,190,170,.35)", "rgba(150,140,120,.3)"], distancia: 60, tamanho: 30,
      });
      await fx.esperar(180);
    }

    const ordem = fx.criar("div", "fx-ordem", fx.visor);
    ordem.textContent = "Por ordem dos Peaky Blinders.";
    await fx.animar(ordem, [{ opacity: 0, letterSpacing: "0.3em" }, { opacity: 1, letterSpacing: "0.08em" }], { duration: 600, fill: "forwards" });

    // Corte da lâmina e o resultado aparece
    fx.som("laser");
    const corte = fx.criar("div", "fx-corte", fx.visor);
    fx.animar(corte, [{ opacity: 1, transform: "rotate(-8deg) scaleX(0)" }, { opacity: 0, transform: "rotate(-8deg) scaleX(1)" }], { duration: 350, fill: "forwards" });
    fx.revelar();
    fx.animar(fx.elResultado, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    await fx.esperar(800);
  },
});
