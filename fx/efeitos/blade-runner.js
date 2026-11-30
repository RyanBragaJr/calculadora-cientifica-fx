// 🌃 Blade Runner (homenagem): chuva numa cidade neon e o resultado acende como um letreiro que falha
CalcFX.registrar({
  id: "blade-runner",
  nome: "🌃 Blade Runner",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-neon-cidade");
    const largura = fx.visor.clientWidth;
    const altura = fx.visor.clientHeight;

    fx.som("zumbido");
    for (let i = 0; i < 40; i++) {
      const gota = fx.criar("div", "fx-chuva", fx.visor);
      gota.style.left = `${Math.random() * (largura + 40)}px`;
      fx.animar(gota, [
        { transform: `translate(0, -30px) rotate(12deg)` },
        { transform: `translate(-${altura * 0.2}px, ${altura + 20}px) rotate(12deg)` },
      ], { duration: 380 + Math.random() * 200, delay: Math.random() * 400, iterations: 3, easing: "linear", fill: "both" });
    }

    await fx.esperar(500);

    // O letreiro "pisca" até ligar de vez
    fx.revelar();
    fx.marcar(fx.elResultado, "fx-letreiro");
    await fx.animar(fx.elResultado, [
      { opacity: 0 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 },
    ], { duration: 700, easing: "steps(6, end)" });
    await fx.esperar(500);
  },
});
