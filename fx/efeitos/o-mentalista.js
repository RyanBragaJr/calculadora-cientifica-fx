// 🔮 O Mentalista (homenagem): "pense num número..." e a bola de cristal "adivinha" o resultado
CalcFX.registrar({
  id: "o-mentalista",
  nome: "🔮 O Mentalista",
  grupo: "Séries",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-sem-expressao");
    const bola = fx.criar("div", "fx-emoji fx-bola-cristal", fx.visor);
    bola.textContent = "🔮";
    const fala = fx.criar("div", "fx-fala", fx.visor);

    fx.som("magia");
    fx.animar(bola, [{ filter: "drop-shadow(0 0 4px #b388ff)" }, { filter: "drop-shadow(0 0 18px #b388ff)" }], { duration: 400, iterations: 4, direction: "alternate" });

    for (const frase of ["Pense num número...", "Estou vendo...", "É este aqui:"]) {
      fala.textContent = frase;
      await fx.animar(fala, [{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: "forwards" });
      await fx.esperar(380);
    }

    fx.som("sucesso");
    fx.revelar();
    await fx.animar(fx.elResultado, [
      { opacity: 0, filter: "blur(8px)", textShadow: "0 0 18px #b388ff" },
      { opacity: 1, filter: "blur(0)", textShadow: "0 0 0 transparent" },
    ], { duration: 700, easing: "ease-out" });
  },
});
