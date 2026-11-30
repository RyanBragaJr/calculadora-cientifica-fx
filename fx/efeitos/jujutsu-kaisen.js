// 🟣 Jujutsu Kaisen (homenagem): "expansão de domínio": o visor é engolido por um espaço roxo e escuro
CalcFX.registrar({
  id: "jujutsu-kaisen",
  nome: "🟣 Jujutsu Kaisen",
  grupo: "Animes",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-dominio");
    fx.marcar(fx.visor, "fx-sem-expressao");

    const titulo = fx.criar("div", "fx-dominio-titulo", fx.visor);
    titulo.textContent = "EXPANSÃO DE DOMÍNIO";
    fx.som("zumbido");
    fx.animar(titulo, [{ opacity: 0, letterSpacing: "0.6em" }, { opacity: 1, letterSpacing: "0.18em" }], { duration: 500, fill: "forwards" });

    // Anéis se expandindo a partir do centro
    for (let i = 0; i < 4; i++) {
      const anel = fx.criar("div", "fx-dominio-anel", fx.visor);
      fx.animar(anel, [
        { transform: "translate(-50%, -50%) scale(0)", opacity: 0.9 },
        { transform: "translate(-50%, -50%) scale(1)", opacity: 0 },
      ], { duration: 900, delay: i * 180, easing: "ease-out", fill: "both" });
    }

    await fx.esperar(1000);
    fx.som("boom");
    fx.revelar();
    await fx.animar(fx.elResultado, [
      { color: "#c4b5fd", textShadow: "0 0 18px #7c3aed", transform: "scale(1.3)", opacity: 0 },
      { color: "#c4b5fd", textShadow: "0 0 18px #7c3aed", transform: "scale(1)", opacity: 1, offset: 0.4 },
      { color: "#e6edf3", textShadow: "0 0 0 transparent", transform: "scale(1)", opacity: 1 },
    ], { duration: 900, easing: "ease-out" });
  },
});
