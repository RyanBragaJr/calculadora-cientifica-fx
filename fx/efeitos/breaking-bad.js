// ⚗️ Breaking Bad (homenagem): cada dígito vira um "elemento" da tabela periódica, no meio de uma fumaça
CalcFX.registrar({
  id: "breaking-bad",
  nome: "⚗️ Breaking Bad",
  grupo: "Séries",

  async rodar(fx) {
    const centro = fx.centro(fx.visor);
    fx.som("whoosh");
    fx.faiscas(centro.x, centro.y, { quantidade: 12, cores: ["rgba(230,237,243,.35)", "rgba(168,184,200,.3)"], distancia: 120, tamanho: 34 });

    // Dígitos ganham "quadradinhos" de elemento químico; pontos e sinais ficam soltos
    const letras = fx.letras(fx.texto, "fx-letra");
    letras.forEach((letra, i) => {
      if (/\d/.test(letra.textContent)) {
        letra.classList.add("fx-elemento");
        letra.dataset.numero = 1 + Math.floor(Math.random() * 118);
      }
      fx.animar(letra, [
        { transform: "scale(0) rotate(-20deg)", opacity: 0 },
        { transform: "scale(1.15) rotate(4deg)", opacity: 1, offset: 0.7 },
        { transform: "scale(1) rotate(0)", opacity: 1 },
      ], { duration: 360, delay: i * 80, easing: "ease-out", fill: "both" });
    });

    fx.som("sucesso");
    await fx.esperar(500 + letras.length * 80 + 700);
  },
});
