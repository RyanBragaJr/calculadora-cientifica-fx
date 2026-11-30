// 🐤 Flappy Bird (homenagem): um passarinho bate as asas passando entre os canos e marca pontos até chegar ao resultado
CalcFX.registrar({
  id: "flappy-bird",
  nome: "🐤 Flappy Bird",
  grupo: "Games",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-ceu-dia");
    fx.marcar(fx.visor, "fx-sem-expressao");
    const largura = fx.visor.clientWidth;
    const placar = fx.criar("div", "fx-placar", fx.visor);
    placar.textContent = "0";

    // Três pares de canos andando para a esquerda
    const duracao = 1400;
    for (let i = 0; i < 3; i++) {
      const cano = fx.criar("div", "fx-cano", fx.visor);
      cano.style.setProperty("--abertura", `${25 + Math.random() * 30}%`);
      fx.animar(cano, [{ left: `${largura + i * 110}px` }, { left: `${-60 + i * 110 - largura * 0.6}px` }], { duration: duracao, easing: "linear", fill: "both" });
    }

    // O passarinho subindo e descendo
    const passaro = fx.criar("div", "fx-emoji fx-passarinho", fx.visor);
    passaro.textContent = "🐤";
    fx.animar(passaro, [
      { transform: "translateY(10px) rotate(15deg)" },
      { transform: "translateY(-14px) rotate(-20deg)" },
    ], { duration: 230, iterations: 6, direction: "alternate", easing: "ease-in-out" });

    for (let ponto = 1; ponto <= 3; ponto++) {
      await fx.esperar(duracao / 3.4);
      if (fx.cancelado) return;
      placar.textContent = ponto;
      fx.som("moeda");
    }

    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "scale(1.3)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 300, easing: "ease-out" });
    await fx.esperar(350);
  },
});
