// 🎰 Números rolando: cada dígito gira como num caça-níquel e para, um depois do outro
CalcFX.registrar({
  id: "rolando",
  nome: "🎰 Números rolando",
  grupo: "Clássicos",

  async rodar(fx) {
    const letras = fx.letras(fx.texto, "fx-letra fx-rolo");
    const digitos = letras.filter((span) => /\d/.test(span.textContent));
    const finais = digitos.map((span) => span.textContent);
    const passo = Math.min(90, 700 / Math.max(digitos.length, 1));
    const inicio = performance.now();
    let ultimaTroca = 0;

    await new Promise((resolver) => {
      function quadro(agora) {
        if (fx.cancelado) return resolver();
        const decorrido = agora - inicio;
        const trocar = agora - ultimaTroca > 45; // troca o número ~20 vezes por segundo
        if (trocar) ultimaTroca = agora;

        let girando = 0;
        digitos.forEach((span, i) => {
          if (decorrido < 250 + i * passo) {
            girando++;
            if (trocar) span.textContent = Math.floor(Math.random() * 10);
          } else if (!span.classList.contains("fx-parou")) {
            span.textContent = finais[i];
            span.classList.add("fx-parou");
            fx.som("tick");
          }
        });

        if (girando > 0) requestAnimationFrame(quadro);
        else resolver();
      }
      requestAnimationFrame(quadro);
    });

    await fx.esperar(250);
  },
});
