// 🕸️ Homem-Aranha (homenagem): uma teia acerta o visor e "puxa" o resultado
CalcFX.registrar({
  id: "homem-aranha",
  nome: "🕸️ Homem-Aranha",
  grupo: "Cinema",

  async rodar(fx) {
    const alvo = fx.centro(fx.visor);
    const origem = { x: 0, y: window.innerHeight };

    // Fio da teia saindo do canto da tela até o visor
    const fio = fx.criar("div", "fx-fio-teia");
    const distancia = Math.hypot(alvo.x - origem.x, alvo.y - origem.y);
    Object.assign(fio.style, {
      left: `${origem.x}px`,
      top: `${origem.y}px`,
      width: `${distancia}px`,
      rotate: `${Math.atan2(alvo.y - origem.y, alvo.x - origem.x)}rad`,
    });
    fx.som("whoosh");
    await fx.animar(fio, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 260, easing: "ease-out", fill: "forwards" });

    // A teia gruda no visor (desenhada em SVG: linhas que saem do centro e anéis)
    const teia = fx.criar("div", "fx-teia", fx.visor);
    const raios = Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return `<line x1="50" y1="50" x2="${50 + Math.cos(a) * 50}" y2="${50 + Math.sin(a) * 50}"/>`;
    }).join("");
    teia.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#e6edf3" stroke-width="1.2">${raios}
      <circle cx="50" cy="50" r="14"/><circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="42"/></g></svg>`;
    fx.som("soco");
    await fx.animar(teia, [{ transform: "translate(-50%, -50%) scale(0)" }, { transform: "translate(-50%, -50%) scale(1)" }], { duration: 220, easing: "ease-out", fill: "forwards" });

    // Puxa! O resultado aparece com um "estilingue"
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "translateX(-60px) scale(.6)", opacity: 0 },
      { transform: "translateX(10px) scale(1.05)", opacity: 1, offset: 0.7 },
      { transform: "translateX(0) scale(1)", opacity: 1 },
    ], { duration: 420, easing: "ease-out" });
    fx.animar(fio, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    await fx.esperar(500);
    await fx.animar(teia, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
  },
});
