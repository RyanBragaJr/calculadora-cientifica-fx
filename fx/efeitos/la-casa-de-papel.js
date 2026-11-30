// 💶 La Casa de Papel (homenagem): a máquina não para de imprimir cédulas... até imprimir o resultado
CalcFX.registrar({
  id: "la-casa-de-papel",
  nome: "💶 La Casa de Papel",
  grupo: "Séries",

  async rodar(fx) {
    fx.criar("div", "fx-impressora", fx.visor);

    fx.som("motor");
    for (let i = 0; i < 7 && !fx.cancelado; i++) {
      const cedula = fx.criar("div", "fx-cedula", fx.visor);
      cedula.textContent = "€";
      fx.som("tick");
      fx.animar(cedula, [
        { transform: "translate(-50%, -100%)", opacity: 1 },
        { transform: "translate(-50%, 0)", opacity: 1, offset: 0.4 },
        { transform: `translate(calc(-50% + ${(Math.random() - 0.5) * 220}px), 120px) rotate(${(Math.random() - 0.5) * 80}deg)`, opacity: 0 },
      ], { duration: 650, easing: "ease-in", fill: "forwards" });
      await fx.esperar(110);
    }

    fx.som("sucesso");
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "translateY(-30px)", color: "#ef4444", opacity: 0 },
      { transform: "translateY(0)", color: "#ef4444", opacity: 1, offset: 0.5 },
      { transform: "translateY(0)", color: "#e6edf3", opacity: 1 },
    ], { duration: 800, easing: "ease-out" });
    await fx.esperar(800);
  },
});
