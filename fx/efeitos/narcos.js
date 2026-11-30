// 📰 Narcos (homenagem): o visor vira um relatório secreto datilografado, com carimbo de "confidencial"
CalcFX.registrar({
  id: "narcos",
  nome: "📰 Narcos",
  grupo: "Séries",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-papel");
    fx.marcar(fx.visor, "fx-sem-expressao");
    const cabecalho = fx.criar("div", "fx-datilografado", fx.visor);
    const linhaResultado = fx.criar("span", "fx-datilografado-resultado", fx.elResultado);

    async function datilografar(alvo, texto, ritmo) {
      for (const letra of texto) {
        if (fx.cancelado) return;
        alvo.textContent += letra;
        if (letra !== " ") fx.som("tick");
        await fx.esperar(ritmo);
      }
    }

    await datilografar(cabecalho, "RELATÓRIO Nº 001 · RESULTADO:", 22);
    await datilografar(linhaResultado, fx.texto, 70);

    const carimbo = fx.criar("div", "fx-carimbo", fx.visor);
    carimbo.textContent = "CONFIDENCIAL";
    fx.som("soco");
    await fx.animar(carimbo, [
      { transform: "rotate(-14deg) scale(2)", opacity: 0 },
      { transform: "rotate(-14deg) scale(1)", opacity: 0.9 },
    ], { duration: 220, easing: "ease-in", fill: "forwards" });
    await fx.esperar(700);
  },
});
