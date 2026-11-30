// 🧼 Clube da Luta (homenagem): quadros "subliminares" piscam no visor, uma regra é escrita e o resultado aparece com falhas de imagem
CalcFX.registrar({
  id: "clube-da-luta",
  nome: "🧼 Clube da Luta",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-sem-expressao");
    // Piscadas rápidas, como quadros escondidos no meio do filme
    fx.som("zumbido");
    await fx.animar(fx.visor, [
      { filter: "invert(0)" }, { filter: "invert(1)" }, { filter: "invert(0)" }, { filter: "invert(1) hue-rotate(90deg)" }, { filter: "invert(0)" },
    ], { duration: 350, easing: "steps(5, end)" });

    const regra = fx.criar("div", "fx-regra", fx.visor);
    for (const letra of "Regra nº 1: não falamos sobre este resultado.") {
      if (fx.cancelado) return;
      regra.textContent += letra;
      await fx.esperar(22);
    }
    await fx.esperar(450);

    fx.som("beep");
    fx.revelar();
    fx.marcar(fx.elResultado, "fx-glitch");
    await fx.animar(fx.elResultado, [
      { transform: "translate(0)" }, { transform: "translate(-3px, 1px)" }, { transform: "translate(3px, -1px)" },
      { transform: "translate(-2px, 0)" }, { transform: "translate(0)" },
    ], { duration: 400, easing: "steps(5, end)" });
    await fx.esperar(500);
  },
});
