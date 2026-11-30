// ⚡ Percy Jackson (homenagem): o céu escurece e um raio cai bem no visor
CalcFX.registrar({
  id: "percy-jackson",
  nome: "⚡ Percy Jackson",
  grupo: "Séries",

  async rodar(fx) {
    await fx.animar(fx.visor, [{ filter: "brightness(1)" }, { filter: "brightness(.35)" }], { duration: 350, fill: "forwards" });

    // Raio em zigue-zague, desenhado em SVG do topo da tela até o visor
    const visor = fx.visor.getBoundingClientRect();
    const alvo = { x: visor.left + visor.width / 2, y: visor.top + visor.height / 2 };
    const raio = fx.criar("div", "fx-raio");
    raio.style.left = `${alvo.x - 60}px`;
    raio.style.height = `${alvo.y}px`;

    let pontos = "60,0";
    const passos = 8;
    for (let i = 1; i < passos; i++) pontos += ` ${60 + (Math.random() - 0.5) * 70},${(i / passos) * 100}`;
    pontos += " 60,100";
    raio.innerHTML = `<svg viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pontos}"/></svg>`;

    fx.som("boom");
    fx.animar(raio, [{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0 }], { duration: 450, fill: "forwards" });
    fx.animar(fx.visor, [{ filter: "brightness(3)" }, { filter: "brightness(1)" }], { duration: 450, fill: "forwards" });
    fx.faiscas(alvo.x, alvo.y, { quantidade: 16, cores: ["#c3f0ff", "#ffffff", "#7fdbff"], distancia: 90, tamanho: 5 });
    fx.tremer(fx.calculadora, 7, 350);

    fx.revelar();
    await fx.animar(fx.elResultado, [
      { textShadow: "0 0 18px #7fdbff, 0 0 4px #fff", color: "#c3f0ff" },
      { textShadow: "0 0 0 transparent", color: "#e6edf3" },
    ], { duration: 800, easing: "ease-out" });
  },
});
