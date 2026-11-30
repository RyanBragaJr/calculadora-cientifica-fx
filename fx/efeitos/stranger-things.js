// 🎄 Stranger Things (homenagem): um varal de luzes de Natal acende, uma lâmpada por vez, soletrando o resultado
CalcFX.registrar({
  id: "stranger-things",
  nome: "🎄 Stranger Things",
  grupo: "Séries",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-parede");
    fx.marcar(fx.visor, "fx-sem-expressao");
    const CORES = ["#ff4d4d", "#ffd166", "#4ade80", "#60a5fa", "#f472b6"];

    // Cada caractere ganha uma lâmpada pendurada logo acima dele
    const letras = fx.letras(fx.texto, "fx-letra fx-letra-com-lampada fx-letra-apagada");
    const lampadas = letras.map((letra, i) => {
      const lampada = fx.criar("span", "fx-lampada", letra);
      lampada.style.setProperty("--cor", CORES[i % CORES.length]);
      return lampada;
    });

    // O fio do varal atravessa o visor na altura das lâmpadas
    const visor = fx.visor.getBoundingClientRect();
    const topoLetras = letras[0].getBoundingClientRect().top;
    const fio = fx.criar("div", "fx-fio-varal", fx.visor);
    fio.style.top = `${topoLetras - visor.top - 14}px`;

    fx.som("zumbido");
    await fx.esperar(300);

    // Acende uma lâmpada e revela o caractere logo abaixo dela
    for (const [i, lampada] of lampadas.entries()) {
      if (fx.cancelado) return;
      lampada.classList.add("fx-acesa");
      letras[i].classList.remove("fx-letra-apagada");
      fx.som("tick");
      await fx.esperar(170);
      lampada.classList.remove("fx-acesa");
    }

    // No fim, todas piscam juntas
    lampadas.forEach((l) => l.classList.add("fx-acesa"));
    await fx.animar(fx.elResultado, [{ opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }], { duration: 600, easing: "steps(5, end)" });
  },
});
