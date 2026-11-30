// 🪶 Forrest Gump (homenagem): uma pena desce balançando com o vento e pousa no resultado
CalcFX.registrar({
  id: "forrest-gump",
  nome: "🪶 Forrest Gump",
  grupo: "Cinema",

  async rodar(fx) {
    const alvo = fx.centro(fx.visor);
    const pena = fx.criar("div", "fx-pena");

    // Caminho em zigue-zague suave, do alto da tela até o visor
    const quadros = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      quadros.push({
        translate: `${alvo.x + Math.sin(t * Math.PI * 3) * 70}px ${-80 + (alvo.y + 80) * t}px`,
        rotate: `${Math.sin(t * Math.PI * 3 + 1) * 35}deg`,
        offset: t,
      });
    }

    fx.som("whoosh");
    await fx.animar(pena, quadros, { duration: 1500, easing: "ease-out", fill: "forwards" });

    fx.revelar();
    fx.animar(fx.elResultado, [{ opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 500, easing: "ease-out" });
    await fx.animar(pena, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: "forwards" });
  },
});
