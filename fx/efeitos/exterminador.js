// 🤖 O Exterminador do Futuro (homenagem): visão vermelha de robô escaneia o visor e trava no resultado
CalcFX.registrar({
  id: "exterminador",
  nome: "🤖 O Exterminador do Futuro",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-hud");

    const texto = fx.criar("div", "fx-hud-texto", fx.visor);
    const linha = fx.criar("div", "fx-hud-linha", fx.visor);
    fx.animar(linha, [{ top: "0%" }, { top: "100%" }], { duration: 500, iterations: 2, easing: "linear" });

    // Escreve as mensagens como um terminal
    for (const mensagem of ["ESCANEANDO...", "ANALISANDO CONTA...", "ALVO ADQUIRIDO"]) {
      texto.textContent = "";
      for (const letra of mensagem) {
        if (fx.cancelado) return;
        texto.textContent += letra;
        await fx.esperar(14);
      }
      fx.som("beep");
      await fx.esperar(140);
    }

    // A mira fecha em volta do resultado
    fx.revelar();
    const mira = fx.criar("div", "fx-hud-mira", fx.visor);
    fx.animar(mira, [
      { inset: "-10px", opacity: 0 },
      { inset: "18px 10px 10px", opacity: 1 },
    ], { duration: 260, easing: "ease-out", fill: "forwards" });
    fx.animar(fx.elResultado, [
      { color: "#ff3b3b", textShadow: "0 0 12px #ff3b3b" },
      { color: "#ff3b3b", textShadow: "0 0 12px #ff3b3b", offset: 0.6 },
      { color: "#e6edf3", textShadow: "0 0 0 transparent" },
    ], { duration: 900 });

    await fx.esperar(900);
  },
});
