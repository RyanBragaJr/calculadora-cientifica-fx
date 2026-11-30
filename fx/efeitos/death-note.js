// 📓 Death Note (homenagem): o visor vira a página de um caderno preto e o resultado é escrito à mão
CalcFX.registrar({
  id: "death-note",
  nome: "📓 Death Note",
  grupo: "Animes",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-caderno");

    const escrita = fx.criar("span", "fx-escrita", fx.elResultado);
    escrita.textContent = fx.texto;

    // A "caneta" revela o texto da esquerda para a direita
    fx.som("tick");
    await fx.animar(escrita, [
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0 0 0)" },
    ], { duration: 220 + fx.texto.length * 90, easing: "steps(12, end)", fill: "forwards" });

    fx.som("tick");
    await fx.esperar(700);
  },
});
