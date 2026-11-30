// =============================================================
// Calc FX · sons
//
// Todos os sons são "sintetizados" na hora com a Web Audio API:
// osciladores (tons) e ruído branco com filtro. Não há nenhum
// arquivo de áudio no projeto.
// =============================================================

const CalcFXSons = (() => {
  let audio = null;

  // O navegador só libera áudio depois de um clique da pessoa,
  // por isso o contexto é criado na primeira vez que um som toca
  function contexto() {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    return audio;
  }

  // Um tom que desliza de uma frequência para outra
  function tom({ tipo = "sine", de = 440, para = de, duracao = 0.2, volume = 0.12, atraso = 0 }) {
    const a = contexto();
    const inicio = a.currentTime + atraso;
    const oscilador = a.createOscillator();
    const ganho = a.createGain();

    oscilador.type = tipo;
    oscilador.frequency.setValueAtTime(de, inicio);
    oscilador.frequency.exponentialRampToValueAtTime(Math.max(para, 1), inicio + duracao);
    ganho.gain.setValueAtTime(volume, inicio);
    ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + duracao);

    oscilador.connect(ganho).connect(a.destination);
    oscilador.start(inicio);
    oscilador.stop(inicio + duracao + 0.05);
  }

  // Ruído branco passando por um filtro: explosões, vento, motor
  function ruido({ duracao = 0.4, volume = 0.2, filtro = 1200, atraso = 0 }) {
    const a = contexto();
    const inicio = a.currentTime + atraso;
    const amostras = Math.floor(a.sampleRate * duracao);
    const buffer = a.createBuffer(1, amostras, a.sampleRate);
    const dados = buffer.getChannelData(0);
    for (let i = 0; i < amostras; i++) dados[i] = Math.random() * 2 - 1;

    const fonte = a.createBufferSource();
    const passaBaixa = a.createBiquadFilter();
    const ganho = a.createGain();

    fonte.buffer = buffer;
    passaBaixa.type = "lowpass";
    passaBaixa.frequency.value = filtro;
    ganho.gain.setValueAtTime(volume, inicio);
    ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + duracao);

    fonte.connect(passaBaixa).connect(ganho).connect(a.destination);
    fonte.start(inicio);
  }

  const SONS = {
    clique: () => tom({ tipo: "triangle", de: 900, para: 650, duracao: 0.04, volume: 0.05 }),
    tick: () => tom({ tipo: "square", de: 1800, duracao: 0.02, volume: 0.025 }),
    onda: () => tom({ tipo: "sine", de: 220, para: 520, duracao: 0.6, volume: 0.1 }),
    whoosh: () => ruido({ duracao: 0.45, volume: 0.12, filtro: 2600 }),
    boom: () => {
      ruido({ duracao: 0.7, volume: 0.35, filtro: 380 });
      tom({ tipo: "sine", de: 130, para: 35, duracao: 0.55, volume: 0.3 });
    },
    tiro: () => {
      ruido({ duracao: 0.18, volume: 0.25, filtro: 1800 });
      tom({ tipo: "square", de: 220, para: 60, duracao: 0.15, volume: 0.08 });
    },
    motor: () => {
      tom({ tipo: "sawtooth", de: 70, para: 160, duracao: 0.5, volume: 0.06 });
      tom({ tipo: "sawtooth", de: 160, para: 110, duracao: 0.5, volume: 0.06, atraso: 0.5 });
    },
    rugido: () => {
      tom({ tipo: "sawtooth", de: 160, para: 55, duracao: 0.9, volume: 0.1 });
      ruido({ duracao: 0.9, volume: 0.12, filtro: 700 });
    },
    passo: () => tom({ tipo: "sine", de: 70, para: 30, duracao: 0.25, volume: 0.25 }),
    laser: () => tom({ tipo: "sawtooth", de: 1400, para: 180, duracao: 0.35, volume: 0.07 }),
    zumbido: () => tom({ tipo: "sawtooth", de: 95, para: 105, duracao: 0.8, volume: 0.05 }),
    beep: () => tom({ tipo: "square", de: 880, duracao: 0.08, volume: 0.05 }),
    zap: () => tom({ tipo: "square", de: 180, para: 1700, duracao: 0.3, volume: 0.06 }),
    sugar: () => tom({ tipo: "sine", de: 600, para: 40, duracao: 1.1, volume: 0.15 }),
    sucesso: () => {
      tom({ tipo: "triangle", de: 660, duracao: 0.12, volume: 0.08 });
      tom({ tipo: "triangle", de: 990, duracao: 0.2, volume: 0.08, atraso: 0.1 });
    },
    moeda: () => {
      tom({ tipo: "square", de: 1050, duracao: 0.07, volume: 0.05 });
      tom({ tipo: "square", de: 1400, duracao: 0.25, volume: 0.05, atraso: 0.07 });
    },
    sino: () => {
      tom({ tipo: "sine", de: 1250, duracao: 0.6, volume: 0.12 });
      tom({ tipo: "sine", de: 1250, duracao: 0.6, volume: 0.12, atraso: 0.25 });
    },
    energia: () => tom({ tipo: "sawtooth", de: 120, para: 900, duracao: 0.8, volume: 0.06 }),
    magia: () => [660, 880, 1100, 1320].forEach((de, i) => tom({ tipo: "sine", de, duracao: 0.25, volume: 0.07, atraso: i * 0.07 })),
    fogo: () => ruido({ duracao: 0.9, volume: 0.18, filtro: 900 }),
    waka: () => [0, 0.15, 0.3, 0.45].forEach((atraso, i) => tom({ tipo: "square", de: i % 2 ? 300 : 450, para: i % 2 ? 450 : 300, duracao: 0.12, volume: 0.04, atraso })),
    soco: () => {
      ruido({ duracao: 0.12, volume: 0.3, filtro: 600 });
      tom({ tipo: "sine", de: 160, para: 60, duracao: 0.15, volume: 0.25 });
    },
    suspense: () => [0, 0.35, 0.6, 0.8].forEach((atraso) => tom({ tipo: "sawtooth", de: 82, duracao: 0.18, volume: 0.08, atraso })),
  };

  return {
    tocar(nome) {
      try {
        SONS[nome]?.();
      } catch {
        // navegador sem Web Audio: a calculadora segue em silêncio
      }
    },
  };
})();
