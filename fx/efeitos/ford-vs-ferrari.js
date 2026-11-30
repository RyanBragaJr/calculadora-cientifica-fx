// 🏁 Ford vs Ferrari (homenagem): o conta-giros vai ao máximo, o carro passa voando e a bandeira quadriculada libera o resultado
CalcFX.registrar({
  id: "ford-vs-ferrari",
  nome: "🏁 Ford vs Ferrari",
  grupo: "Cinema",

  async rodar(fx) {
    const largura = fx.visor.clientWidth;
    const contaGiros = fx.criar("div", "fx-conta-giros", fx.visor);
    const ponteiro = fx.criar("div", "fx-conta-giros-ponteiro", contaGiros);
    const rpm = fx.criar("div", "fx-conta-giros-rpm", contaGiros);

    // O ponteiro sobe até a faixa vermelha
    fx.som("motor");
    const inicio = performance.now();
    await new Promise((resolver) => {
      function quadro(agora) {
        const progresso = Math.min((agora - inicio) / 700, 1);
        ponteiro.style.rotate = `${-90 + 175 * progresso * progresso}deg`;
        rpm.textContent = `${Math.round(7000 * progresso * progresso)} RPM`;
        if (fx.cancelado || progresso === 1) return resolver();
        requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    });

    // O carro passa
    const carro = fx.criar("div", "fx-emoji fx-carro", fx.visor);
    carro.textContent = "🏎️";
    fx.som("whoosh");
    await fx.animar(carro, [{ left: "-60px" }, { left: `${largura + 10}px` }], { duration: 300, easing: "ease-in", fill: "forwards" });

    // Bandeira quadriculada
    contaGiros.remove();
    const bandeira = fx.criar("div", "fx-bandeira", fx.visor);
    fx.som("sucesso");
    await fx.animar(bandeira, [
      { transform: "skewY(0deg)", opacity: 1 },
      { transform: "skewY(4deg)", opacity: 1, offset: 0.5 },
      { transform: "skewY(-3deg)", opacity: 0 },
    ], { duration: 500, fill: "forwards" });

    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "translateX(30px)", opacity: 0 }, { transform: "translateX(0)", opacity: 1 }], { duration: 250, easing: "ease-out" });
    await fx.esperar(350);
  },
});
