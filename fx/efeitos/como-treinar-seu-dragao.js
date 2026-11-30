// 🐲 Como Treinar o Seu Dragão (homenagem): um dragão escuro cruza o céu noturno e dispara uma bola de plasma no visor
CalcFX.registrar({
  id: "como-treinar-seu-dragao",
  nome: "🐲 Como Treinar o Seu Dragão",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-espaco");
    const largura = fx.visor.clientWidth;

    const dragao = fx.criar("div", "fx-emoji fx-dragao-noturno", fx.visor);
    dragao.textContent = "🐉";
    fx.som("whoosh");
    const voo = fx.animar(dragao, [
      { left: `${largura + 20}px`, top: "4px" },
      { left: `${largura * 0.45}px`, top: "0px", offset: 0.5 },
      { left: "-80px", top: "10px" },
    ], { duration: 1300, easing: "ease-in-out", fill: "forwards" });

    await fx.esperar(600);

    // Disparo de plasma roxo
    const plasma = fx.criar("div", "fx-plasma", fx.visor);
    fx.som("laser");
    await fx.animar(plasma, [
      { left: `${largura * 0.45}px`, top: "20%", transform: "scale(.4)" },
      { left: `${largura * 0.6}px`, top: "55%", transform: "scale(1.2)" },
    ], { duration: 260, easing: "ease-in", fill: "forwards" });
    plasma.remove();

    fx.som("boom");
    const centro = fx.centro(fx.visor);
    fx.faiscas(centro.x + largura * 0.1, centro.y + 10, { quantidade: 18, cores: ["#b388ff", "#7c4dff", "#e1d5ff", "#ffffff"], distancia: 90, tamanho: 6 });
    fx.tremer(fx.calculadora, 6, 300);
    fx.revelar();
    fx.animar(fx.elResultado, [
      { color: "#d1b3ff", textShadow: "0 0 16px #7c4dff" },
      { color: "#e6edf3", textShadow: "0 0 0 transparent" },
    ], { duration: 800 });
    await voo;
  },
});
