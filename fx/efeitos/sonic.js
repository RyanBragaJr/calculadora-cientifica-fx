// 💨 Sonic (homenagem): um borrão azul atravessa o visor em alta velocidade e espalha anéis dourados
CalcFX.registrar({
  id: "sonic",
  nome: "💨 Sonic",
  grupo: "Games",

  async rodar(fx) {
    const largura = fx.visor.clientWidth;
    const bola = fx.criar("div", "fx-bola-azul", fx.visor);

    // Linhas de velocidade
    for (let i = 0; i < 8; i++) {
      const linha = fx.criar("div", "fx-velocidade", fx.visor);
      linha.style.top = `${25 + i * 8}%`;
      fx.animar(linha, [
        { transform: "translateX(-100%) scaleX(.3)", opacity: 0 },
        { transform: "translateX(40%) scaleX(1)", opacity: 0.8, offset: 0.5 },
        { transform: "translateX(140%) scaleX(.3)", opacity: 0 },
      ], { duration: 400, delay: i * 25, easing: "linear", fill: "both" });
    }

    fx.som("whoosh");
    await fx.animar(bola, [{ left: "-50px" }, { left: `${largura + 10}px` }], { duration: 380, easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards" });

    // Anéis dourados espalhando
    fx.som("moeda");
    const centro = fx.centro(fx.visor);
    for (let i = 0; i < 10; i++) {
      const anel = fx.criar("div", "fx-anel-dourado");
      const angulo = (Math.PI * 2 * i) / 10;
      anel.style.left = `${centro.x}px`;
      anel.style.top = `${centro.y}px`;
      fx.animar(anel, [
        { transform: "translate(-50%, -50%) scale(.5)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(angulo) * 110}px), calc(-50% + ${Math.sin(angulo) * 70 - 30}px)) scale(1)`, opacity: 1, offset: 0.6 },
        { transform: `translate(calc(-50% + ${Math.cos(angulo) * 130}px), calc(-50% + ${Math.sin(angulo) * 70 + 40}px)) scale(.8)`, opacity: 0 },
      ], { duration: 800, easing: "ease-out", fill: "forwards" });
    }

    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "translateX(-40px) skewX(-20deg)", opacity: 0, filter: "blur(4px)" }, { transform: "translateX(0) skewX(0)", opacity: 1, filter: "blur(0)" }], { duration: 300, easing: "ease-out" });
    await fx.esperar(700);
  },
});
