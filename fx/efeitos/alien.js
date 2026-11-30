// 👽 Alien (homenagem): o detector de movimento apita cada vez mais perto... até o resultado aparecer
CalcFX.registrar({
  id: "alien",
  nome: "👽 Alien",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-detector");
    const radar = fx.criar("div", "fx-radar", fx.visor);
    fx.criar("div", "fx-radar-varredura", radar);

    // Três "bipes" se aproximando do centro
    for (const [distancia, angulo] of [[85, -40], [55, 25], [25, -10]]) {
      const ponto = fx.criar("div", "fx-radar-ponto", radar);
      const rad = ((angulo - 90) * Math.PI) / 180;
      ponto.style.left = `calc(50% + ${Math.cos(rad) * distancia}px)`;
      ponto.style.top = `calc(100% + ${Math.sin(rad) * distancia}px)`;
      fx.som("beep");
      fx.animar(ponto, [{ opacity: 1, transform: "scale(1.4)" }, { opacity: 0.2, transform: "scale(1)" }], { duration: 400, fill: "forwards" });
      await fx.esperar(380);
    }

    fx.som("beep");
    fx.revelar();
    fx.animar(fx.elResultado, [
      { color: "#7dff9a", textShadow: "0 0 14px #2bff88", opacity: 0 },
      { color: "#7dff9a", textShadow: "0 0 14px #2bff88", opacity: 1, offset: 0.4 },
      { color: "#e6edf3", textShadow: "0 0 0 transparent", opacity: 1 },
    ], { duration: 800 });
    await fx.esperar(700);
  },
});
