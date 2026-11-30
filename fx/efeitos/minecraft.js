// ⛏️ Minecraft (homenagem): o visor está coberto de blocos; eles racham e quebram, revelando o resultado
CalcFX.registrar({
  id: "minecraft",
  nome: "⛏️ Minecraft",
  grupo: "Games",

  async rodar(fx) {
    const muro = fx.criar("div", "fx-muro", fx.visor);
    const blocos = [];
    for (let i = 0; i < 24; i++) {
      const bloco = fx.criar("div", i % 5 === 0 ? "fx-bloco-pixel fx-bloco-pedra" : "fx-bloco-pixel", muro);
      blocos.push(bloco);
    }

    // Três batidas da picareta: as rachaduras aumentam
    for (let estagio = 1; estagio <= 3; estagio++) {
      fx.som("soco");
      fx.tremer(fx.visor, 3, 160);
      muro.dataset.rachadura = estagio;
      await fx.esperar(230);
    }

    // Quebra: cada bloco cai e some, soltando pedacinhos
    fx.som("boom");
    fx.revelar();
    const muroRet = muro.getBoundingClientRect();
    fx.faiscas(muroRet.left + muroRet.width / 2, muroRet.top + muroRet.height / 2, {
      quantidade: 18, cores: ["#8d6e4f", "#6b8f3a", "#9e9e9e"], distancia: 110, tamanho: 9,
    });
    await Promise.all(blocos.map((bloco, i) => fx.animar(bloco, [
      { transform: "translateY(0) rotate(0)", opacity: 1 },
      { transform: `translateY(${60 + Math.random() * 40}px) rotate(${(Math.random() - 0.5) * 90}deg)`, opacity: 0 },
    ], { duration: 450, delay: (i % 6) * 30, easing: "ease-in", fill: "forwards" })));
  },
});
