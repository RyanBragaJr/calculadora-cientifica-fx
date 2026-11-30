// 🍥 Naruto (homenagem): "jutsu dos clones": o resultado se multiplica numa nuvem de fumaça e depois volta a ser um só
CalcFX.registrar({
  id: "naruto",
  nome: "🍥 Naruto",
  grupo: "Animes",

  async rodar(fx) {
    fx.revelar();
    const original = fx.elResultado.getBoundingClientRect();
    const estilo = getComputedStyle(fx.elResultado);
    const deslocamentos = [[-110, -30], [-70, 40], [-150, 20], [-30, -45]];

    fx.som("whoosh");
    fx.faiscas(original.left + original.width / 2, original.top + original.height / 2, {
      quantidade: 14, cores: ["rgba(230,237,243,.5)", "rgba(200,210,220,.45)"], distancia: 90, tamanho: 30,
    });

    // Cada clone é uma cópia do resultado, posicionada exatamente em cima dele
    const clones = deslocamentos.map(([dx, dy], i) => {
      const clone = fx.criar("div", "fx-clone");
      clone.textContent = fx.texto;
      Object.assign(clone.style, {
        left: `${original.left}px`,
        top: `${original.top}px`,
        width: `${original.width}px`,
        height: `${original.height}px`,
        font: estilo.font,
        textAlign: "right",
      });
      return fx.animar(clone, [
        { transform: "translate(0, 0) scale(.8)", opacity: 0 },
        { transform: `translate(${dx}px, ${dy}px) scale(.9)`, opacity: 0.85, offset: 0.35 },
        { transform: `translate(${dx}px, ${dy}px) scale(.9)`, opacity: 0.85, offset: 0.7 },
        { transform: "translate(0, 0) scale(1)", opacity: 0 },
      ], { duration: 1100, delay: i * 60, easing: "ease-in-out", fill: "both" });
    });

    await Promise.all(clones);
    fx.faiscas(original.left + original.width / 2, original.top + original.height / 2, {
      quantidade: 10, cores: ["rgba(230,237,243,.5)"], distancia: 60, tamanho: 26,
    });
    await fx.esperar(250);
  },
});
