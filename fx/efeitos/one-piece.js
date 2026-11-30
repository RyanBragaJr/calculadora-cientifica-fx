// 🏴‍☠️ One Piece (homenagem): o resultado estica como borracha e volta com tudo
CalcFX.registrar({
  id: "one-piece",
  nome: "🏴‍☠️ One Piece",
  grupo: "Animes",

  async rodar(fx) {
    fx.revelar();
    fx.marcar(fx.elResultado, "fx-origem-direita"); // estica a partir da direita, onde o número termina

    // Estica para a esquerda...
    fx.som("zap");
    await fx.animar(fx.elResultado, [
      { transform: "scaleX(1)" },
      { transform: "scaleX(2.6) scaleY(.7)" },
    ], { duration: 450, easing: "cubic-bezier(.3,0,.7,1)", fill: "forwards" });

    // ...e solta! Volta balançando como um elástico
    fx.som("soco");
    fx.tremer(fx.calculadora, 5, 300);
    await fx.animar(fx.elResultado, [
      { transform: "scaleX(2.6) scaleY(.7)" },
      { transform: "scaleX(.7) scaleY(1.25)", offset: 0.3 },
      { transform: "scaleX(1.2) scaleY(.9)", offset: 0.55 },
      { transform: "scaleX(.95) scaleY(1.04)", offset: 0.8 },
      { transform: "scaleX(1) scaleY(1)" },
    ], { duration: 650, easing: "ease-out", fill: "forwards" });
  },
});
