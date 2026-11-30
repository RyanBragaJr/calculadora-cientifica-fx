// ☄️ Meteoro: cruza a tela, bate no visor, a calculadora treme e o resultado aparece no clarão
CalcFX.registrar({
  id: "meteoro",
  nome: "☄️ Meteoro",
  grupo: "Ação",

  async rodar(fx) {
    const alvo = fx.centro(fx.visor);
    const inicio = { x: window.innerWidth + 60, y: -100 };
    const angulo = Math.atan2(alvo.y - inicio.y, alvo.x - inicio.x);

    const meteoro = fx.criar("div", "fx-meteoro");
    meteoro.style.left = `${inicio.x}px`;
    meteoro.style.top = `${inicio.y}px`;
    meteoro.style.rotate = `${angulo}rad`;

    fx.som("whoosh");
    await fx.animar(meteoro, [
      { translate: "0 0" },
      { translate: `${alvo.x - inicio.x}px ${alvo.y - inicio.y}px` },
    ], { duration: 620, easing: "cubic-bezier(.3,0,.8,.6)", fill: "forwards" });

    // Impacto!
    meteoro.remove();
    fx.som("boom");
    const clarao = fx.criar("div", "fx-clarao", fx.visor);
    fx.animar(clarao, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: "ease-out", fill: "forwards" });
    fx.faiscas(alvo.x, alvo.y, { quantidade: 22, cores: ["#ff9f1c", "#ffd166", "#ffffff", "#ff6b35"], distancia: 140, tamanho: 7 });
    fx.tremer(fx.calculadora, 10, 450);

    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "scale(1.6)", filter: "blur(4px)", opacity: 0 },
      { transform: "scale(1)", filter: "blur(0)", opacity: 1 },
    ], { duration: 380, easing: "cubic-bezier(.2,.9,.3,1.2)" });

    await fx.esperar(650);
  },
});
