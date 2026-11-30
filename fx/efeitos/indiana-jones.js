// 🪨 Indiana Jones (homenagem): uma pedra gigante rola pelo visor e o resultado aparece no caminho que ela deixa
CalcFX.registrar({
  id: "indiana-jones",
  nome: "🪨 Indiana Jones",
  grupo: "Cinema",

  async rodar(fx) {
    const largura = fx.visor.clientWidth;
    const pedra = fx.criar("div", "fx-pedra", fx.visor);
    const duracao = 1100;

    fx.som("rugido");
    const rolagem = fx.animar(pedra, [
      { left: "-90px", rotate: "0deg" },
      { left: `${largura + 10}px`, rotate: "540deg" },
    ], { duration: duracao, easing: "cubic-bezier(.4,0,.8,.8)", fill: "forwards" });
    fx.animar(fx.calculadora, [
      { transform: "translate(0, 0)" }, { transform: "translate(0, 2px)" }, { transform: "translate(0, -2px)" },
      { transform: "translate(0, 2px)" }, { transform: "translate(0, 0)" },
    ], { duration: 220, iterations: 5 });

    // O resultado aparece atrás da pedra, da esquerda para a direita
    fx.revelar();
    fx.animar(fx.elResultado, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: duracao, easing: "cubic-bezier(.4,0,.8,.8)" });

    await rolagem;
  },
});
