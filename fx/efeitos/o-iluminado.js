// 🏨 O Iluminado (homenagem): o visor vira o carpete do hotel e o resultado vem lá do fim do corredor
CalcFX.registrar({
  id: "o-iluminado",
  nome: "🏨 O Iluminado",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-carpete");
    fx.som("zumbido");
    fx.revelar();
    await fx.animar(fx.elResultado, [
      { transform: "scale(0.15)", opacity: 0, filter: "blur(3px)" },
      { transform: "scale(1)", opacity: 1, filter: "blur(0)" },
    ], { duration: 1400, easing: "cubic-bezier(.5,0,.2,1)" });

    fx.som("boom");
    fx.tremer(undefined, 4, 300);
    await fx.esperar(500);
  },
});
