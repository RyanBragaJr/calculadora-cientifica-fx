// 🟩 Matrix (homenagem): chuva de código verde no visor; os dígitos do resultado "caem" e se fixam
CalcFX.registrar({
  id: "matrix",
  nome: "🟩 Matrix",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-matrix");

    // A chuva é desenhada num <canvas> dentro do visor
    const canvas = fx.criar("canvas", "fx-matrix-chuva", fx.visor);
    const escala = window.devicePixelRatio || 1;
    const largura = fx.visor.clientWidth;
    const altura = fx.visor.clientHeight;
    canvas.width = largura * escala;
    canvas.height = altura * escala;
    const pincel = canvas.getContext("2d");
    pincel.scale(escala, escala);

    const SIMBOLOS = "アイウエオカキクケコサシスセソタチツテト0123456789";
    const tamanho = 14;
    const colunas = Array.from({ length: Math.ceil(largura / tamanho) }, () => Math.random() * -20);
    const inicio = performance.now();

    const chuva = new Promise((resolver) => {
      function quadro(agora) {
        if (fx.cancelado || agora - inicio > 1300) return resolver();
        pincel.fillStyle = "rgba(2, 10, 6, 0.25)"; // rastro que vai apagando
        pincel.fillRect(0, 0, largura, altura);
        pincel.font = `${tamanho}px "JetBrains Mono", monospace`;
        colunas.forEach((y, i) => {
          pincel.fillStyle = Math.random() > 0.9 ? "#d7ffe9" : "#2bff88";
          pincel.fillText(SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)], i * tamanho, y * tamanho);
          colunas[i] = y * tamanho > altura && Math.random() > 0.9 ? 0 : y + 0.6;
        });
        requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    });

    fx.som("tick");
    await fx.esperar(450);

    // Os dígitos do resultado caem um a um
    const letras = fx.letras(fx.texto, "fx-letra fx-matrix-letra");
    letras.forEach((letra, i) => {
      fx.animar(letra, [
        { transform: "translateY(-70px)", opacity: 0 },
        { transform: "translateY(0)", opacity: 1 },
      ], { duration: 320, delay: i * 60, easing: "cubic-bezier(.3,1.4,.5,1)", fill: "both" });
    });

    await chuva;
  },
});
