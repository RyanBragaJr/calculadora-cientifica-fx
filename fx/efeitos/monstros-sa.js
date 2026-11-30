// 🚪 Monstros S.A. (homenagem): uma porta se abre, o medidor de gritos enche e o resultado sai pela porta
CalcFX.registrar({
  id: "monstros-sa",
  nome: "🚪 Monstros S.A.",
  grupo: "Cinema",

  async rodar(fx) {
    const porta = fx.criar("div", "fx-porta", fx.visor);
    const folha = fx.criar("div", "fx-porta-folha", porta);
    fx.criar("div", "fx-porta-macaneta", folha);
    const medidor = fx.criar("div", "fx-medidor", fx.visor);
    const nivel = fx.criar("div", "fx-medidor-nivel", medidor);

    await fx.animar(porta, [{ transform: "translate(-50%, -50%) scale(0)" }, { transform: "translate(-50%, -50%) scale(1)" }], { duration: 250, easing: "ease-out", fill: "forwards" });

    // A porta abre...
    fx.som("whoosh");
    await fx.animar(folha, [{ transform: "perspective(200px) rotateY(0deg)" }, { transform: "perspective(200px) rotateY(-75deg)" }], { duration: 300, easing: "ease-out", fill: "forwards" });

    // ...e o medidor de gritos enche
    fx.som("energia");
    await fx.animar(nivel, [{ height: "0%" }, { height: "100%" }], { duration: 600, easing: "ease-in", fill: "forwards" });
    fx.som("sucesso");

    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "translateX(-60px) scale(.5)", opacity: 0 }, { transform: "translateX(0) scale(1)", opacity: 1 }], { duration: 350, easing: "ease-out" });
    await fx.animar(folha, [{ transform: "perspective(200px) rotateY(-75deg)" }, { transform: "perspective(200px) rotateY(0deg)" }], { duration: 250, fill: "forwards" });
    await fx.animar(porta, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" });
  },
});
