// 🏍️ Motocross: a moto salta por cima do visor e o resultado muda enquanto ela passa no ar
CalcFX.registrar({
  id: "motocross",
  nome: "🏍️ Motocross",
  grupo: "Ação",

  async rodar(fx) {
    const visor = fx.visor.getBoundingClientRect();
    const calc = fx.calculadora.getBoundingClientRect();

    const moto = fx.criar("div", "fx-moto");
    moto.innerHTML = `
      <svg viewBox="0 0 100 70" width="100" height="70" aria-hidden="true">
        <circle cx="20" cy="54" r="13" fill="none" stroke="#e6edf3" stroke-width="5"/>
        <circle cx="80" cy="54" r="13" fill="none" stroke="#e6edf3" stroke-width="5"/>
        <path d="M20 54 L42 36 L66 36 L80 54" fill="none" stroke="#9aa5b1" stroke-width="4" stroke-linecap="round"/>
        <path d="M34 38 L60 30 L74 36 L58 42 Z" fill="#2a9d8f"/>
        <path d="M66 36 L72 22" stroke="#9aa5b1" stroke-width="3" stroke-linecap="round"/>
        <path d="M46 30 L56 14 L64 16" fill="none" stroke="#1d3557" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M54 22 L70 24" stroke="#1d3557" stroke-width="4" stroke-linecap="round"/>
        <path d="M48 32 L42 44 L50 50" fill="none" stroke="#1d3557" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="60" cy="9" r="8" fill="#52d6b4"/>
        <rect x="60" y="6" width="9" height="5" rx="2" fill="#0d1b2a"/>
      </svg>`;

    // Trajetória: parábola da esquerda para a direita, com o ponto mais alto acima do visor
    const x0 = calc.left - 110;
    const x1 = calc.right + 10;
    const chao = visor.bottom - 35;
    const altura = visor.height + 70;
    const quadros = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const x = x0 + (x1 - x0) * t;
      const y = chao - altura * 4 * t * (1 - t);
      const inclinacao = Math.atan2(-altura * 4 * (1 - 2 * t), x1 - x0) * 0.6;
      quadros.push({ translate: `${x}px ${y}px`, rotate: `${inclinacao}rad`, offset: t });
    }

    fx.som("motor");
    fx.faiscas(x0 + 50, chao + 60, { quantidade: 10, cores: ["#8d7b68", "#b8a48c"], distancia: 50, tamanho: 8 });
    const salto = fx.animar(moto, quadros, { duration: 1050, easing: "linear", fill: "forwards" });

    // No meio do salto, o número "vira" para o resultado
    await fx.esperar(500);
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "rotateX(90deg)", opacity: 0 },
      { transform: "rotateX(0)", opacity: 1 },
    ], { duration: 300, easing: "ease-out" });

    await salto;
    fx.faiscas(x1 + 50, chao + 60, { quantidade: 10, cores: ["#8d7b68", "#b8a48c"], distancia: 50, tamanho: 8 });
    await fx.esperar(250);
  },
});
