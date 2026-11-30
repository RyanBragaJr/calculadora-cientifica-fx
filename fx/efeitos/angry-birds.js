// 🐦 Angry Birds (homenagem): o estilingue lança um passarinho bravo contra uma torre de madeira, que desaba
CalcFX.registrar({
  id: "angry-birds",
  nome: "🐦 Angry Birds",
  grupo: "Games",

  async rodar(fx) {
    const largura = fx.visor.clientWidth;
    const altura = fx.visor.clientHeight;
    fx.criar("div", "fx-estilingue", fx.visor);
    const passaro = fx.criar("div", "fx-passaro-bravo", fx.visor);
    fx.criar("div", "fx-passaro-olhos", passaro);

    const torre = fx.criar("div", "fx-torre", fx.visor);
    const blocos = [0, 1, 2].map(() => fx.criar("div", "fx-tabua", torre));

    // Puxa o estilingue para trás...
    await fx.animar(passaro, [{ translate: "0 0" }, { translate: "-12px 6px" }], { duration: 250, fill: "forwards" });

    // ...e solta! Voo em arco até a torre
    fx.som("whoosh");
    const destinoX = largura - 70;
    const quadros = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      quadros.push({ translate: `${-12 + (destinoX - 30) * t}px ${6 - altura * 0.4 * 4 * t * (1 - t) + 20 * t}px`, rotate: `${t * 540}deg` });
    }
    await fx.animar(passaro, quadros, { duration: 650, easing: "linear", fill: "forwards" });

    // A torre desaba
    fx.som("soco");
    fx.tremer(fx.calculadora, 5, 300);
    blocos.forEach((bloco, i) => {
      fx.animar(bloco, [
        { transform: "translate(0, 0) rotate(0)" },
        { transform: `translate(${20 + i * 12}px, ${30 - i * 10}px) rotate(${50 + i * 25}deg)`, opacity: 0 },
      ], { duration: 550, easing: "ease-in", fill: "forwards" });
    });
    passaro.remove();

    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 300, easing: "ease-out" });
    await fx.esperar(600);
  },
});
