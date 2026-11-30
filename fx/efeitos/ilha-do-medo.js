// 🌫️ Ilha do Medo (homenagem): névoa densa e a luz de um farol varrendo o visor até iluminar o resultado
CalcFX.registrar({
  id: "ilha-do-medo",
  nome: "🌫️ Ilha do Medo",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-nevoa");
    const facho = fx.criar("div", "fx-farol", fx.visor);

    fx.som("suspense");
    await fx.animar(facho, [
      { rotate: "-30deg", opacity: 0 },
      { rotate: "-18deg", opacity: 1, offset: 0.25 },
      { rotate: "8deg", opacity: 1, offset: 0.6 },
      { rotate: "-4deg", opacity: 1 },
    ], { duration: 1300, easing: "ease-in-out", fill: "forwards" });

    fx.revelar();
    fx.animar(fx.elResultado, [
      { opacity: 0, filter: "blur(6px)", textShadow: "0 0 20px #fff6c2" },
      { opacity: 1, filter: "blur(0)", textShadow: "0 0 0 transparent" },
    ], { duration: 700, easing: "ease-out" });
    await fx.animar(facho, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
  },
});
