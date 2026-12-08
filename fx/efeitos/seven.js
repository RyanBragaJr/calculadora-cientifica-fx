// 📦 Seven (homenagem): chove no visor, uma caixa chega e, quando abre, o que tem dentro é o resultado
CalcFX.registrar({
  id: "seven",
  nome: "📦 Seven",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-chuva-cinza");
    fx.marcar(fx.visor, "fx-sem-expressao");
    const pergunta = fx.criar("div", "fx-pergunta", fx.visor);
    pergunta.textContent = "O que tem na caixa?";
    const caixa = fx.criar("div", "fx-caixa", fx.visor);
    caixa.textContent = "📦";

    fx.som("passo");
    await fx.animar(caixa, [
      { transform: "translate(-50%, -160%)" },
      { transform: "translate(-50%, -50%)" },
    ], { duration: 500, easing: "cubic-bezier(.3,1.4,.5,1)", fill: "forwards" });
    await fx.esperar(500);

    fx.som("beep");
    fx.animar(pergunta, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    await fx.animar(caixa, [
      { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
      { transform: "translate(-50%, -50%) scale(1.6)", opacity: 0 },
    ], { duration: 300, fill: "forwards" });
    fx.revelar();
    await fx.esperar(600);
  },
});
