// 🚀 Among Us (homenagem): um astronauta é "ejetado" girando pelo espaço... e o resultado não era o impostor
CalcFX.registrar({
  id: "among-us",
  nome: "🚀 Among Us",
  grupo: "Games",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-espaco");
    const largura = fx.visor.clientWidth;

    const astronauta = fx.criar("div", "fx-emoji fx-astronauta", fx.visor);
    astronauta.textContent = "🧑‍🚀";
    fx.som("whoosh");
    const voo = fx.animar(astronauta, [
      { left: "-50px", rotate: "0deg" },
      { left: `${largura + 10}px`, rotate: "720deg" },
    ], { duration: 1500, easing: "linear", fill: "forwards" });

    // A frase aparece letra por letra, como na tela de votação
    const frase = fx.criar("div", "fx-frase-espaco", fx.visor);
    for (const letra of "O resultado não era o impostor.") {
      if (fx.cancelado) return;
      frase.textContent += letra;
      await fx.esperar(30);
    }

    await voo;
    fx.som("sucesso");
    frase.remove();
    fx.revelar();
    fx.animar(fx.elResultado, [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 300 });
    await fx.esperar(300);
  },
});
