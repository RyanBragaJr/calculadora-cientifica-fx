// 👾 Space Invaders (homenagem): uma fileira de invasores marcha no topo do visor e o canhão derruba um por um
CalcFX.registrar({
  id: "space-invaders",
  nome: "👾 Space Invaders",
  grupo: "Games",

  async rodar(fx) {
    const largura = fx.visor.clientWidth;
    const frota = fx.criar("div", "fx-frota", fx.visor);
    const invasores = Array.from({ length: 5 }, () => {
      const invasor = fx.criar("span", "fx-invasor", frota);
      invasor.textContent = "👾";
      return invasor;
    });
    const canhao = fx.criar("div", "fx-canhao-nave", fx.visor);

    // A frota marcha de um lado para o outro
    fx.animar(frota, [{ transform: "translateX(0)" }, { transform: "translateX(30px)" }], { duration: 300, iterations: 6, direction: "alternate", easing: "steps(3, end)" });

    for (const [i, invasor] of invasores.entries()) {
      if (fx.cancelado) return;
      const alvo = invasor.getBoundingClientRect();
      const visor = fx.visor.getBoundingClientRect();
      const x = alvo.left + alvo.width / 2 - visor.left;

      // O canhão vai até embaixo do invasor e atira
      await fx.animar(canhao, [{ left: canhao.style.left || `${largura / 2}px` }, { left: `${x}px` }], { duration: 90, fill: "forwards" });
      canhao.style.left = `${x}px`;
      const tiro = fx.criar("div", "fx-tiro", fx.visor);
      tiro.style.left = `${x}px`;
      fx.som("laser");
      await fx.animar(tiro, [{ bottom: "14px" }, { bottom: "75%" }], { duration: 120, fill: "forwards" });
      tiro.remove();
      fx.som(i === invasores.length - 1 ? "boom" : "tick");
      fx.faiscas(alvo.left + alvo.width / 2, alvo.top + alvo.height / 2, { quantidade: 6, cores: ["#a78bfa", "#52d6b4", "#ffffff"], distancia: 30, tamanho: 4 });
      invasor.style.visibility = "hidden";
    }

    fx.revelar();
    fx.animar(fx.elResultado, [{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: "steps(4, end)" });
    await fx.esperar(400);
  },
});
