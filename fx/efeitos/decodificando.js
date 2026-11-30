// 🧬 Decodificando: o visor vira um terminal hacker (homenagem a Mr. Robot)
// e o resultado aparece embaralhado até ser "decifrado" da esquerda para a direita
CalcFX.registrar({
  id: "decodificando",
  nome: "🧬 Decodificando (Mr. Robot)",
  grupo: "Clássicos",

  async rodar(fx) {
    const SIMBOLOS = "01#$%&@<>/\\ABCDEF?";
    const sorteio = () => SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)];

    fx.marcar(fx.visor, "fx-hacker");
    const letras = fx.letras(fx.texto, "fx-letra");
    const finais = letras.map((span) => span.textContent);
    const passo = Math.min(70, 650 / letras.length);
    const inicio = performance.now();
    let ultimaTroca = 0;

    await new Promise((resolver) => {
      function quadro(agora) {
        if (fx.cancelado) return resolver();
        const decorrido = agora - inicio;
        const trocar = agora - ultimaTroca > 40;
        if (trocar) ultimaTroca = agora;

        let embaralhadas = 0;
        letras.forEach((span, i) => {
          if (decorrido < 200 + i * passo) {
            embaralhadas++;
            if (trocar) span.textContent = sorteio();
          } else if (span.textContent !== finais[i]) {
            span.textContent = finais[i];
            fx.som("tick");
          }
        });

        if (embaralhadas > 0) requestAnimationFrame(quadro);
        else resolver();
      }
      requestAnimationFrame(quadro);
    });

    await fx.esperar(350);
  },
});
