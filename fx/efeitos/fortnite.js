// 🌀 Fortnite (homenagem): a tempestade roxa fecha em volta do visor até sobrar só o resultado: vitória!
CalcFX.registrar({
  id: "fortnite",
  nome: "🌀 Fortnite",
  grupo: "Games",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-sem-expressao");
    const tempestade = fx.criar("div", "fx-tempestade", fx.visor);
    const aviso = fx.criar("div", "fx-aviso-tempestade", fx.visor);
    aviso.textContent = "A TEMPESTADE ESTÁ FECHANDO";

    fx.som("zumbido");
    fx.revelar();
    await fx.animar(tempestade, [{ "--zona": "120%" }, { "--zona": "22%" }], { duration: 1200, easing: "ease-in", fill: "forwards" });

    aviso.textContent = "#1 VITÓRIA!";
    aviso.classList.add("fx-vitoria");
    fx.som("sucesso");
    fx.animar(aviso, [{ transform: "translateX(-50%) scale(1.4)", opacity: 0 }, { transform: "translateX(-50%) scale(1)", opacity: 1 }], { duration: 300, fill: "forwards" });
    await fx.animar(tempestade, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 300, fill: "forwards" });
    await fx.esperar(400);
  },
});
