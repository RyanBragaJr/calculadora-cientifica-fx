// 🧱 Attack on Titan (homenagem): uma muralha no visor... e um gigante aparece espiando por cima dela
CalcFX.registrar({
  id: "attack-on-titan",
  nome: "🧱 Attack on Titan",
  grupo: "Animes",

  async rodar(fx) {
    const gigante = fx.criar("div", "fx-gigante", fx.visor);
    fx.criar("div", "fx-gigante-olho fx-olho-esquerdo", gigante);
    fx.criar("div", "fx-gigante-olho fx-olho-direito", gigante);
    fx.criar("div", "fx-muralha", fx.visor);

    // O chão treme a cada passo
    for (let passo = 0; passo < 2; passo++) {
      fx.som("passo");
      fx.tremer(fx.calculadora, 3 + passo * 2, 200);
      await fx.esperar(300);
    }

    // O gigante sobe por trás da muralha
    fx.som("rugido");
    await fx.animar(gigante, [
      { transform: "translate(-50%, 100%)" },
      { transform: "translate(-50%, 10%)" },
    ], { duration: 700, easing: "ease-out", fill: "forwards" });
    await fx.esperar(300);

    // Vapor e o resultado aparece no lugar dele
    const visor = fx.visor.getBoundingClientRect();
    fx.faiscas(visor.left + visor.width / 2, visor.top + visor.height * 0.4, { quantidade: 14, cores: ["rgba(230,237,243,.45)"], distancia: 90, tamanho: 26 });
    fx.animar(gigante, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "translateY(-20px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 350, easing: "ease-out" });
    await fx.esperar(450);
  },
});
