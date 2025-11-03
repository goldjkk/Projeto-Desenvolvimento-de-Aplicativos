import AsyncStorage from '@react-native-async-storage/async-storage';

function diaAtual() {
  const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const hoje = new Date();
  return dias[hoje.getDay()];
}

// Garante que exista o objeto base com "Geral"
async function garantirBase() {
  const armazenado = await AsyncStorage.getItem('temposCategorias');
  if (!armazenado) {
    const base = {
      Geral: { total: 0, dias: { Seg: 0, Ter: 0, Qua: 0, Qui: 0, Sex: 0, Sáb: 0, Dom: 0 } },
    };
    await AsyncStorage.setItem('temposCategorias', JSON.stringify(base));
  } else {
    // Se já existe, garante que "Geral" esteja presente
    const dados = JSON.parse(armazenado);
    if (!dados.Geral) {
      dados.Geral = { total: 0, dias: { Seg: 0, Ter: 0, Qua: 0, Qui: 0, Sex: 0, Sáb: 0, Dom: 0 } };
      await AsyncStorage.setItem('temposCategorias', JSON.stringify(dados));
    }
  }
}

// Salva tempo dentro da categoria escolhida
export async function salvarTempo(minutos, categoria = 'Geral') {
  try {
    await garantirBase();
    const armazenado = await AsyncStorage.getItem('temposCategorias');
    const dados = armazenado ? JSON.parse(armazenado) : {};

    if (!dados[categoria]) {
      dados[categoria] = {
        total: 0,
        dias: { Seg: 0, Ter: 0, Qua: 0, Qui: 0, Sex: 0, Sáb: 0, Dom: 0 },
      };
    }

    const dia = diaAtual();
    dados[categoria].total += minutos;
    dados[categoria].dias[dia] += minutos;

    await AsyncStorage.setItem('temposCategorias', JSON.stringify(dados));
  } catch (erro) {
    console.log('Erro ao salvar tempo:', erro);
  }
}

// Lê todas as categorias
export async function lerCategorias() {
  try {
    await garantirBase();
    const armazenado = await AsyncStorage.getItem('temposCategorias');
    const dados = armazenado ? JSON.parse(armazenado) : {};
    return Object.keys(dados); // inclui "Geral"
  } catch (erro) {
    console.log('Erro ao ler categorias:', erro);
    return ['Geral'];
  }
}

// Lê dados de uma categoria
export async function lerDadosCategoria(categoria = 'Geral') {
  try {
    await garantirBase();
    const armazenado = await AsyncStorage.getItem('temposCategorias');
    const dados = armazenado ? JSON.parse(armazenado) : {};
    return (
      dados[categoria] || {
        total: 0,
        dias: { Seg: 0, Ter: 0, Qua: 0, Qui: 0, Sex: 0, Sáb: 0, Dom: 0 },
      }
    );
  } catch (erro) {
    console.log('Erro ao ler dados da categoria:', erro);
    return { total: 0, dias: { Seg: 0, Ter: 0, Qua: 0, Qui: 0, Sex: 0, Sáb: 0, Dom: 0 } };
  }
}

// Nome do usuário
export async function salvarNomeUsuario(nome) {
  try {
    await AsyncStorage.setItem('usuario', nome);
  } catch (erro) {
    console.log('Erro ao salvar nome:', erro);
  }
}

export async function lerNomeUsuario() {
  try {
    const nome = await AsyncStorage.getItem('usuario');
    return nome ? nome : '';
  } catch (erro) {
    console.log('Erro ao ler nome:', erro);
    return '';
  }
}

export async function zerarDados() {
  try {
    await AsyncStorage.clear();
    await garantirBase();
  } catch (erro) {
    console.log('Erro ao zerar dados:', erro);
  }
}
