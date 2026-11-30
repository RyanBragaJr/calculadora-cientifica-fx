// 🐉 Game of Thrones / Como Treinar o Seu Dragão (homenagem): um dragão sobrevoa e cospe fogo no visor;
// o resultado aparece em brasa e esfria até a cor normal
CalcFX.registrar({
  id: "game-of-thrones",
  nome: "🐉 Game of Thrones",
  grupo: "Séries",

  async rodar(fx) {
    const visor = fx.visor.getBoundingClientRect();

    const dragao = fx.criar("div", "fx-emoji fx-dragao");
    dragao.textContent = "🐉";
    dragao.style.top = `${visor.top - 70}px`;
    fx.som("rugido");
    const voo = fx.animar(dragao, [
      { left: `${window.innerWidth + 40}px` },
      { left: `${visor.left + visor.width * 0.55}px`, offset: 0.4 },
      { left: `${visor.left + visor.width * 0.45}px`, offset: 0.75 },
      { left: "-120px" },
    ], { duration: 1500, easing: "ease-in-out", fill: "forwards" });

    await fx.esperar(560);

    // Rajada de fogo descendo até o visor
    fx.som("fogo");
    fx.marcar(fx.visor, "fx-brasa");
    for (let i = 0; i < 8 && !fx.cancelado; i++) {
      const pos = dragao.getBoundingClientRect();
      fx.faiscas(pos.left + 10, pos.bottom - 10, { quantidade: 6, cores: ["#ff6b35", "#ffd166", "#ff9f1c"], distancia: 70, tamanho: 10 });
      await fx.esperar(55);
    }

    fx.revelar();
    fx.animar(fx.elResultado, [
      { color: "#ffb347", textShadow: "0 0 18px #ff6b35, 0 0 4px #ffd166" },
      { color: "#ffb347", textShadow: "0 0 18px #ff6b35, 0 0 4px #ffd166", offset: 0.4 },
      { color: "#e6edf3", textShadow: "0 0 0 transparent" },
    ], { duration: 1100, easing: "ease-out" });

    await voo;
  },
});
