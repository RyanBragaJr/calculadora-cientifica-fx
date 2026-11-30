// 🥊 Rocky (homenagem): o sino toca, uma luva de boxe acerta o visor e o resultado fica de pé
CalcFX.registrar({
  id: "rocky",
  nome: "🥊 Rocky",
  grupo: "Cinema",

  async rodar(fx) {
    const alvo = fx.centro(fx.visor);

    fx.som("sino");
    const sino = fx.criar("div", "fx-emoji", fx.visor);
    sino.textContent = "🔔";
    sino.style.left = "14px";
    sino.style.top = "8px";
    await fx.animar(sino, [
      { rotate: "0deg" }, { rotate: "-25deg" }, { rotate: "25deg" }, { rotate: "-15deg" }, { rotate: "0deg" },
    ], { duration: 450 });

    // Luva vindo da esquerda
    const luva = fx.criar("div", "fx-emoji fx-luva");
    luva.textContent = "🥊";
    luva.style.top = `${alvo.y - 30}px`;
    await fx.animar(luva, [
      { left: "-80px", transform: "scale(.8)" },
      { left: `${alvo.x - 30}px`, transform: "scale(1.2)" },
    ], { duration: 260, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" });

    fx.som("soco");
    fx.tremer(fx.calculadora, 10, 350);
    fx.faiscas(alvo.x, alvo.y, { quantidade: 12, cores: ["#ffd166", "#ffffff", "#ef476f"], distancia: 70, tamanho: 6 });
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "rotate(-12deg) scale(1.3)", opacity: 0 },
      { transform: "rotate(4deg) scale(1)", opacity: 1, offset: 0.6 },
      { transform: "rotate(0) scale(1)", opacity: 1 },
    ], { duration: 420, easing: "ease-out" });
    await fx.animar(luva, [{ opacity: 1 }, { opacity: 0, transform: "scale(.6)" }], { duration: 400, fill: "forwards" });
  },
});
