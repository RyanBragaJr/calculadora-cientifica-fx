// 🦖 Dinossauro (homenagem a Jurassic Park): ondas no visor como num copo d'água a cada passo...
// ...até um T-Rex atravessar a calculadora e deixar o resultado para trás
CalcFX.registrar({
  id: "dinossauro",
  nome: "🦖 Dinossauro (Jurassic Park)",
  grupo: "Ação",

  async rodar(fx) {
    // Passos se aproximando: o visor "ondula" e a calculadora treme cada vez mais forte
    for (let passo = 0; passo < 2; passo++) {
      fx.som("passo");
      fx.tremer(fx.calculadora, 2 + passo * 3, 220);
      for (let i = 0; i < 2; i++) {
        const onda = fx.criar("div", "fx-ondulacao", fx.visor);
        fx.animar(onda, [
          { transform: "translate(-50%, -50%) scale(0.1)", opacity: 0.9 },
          { transform: "translate(-50%, -50%) scale(1)", opacity: 0 },
        ], { duration: 600, delay: i * 120, easing: "ease-out", fill: "both" });
      }
      await fx.esperar(380);
    }

    // O T-Rex atravessa a calculadora
    const calc = fx.calculadora.getBoundingClientRect();
    const visor = fx.visor.getBoundingClientRect();
    const dino = fx.criar("div", "fx-dino");
    dino.innerHTML = `
      <svg viewBox="0 0 200 120" width="200" height="120" aria-hidden="true">
        <path fill="#2f5d50" d="M2 62 C30 50 60 42 95 44 C110 44 120 38 130 30 L150 22 L188 24 L196 32 L194 38 L172 40
          L192 44 L186 50 L160 50 C150 52 145 58 140 64 L146 70 L150 76 L144 74 L139 69 C137 76 130 82 122 84
          L128 104 L138 112 L120 112 L110 92 C104 92 97 90 92 88 L96 106 L104 114 L86 114 L80 92 C60 84 30 72 2 62 Z"/>
        <circle cx="172" cy="30" r="3" fill="#ffd166"/>
        <path d="M176 40 L180 44 L184 40 L188 44" fill="none" stroke="#e6edf3" stroke-width="1.5"/>
      </svg>`;

    const y = visor.bottom - 95;
    const deX = calc.left - 230;
    const ateX = calc.right + 30;
    dino.style.top = `${y}px`;

    fx.som("rugido");
    const corrida = fx.animar(dino, [
      { translate: `${deX}px 0` },
      { translate: `${ateX}px 0` },
    ], { duration: 1100, easing: "linear", fill: "forwards" });
    // Balanço da corrida
    fx.animar(dino.firstElementChild, [
      { transform: "translateY(0) rotate(0deg)" },
      { transform: "translateY(-8px) rotate(-3deg)" },
      { transform: "translateY(0) rotate(0deg)" },
    ], { duration: 260, iterations: 5 });

    // Quando o dinossauro passa pelo meio do visor, o resultado aparece
    await fx.esperar(520);
    fx.tremer(fx.calculadora, 6, 300);
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "translateX(-30px)", opacity: 0 },
      { transform: "translateX(0)", opacity: 1 },
    ], { duration: 300, easing: "ease-out" });

    await corrida;
  },
});
