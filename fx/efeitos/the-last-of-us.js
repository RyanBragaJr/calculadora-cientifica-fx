// 🔦 The Last of Us (homenagem): o visor escurece, vagalumes sobem e, quando a luz se junta, o resultado aparece
CalcFX.registrar({
  id: "the-last-of-us",
  nome: "🔦 The Last of Us",
  grupo: "Games",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-noite");
    const largura = fx.visor.clientWidth;
    const altura = fx.visor.clientHeight;

    const voos = Array.from({ length: 14 }, (_, i) => {
      const luz = fx.criar("span", "fx-vagalume", fx.visor);
      luz.style.left = `${Math.random() * largura}px`;
      luz.style.top = `${altura - 6 - Math.random() * 20}px`;
      return fx.animar(luz, [
        { transform: "translate(0, 0)", opacity: 0 },
        { opacity: 1, offset: 0.3 },
        { transform: `translate(${(Math.random() - 0.5) * 60}px, ${-altura * (0.5 + Math.random() * 0.4)}px)`, opacity: 0 },
      ], { duration: 1400 + Math.random() * 600, delay: i * 60, easing: "ease-out", fill: "forwards" });
    });

    fx.som("onda");
    await fx.esperar(900);
    fx.revelar();
    await Promise.all(voos);
  },
});
