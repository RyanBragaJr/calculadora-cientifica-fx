// 🕳️ Buraco negro (homenagem a Interestelar): só aparece na divisão por zero.
// Os números da conta são sugados para dentro dele.
CalcFX.registrar({
  id: "buraco-negro",
  nome: "Buraco negro",
  grupo: "especial",

  async rodar(fx) {
    const buraco = fx.criar("div", "fx-buraco", fx.visor);
    const centro = fx.centro(buraco);

    // A conta aparece no visor, letra por letra, para poder ser sugada
    const letras = fx.letras(fx.expressao, "fx-letra");
    fx.som("sugar");

    fx.animar(buraco, [
      { transform: "scale(0)" },
      { transform: "scale(1)" },
    ], { duration: 350, easing: "cubic-bezier(.2,.9,.3,1.3)", fill: "forwards" });

    await fx.esperar(250);

    const sugadas = letras.map((letra, i) => {
      const pos = fx.centro(letra);
      return fx.animar(letra, [
        { transform: "translate(0, 0) rotate(0deg) scale(1)", opacity: 1 },
        { transform: `translate(${centro.x - pos.x}px, ${centro.y - pos.y}px) rotate(${540 + i * 40}deg) scale(0)`, opacity: 0.2 },
      ], { duration: 700, delay: i * 45, easing: "cubic-bezier(.6,0,.9,.6)", fill: "forwards" });
    });
    await Promise.all(sugadas);

    await fx.animar(buraco, [
      { transform: "scale(1)" },
      { transform: "scale(0)" },
    ], { duration: 300, easing: "ease-in", fill: "forwards" });

    fx.revelar();
    fx.balao("Dividir por zero? Nem um buraco negro consegue 🕳️");
  },
});
