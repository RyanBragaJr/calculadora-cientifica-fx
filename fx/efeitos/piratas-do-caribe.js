// 🧭 Piratas do Caribe (homenagem): a bússola gira sem rumo até apontar para o tesouro: o resultado, em ouro
CalcFX.registrar({
  id: "piratas-do-caribe",
  nome: "🧭 Piratas do Caribe",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-mapa");
    const bussola = fx.criar("div", "fx-bussola", fx.visor);
    const agulha = fx.criar("div", "fx-agulha", bussola);

    await fx.animar(bussola, [{ transform: "translateY(-50%) scale(0)" }, { transform: "translateY(-50%) scale(1)" }], { duration: 250, fill: "forwards" });

    // Gira sem rumo...
    fx.som("tick");
    await fx.animar(agulha, [
      { rotate: "0deg" }, { rotate: "200deg" }, { rotate: "90deg" }, { rotate: "420deg" }, { rotate: "450deg" },
    ], { duration: 1000, easing: "ease-in-out", fill: "forwards" });

    // ...e aponta para o resultado (à direita)
    fx.som("moeda");
    fx.revelar();
    const resultado = fx.elResultado.getBoundingClientRect();
    fx.faiscas(resultado.left + resultado.width / 2, resultado.top + resultado.height / 2, { quantidade: 10, cores: ["#ffd166", "#fff3c4"], distancia: 50, tamanho: 5 });
    await fx.animar(fx.elResultado, [
      { color: "#ffd166", textShadow: "0 0 12px #ffb347", transform: "scale(.7)" },
      { color: "#ffd166", textShadow: "0 0 12px #ffb347", transform: "scale(1)", offset: 0.5 },
      { color: "#e6edf3", textShadow: "0 0 0 transparent", transform: "scale(1)" },
    ], { duration: 900 });
  },
});
