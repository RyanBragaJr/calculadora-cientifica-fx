// 🦈 Tubarão (homenagem): o visor vira mar, uma barbatana ronda... e o resultado sobe da água
CalcFX.registrar({
  id: "tubarao",
  nome: "🦈 Tubarão",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-mar");
    const largura = fx.visor.clientWidth;

    const barbatana = fx.criar("div", "fx-barbatana", fx.visor);
    fx.som("suspense");
    await fx.animar(barbatana, [
      // O transform aparece em todos os quadros para a barbatana virar de uma vez, e não aos poucos
      { left: "-40px", transform: "scaleX(1) translateY(0)" },
      { left: `${largura * 0.75}px`, transform: "scaleX(1) translateY(0)", offset: 0.55 },
      { left: `${largura * 0.45}px`, transform: "scaleX(-1) translateY(0)", offset: 0.56 },
      { left: `${largura * 0.45}px`, transform: "scaleX(-1) translateY(0)", offset: 0.8 },
      { left: `${largura * 0.45}px`, transform: "scaleX(-1) translateY(40px)", opacity: 0 },
    ], { duration: 1300, easing: "ease-in-out", fill: "forwards" });

    // Splash e o resultado sobe
    const centro = fx.centro(fx.visor);
    fx.som("whoosh");
    fx.faiscas(centro.x, centro.y + 20, { quantidade: 14, cores: ["#a8dadc", "#ffffff", "#4fc3f7"], distancia: 70, tamanho: 6 });
    fx.revelar();
    await fx.animar(fx.elResultado, [
      { transform: "translateY(40px)", opacity: 0 },
      { transform: "translateY(-6px)", opacity: 1, offset: 0.7 },
      { transform: "translateY(0)", opacity: 1 },
    ], { duration: 450, easing: "ease-out" });
    await fx.esperar(300);
  },
});
