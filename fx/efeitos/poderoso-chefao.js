// 🌹 O Poderoso Chefão (homenagem): os números descem pendurados em fios, como marionetes, e os fios são cortados
CalcFX.registrar({
  id: "poderoso-chefao",
  nome: "🌹 O Poderoso Chefão",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-penumbra");
    fx.marcar(fx.visor, "fx-sem-expressao");
    const letras = fx.letras(fx.texto, "fx-letra fx-marionete");

    // Cada caractere desce num fio, balançando
    fx.som("suspense");
    letras.forEach((letra, i) => {
      fx.criar("span", "fx-fio", letra);
      fx.animar(letra, [
        { transform: "translateY(-90px) rotate(-6deg)" },
        { transform: "translateY(0) rotate(5deg)", offset: 0.7 },
        { transform: "translateY(0) rotate(-3deg)", offset: 0.85 },
        { transform: "translateY(0) rotate(0deg)" },
      ], { duration: 900, delay: i * 70, easing: "ease-out", fill: "both" });
    });

    const frase = fx.criar("div", "fx-frase-chefao", fx.visor);
    frase.textContent = "Uma oferta irrecusável.";
    fx.animar(frase, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 300, fill: "both" });

    await fx.esperar(900 + letras.length * 70 + 300);

    // Corta os fios
    fx.som("laser");
    fx.visor.querySelectorAll(".fx-fio").forEach((fio) => {
      fx.animar(fio, [{ transform: "scaleY(1)", opacity: 1 }, { transform: "scaleY(0)", opacity: 0 }], { duration: 250, fill: "forwards" });
    });
    await fx.esperar(500);
  },
});
