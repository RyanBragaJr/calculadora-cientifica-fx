// 🦋 Efeito Borboleta (homenagem): cada bater de asas muda os números, até a borboleta pousar no resultado certo
CalcFX.registrar({
  id: "efeito-borboleta",
  nome: "🦋 Efeito Borboleta",
  grupo: "Cinema",

  async rodar(fx) {
    const visor = fx.visor.getBoundingClientRect();
    const letras = fx.letras(fx.texto, "fx-letra");
    const finais = letras.map((l) => l.textContent);

    const borboleta = fx.criar("div", "fx-borboleta");
    fx.criar("div", "fx-asa fx-asa-esquerda", borboleta);
    fx.criar("div", "fx-asa fx-asa-direita", borboleta);

    // Voo em zigue-zague de um lado ao outro do visor
    const quadros = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      quadros.push({
        translate: `${visor.left - 20 + (visor.width + 10) * t}px ${visor.top + visor.height * 0.35 + Math.sin(t * Math.PI * 3) * 26}px`,
        offset: t,
      });
    }
    const voo = fx.animar(borboleta, quadros, { duration: 1300, easing: "ease-in-out", fill: "forwards" });

    // A cada batida de asas, o "caos" muda os dígitos
    for (let batida = 0; batida < 7 && !fx.cancelado; batida++) {
      letras.forEach((letra, i) => {
        if (/\d/.test(finais[i])) letra.textContent = Math.floor(Math.random() * 10);
      });
      fx.som("tick");
      await fx.esperar(150);
    }
    letras.forEach((letra, i) => { letra.textContent = finais[i]; });
    fx.animar(fx.elResultado, [{ filter: "blur(3px)" }, { filter: "blur(0)" }], { duration: 300 });

    await voo;
  },
});
