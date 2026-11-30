// 🌊 Demon Slayer (homenagem): um golpe em forma de onda d'água, no estilo das pinturas japonesas, corta o visor
CalcFX.registrar({
  id: "demon-slayer",
  nome: "🌊 Demon Slayer",
  grupo: "Animes",

  async rodar(fx) {
    const golpe = fx.criar("div", "fx-golpe-agua", fx.visor);
    golpe.innerHTML = `
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
        <path class="fx-golpe-fundo" d="M-10 80 C 60 10, 140 0, 200 40 S 280 90, 310 30"/>
        <path class="fx-golpe-brilho" d="M-10 80 C 60 10, 140 0, 200 40 S 280 90, 310 30"/>
      </svg>`;

    const tracos = golpe.querySelectorAll("path");
    fx.som("laser");
    await Promise.all([...tracos].map((traco) => {
      const comprimento = traco.getTotalLength();
      traco.style.strokeDasharray = comprimento;
      return fx.animar(traco, [{ strokeDashoffset: comprimento }, { strokeDashoffset: 0 }], { duration: 420, easing: "cubic-bezier(.5,0,.2,1)", fill: "forwards" });
    }));

    // Gotas espirrando e o resultado aparece
    fx.som("whoosh");
    const visor = fx.visor.getBoundingClientRect();
    fx.faiscas(visor.left + visor.width * 0.66, visor.top + visor.height * 0.4, { quantidade: 14, cores: ["#9be7ff", "#ffffff", "#4fc3f7"], distancia: 80, tamanho: 6 });
    fx.revelar();
    fx.animar(fx.elResultado, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 300, easing: "ease-out" });
    await fx.animar(golpe, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 250, fill: "forwards" });
  },
});
