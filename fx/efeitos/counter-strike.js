// 💣 Counter-Strike (homenagem): a bomba foi plantada, o bipe acelera... e ela é desarmada a tempo
CalcFX.registrar({
  id: "counter-strike",
  nome: "💣 Counter-Strike",
  grupo: "Games",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-sem-expressao");
    const bomba = fx.criar("div", "fx-emoji fx-bomba", fx.visor);
    bomba.textContent = "💣";
    const aviso = fx.criar("div", "fx-aviso-cs", fx.visor);
    aviso.textContent = "A BOMBA FOI PLANTADA";

    // Bipes cada vez mais rápidos
    for (const intervalo of [320, 260, 200, 150, 110, 80, 60]) {
      if (fx.cancelado) return;
      fx.som("beep");
      fx.animar(bomba, [{ filter: "drop-shadow(0 0 0 red)" }, { filter: "drop-shadow(0 0 10px red)" }, { filter: "drop-shadow(0 0 0 red)" }], { duration: intervalo });
      await fx.esperar(intervalo);
    }

    aviso.textContent = "A BOMBA FOI DESARMADA";
    aviso.classList.add("fx-desarmada");
    fx.som("sucesso");
    bomba.remove();
    fx.revelar();
    fx.animar(fx.elResultado, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    await fx.esperar(700);
  },
});
