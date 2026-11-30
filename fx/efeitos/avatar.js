// 🌪️ Avatar: A Lenda de Aang (homenagem): água, terra, fogo e ar giram em volta do visor e se juntam no resultado
CalcFX.registrar({
  id: "avatar",
  nome: "🌪️ Avatar: A Lenda de Aang",
  grupo: "Animes",

  async rodar(fx) {
    const centro = fx.centro(fx.visor);
    const roda = fx.criar("div", "fx-elementos");
    roda.style.left = `${centro.x}px`;
    roda.style.top = `${centro.y}px`;

    for (const elemento of ["agua", "terra", "fogo", "ar"]) {
      fx.criar("div", `fx-orbe fx-orbe-${elemento}`, roda);
    }

    fx.som("magia");
    // Os quatro elementos giram e vão se aproximando do centro
    await fx.animar(roda, [
      { transform: "rotate(0deg)", "--raio": "130px", opacity: 0 },
      { transform: "rotate(360deg)", "--raio": "110px", opacity: 1, offset: 0.4 },
      { transform: "rotate(900deg)", "--raio": "0px", opacity: 1 },
    ], { duration: 1200, easing: "cubic-bezier(.5,0,.6,1)", fill: "forwards" });

    fx.som("zap");
    const clarao = fx.criar("div", "fx-clarao", fx.visor);
    fx.animar(clarao, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: "forwards" });
    fx.faiscas(centro.x, centro.y, { quantidade: 16, cores: ["#4fc3f7", "#8d6e63", "#ff7043", "#eceff1"], distancia: 110, tamanho: 7 });
    roda.remove();
    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "scale(.5)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 350, easing: "ease-out" });
    await fx.esperar(450);
  },
});
