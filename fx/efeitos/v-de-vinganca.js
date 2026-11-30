// 🎭 V de Vingança (homenagem): uma fileira de dominós cai em sequência e derruba o resultado na tela
CalcFX.registrar({
  id: "v-de-vinganca",
  nome: "🎭 V de Vingança",
  grupo: "Cinema",

  async rodar(fx) {
    const largura = fx.visor.clientWidth;
    const quantidade = Math.floor((largura - 30) / 22);
    const quedas = [];

    for (let i = 0; i < quantidade; i++) {
      const domino = fx.criar("div", i % 2 ? "fx-domino fx-domino-preto" : "fx-domino", fx.visor);
      domino.style.left = `${16 + i * 22}px`;
      quedas.push(fx.animar(domino, [
        { transform: "rotate(0deg)" },
        { transform: "rotate(68deg)" },
      ], { duration: 220, delay: 120 + i * 55, easing: "cubic-bezier(.5,0,.9,.5)", fill: "both" }));
    }

    fx.som("tick");
    await Promise.all(quedas);
    fx.som("soco");

    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "rotate(-8deg) translateY(-10px)", opacity: 0 }, { transform: "rotate(0) translateY(0)", opacity: 1 }], { duration: 350, easing: "ease-out" });
    await fx.esperar(500);
  },
});
