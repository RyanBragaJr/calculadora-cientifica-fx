// 🖋️ Suits (homenagem): um contrato aparece no visor, a caneta assina e o acordo (o resultado) é fechado
CalcFX.registrar({
  id: "suits",
  nome: "🖋️ Suits",
  grupo: "Séries",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-papel");
    const contrato = fx.criar("div", "fx-contrato", fx.visor);
    contrato.innerHTML = `
      <span>Assinatura:</span>
      <svg viewBox="0 0 160 40" aria-hidden="true">
        <path d="M4 30 C 18 4, 26 4, 24 26 S 40 10, 46 24 S 60 30, 66 14 C 70 4, 76 34, 84 22 S 100 8, 108 26 C 114 36, 126 10, 156 18"/>
      </svg>`;

    // A assinatura é "desenhada" animando o traço do SVG
    const traco = contrato.querySelector("path");
    const comprimento = traco.getTotalLength();
    traco.style.strokeDasharray = comprimento;
    fx.som("whoosh");
    await fx.animar(traco, [{ strokeDashoffset: comprimento }, { strokeDashoffset: 0 }], { duration: 750, easing: "ease-in-out", fill: "forwards" });

    fx.som("sucesso");
    await fx.animar(contrato, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, delay: 200, fill: "forwards" });
    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "translateY(10px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 300, easing: "ease-out" });
    await fx.esperar(400);
  },
});
