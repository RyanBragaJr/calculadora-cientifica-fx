// 🌌 Cavaleiros do Zodíaco (homenagem): estrelas se ligam formando uma constelação e o cosmo explode em dourado
CalcFX.registrar({
  id: "cavaleiros-do-zodiaco",
  nome: "🌌 Cavaleiros do Zodíaco",
  grupo: "Animes",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-espaco");

    // Uma constelação aleatória (em coordenadas de 0 a 100) desenhada em SVG
    const estrelas = Array.from({ length: 6 }, (_, i) => [10 + i * 16 + Math.random() * 6, 20 + Math.random() * 60]);
    const caminho = estrelas.map(([x, y]) => `${x},${y}`).join(" ");
    const ceu = fx.criar("div", "fx-constelacao", fx.visor);
    ceu.innerHTML = `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline points="${caminho}"/>
        ${estrelas.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join("")}
      </svg>`;

    const linha = ceu.querySelector("polyline");
    const comprimento = linha.getTotalLength();
    linha.style.strokeDasharray = comprimento;
    fx.som("magia");
    await fx.animar(linha, [{ strokeDashoffset: comprimento }, { strokeDashoffset: 0 }], { duration: 800, easing: "ease-in-out", fill: "forwards" });

    // O cosmo explode
    fx.som("boom");
    const centro = fx.centro(fx.visor);
    fx.faiscas(centro.x, centro.y, { quantidade: 24, cores: ["#ffd166", "#fff3c4", "#f4a261"], distancia: 130, tamanho: 5 });
    const clarao = fx.criar("div", "fx-clarao", fx.visor);
    fx.animar(clarao, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
    fx.revelar();
    await fx.animar(fx.elResultado, [
      { color: "#ffd166", textShadow: "0 0 16px #ffb347", transform: "scale(.6)" },
      { color: "#ffd166", textShadow: "0 0 16px #ffb347", transform: "scale(1)", offset: 0.4 },
      { color: "#e6edf3", textShadow: "0 0 0 transparent", transform: "scale(1)" },
    ], { duration: 900 });
  },
});
