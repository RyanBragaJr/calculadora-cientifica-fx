// 🪖 Tanque: entra pela esquerda, mira no visor, atira, e a explosão revela o resultado
CalcFX.registrar({
  id: "tanque",
  nome: "🪖 Tanque de guerra",
  grupo: "Ação",

  async rodar(fx) {
    const calc = fx.calculadora.getBoundingClientRect();
    const alvo = fx.centro(fx.visor);

    // Desenho do tanque em SVG (120 x 70). O canhão é um grupo separado para poder girar.
    const tanque = fx.criar("div", "fx-tanque");
    tanque.innerHTML = `
      <svg viewBox="0 0 120 70" width="120" height="70" aria-hidden="true">
        <g class="fx-canhao">
          <rect x="58" y="22" width="54" height="7" rx="2" fill="#3d4f2e"/>
          <rect x="106" y="20" width="10" height="11" rx="2" fill="#2f3d24"/>
        </g>
        <rect x="38" y="14" width="42" height="20" rx="8" fill="#56703f"/>
        <circle cx="52" cy="20" r="3" fill="#2a9d8f"/>
        <path d="M14 34 H106 L114 48 H6 Z" fill="#4a6136"/>
        <rect x="4" y="46" width="112" height="20" rx="10" fill="#22281c"/>
        <g fill="#5d6b52">
          <circle cx="18" cy="56" r="6"/><circle cx="38" cy="56" r="6"/><circle cx="60" cy="56" r="6"/>
          <circle cx="82" cy="56" r="6"/><circle cx="102" cy="56" r="6"/>
        </g>
      </svg>`;

    // Fica ao lado da calculadora, na altura do fundo dela (ou por cima, em telas estreitas)
    const destinoX = Math.max(8, calc.left - 150);
    const y = calc.bottom - 80;
    tanque.style.left = `${destinoX}px`;
    tanque.style.top = `${y}px`;

    fx.som("motor");
    await fx.animar(tanque, [
      { translate: `${-destinoX - 160}px 0` },
      { translate: "0 0" },
    ], { duration: 520, easing: "cubic-bezier(.2,.8,.3,1)", fill: "forwards" });

    // Mira: gira o canhão em direção ao visor (o pivô fica em 60,25 do desenho)
    const pivo = { x: destinoX + 60, y: y + 25 };
    const angulo = Math.atan2(alvo.y - pivo.y, alvo.x - pivo.x);
    const canhao = tanque.querySelector(".fx-canhao");
    await fx.animar(canhao, [
      { transform: "rotate(0rad)" },
      { transform: `rotate(${angulo}rad)` },
    ], { duration: 260, easing: "ease-out", fill: "forwards" });

    // Tiro: clarão na boca do canhão, coice e o projétil voando
    const boca = { x: pivo.x + Math.cos(angulo) * 58, y: pivo.y + Math.sin(angulo) * 58 };
    fx.som("tiro");
    fx.faiscas(boca.x, boca.y, { quantidade: 8, cores: ["#ffd166", "#ffffff"], distancia: 30, tamanho: 6 });
    fx.animar(tanque, [{ translate: "0 0" }, { translate: "-8px 0" }, { translate: "0 0" }], { duration: 200 });

    const projetil = fx.criar("div", "fx-projetil");
    projetil.style.left = `${boca.x}px`;
    projetil.style.top = `${boca.y}px`;
    await fx.animar(projetil, [
      { translate: "0 0" },
      { translate: `${alvo.x - boca.x}px ${alvo.y - boca.y}px` },
    ], { duration: 260, easing: "linear", fill: "forwards" });
    projetil.remove();

    // Explosão no visor
    fx.som("boom");
    const clarao = fx.criar("div", "fx-clarao", fx.visor);
    fx.animar(clarao, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: "forwards" });
    fx.faiscas(alvo.x, alvo.y, { quantidade: 20, cores: ["#ff9f1c", "#ffd166", "#52d6b4", "#ffffff"], distancia: 120, tamanho: 7 });
    fx.tremer(fx.calculadora, 9, 420);
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "scale(.4)", opacity: 0 },
      { transform: "scale(1.15)", opacity: 1, offset: 0.7 },
      { transform: "scale(1)", opacity: 1 },
    ], { duration: 380, easing: "ease-out" });

    // Missão cumprida: o tanque volta de ré
    await fx.esperar(300);
    await fx.animar(tanque, [
      { translate: "0 0" },
      { translate: `${-destinoX - 160}px 0` },
    ], { duration: 480, easing: "ease-in", fill: "forwards" });
  },
});
