// Efeito especial para erros (raiz de negativo, tan(90)...): o visor treme e pisca em vermelho
CalcFX.registrar({
  id: "erro",
  nome: "Erro",
  grupo: "especial",

  async rodar(fx) {
    fx.som("beep");
    fx.revelar();
    fx.marcar(fx.visor, "fx-alerta");
    await fx.tremer(fx.visor, 6, 380);
  },
});
