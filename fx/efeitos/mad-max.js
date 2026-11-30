// 🔥 Mad Max: Estrada da Fúria (homenagem): tempestade de areia, uma rajada de fogo e o resultado tremendo de calor
CalcFX.registrar({
  id: "mad-max",
  nome: "🔥 Mad Max",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-deserto");
    const largura = fx.visor.clientWidth;
    const altura = fx.visor.clientHeight;

    // Areia voando na horizontal
    fx.som("motor");
    for (let i = 0; i < 26; i++) {
      const grao = fx.criar("div", "fx-areia", fx.visor);
      grao.style.top = `${Math.random() * altura}px`;
      grao.style.width = `${20 + Math.random() * 50}px`;
      fx.animar(grao, [
        { transform: `translateX(${largura + 60}px)` },
        { transform: "translateX(-80px)" },
      ], { duration: 350 + Math.random() * 300, delay: Math.random() * 500, iterations: 2, easing: "linear", fill: "both" });
    }

    await fx.esperar(550);

    // Rajada de fogo saindo da esquerda
    fx.som("fogo");
    const visor = fx.visor.getBoundingClientRect();
    for (let i = 0; i < 6 && !fx.cancelado; i++) {
      fx.faiscas(visor.left + 20 + i * 30, visor.top + visor.height / 2, {
        quantidade: 6, cores: ["#ff6b35", "#ffd166", "#ff9f1c"], distancia: 50, tamanho: 12,
      });
      await fx.esperar(45);
    }

    fx.revelar();
    await fx.animar(fx.elResultado, [
      { transform: "skewX(0)", filter: "blur(2px)", color: "#ffd166" },
      { transform: "skewX(6deg)", filter: "blur(1px)", color: "#ffb347" },
      { transform: "skewX(-5deg)", filter: "blur(1px)", color: "#ffb347" },
      { transform: "skewX(0)", filter: "blur(0)", color: "#e6edf3" },
    ], { duration: 700, easing: "ease-in-out" });
  },
});
