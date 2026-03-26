import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';

const menuCards = [
  { id: '1', icone: require('./img/carteirinha.png'), titulo: 'Ver carteirinha', cor: '#e8f4fd', badge: null },
  { id: '2', icone: require('./img/rede_amiga.png'), titulo: 'Rede Amiga', cor: '#e8f4fd'},
  { id: '3', icone: require('./img/barilife_plus.png'), titulo: 'Barilife Plus (Em Breve)', cor: '#fdf8e1', badge: null },
];

const secoes = [
  { id: '1', titulo: 'Medidas', icone: require('./img/medidas.png'), conteudo: 'Peso: 150 kg\nAltura: 190 cm' },
  { id: '2', titulo: 'Já fez a Cirurgia Bariátrica?', icone: require('./img/cirurgia.png'), conteudo: 'Sim ▼' },
  { id: '3', titulo: 'Cirurgia', icone: require('./img/cirurgia.png'), conteudo: 'Bypass / Gastroplastia em "Y de Roux"\n02/2017' },
  { id: '4', titulo: 'Hospital', icone: require('./img/cirurgia.png'), conteudo: 'HOSPITAL MARCELLINO CHAMPAGNAT' },
];

const rodapeItens = [
  { id: '1', icone: require('./img/inicio.png'), label: 'Início', central: false },
  { id: '2', icone: require('./img/locais.png'), label: 'Locais', central: false },
  { id: '3', icone: require('./img/perfil.png'), label: '', central: true },
  { id: '4', icone: require('./img/agenda.png'), label: 'Agenda', central: false },
  { id: '5', icone: require('./img/menu.png'), label: 'Menu', central: false },
];

const estilos = StyleSheet.create({
  fundo: {
    backgroundColor: '#f0f0f0',
    flex: 1,
    paddingTop: 25,
  },
  cabecalho: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25, 
  },
  nomeUsuario: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 12,
    color: '#333',
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderRadius: 10,
  },
  menuCardEsquerda: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuCardTitulo: {
    color: '#1976d2',
    fontSize: 15,
    marginLeft: 10,
  },
  badge: {
    backgroundColor: '#4caf50',
    color: 'white',
    fontSize: 11,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden',
    marginLeft: 10,
  },
  seta: {
    color: '#1976d2',
    fontSize: 20,
    fontWeight: 'bold',
  },
  corpo: {
    flex: 1,
    marginTop: 10,
  },
  secaoTitulo: {
    color: '#4caf50',
    fontWeight: 'bold',
    fontSize: 14,
    paddingHorizontal: 15,
    paddingTop: 14,
    paddingBottom: 6,
  },
  secaoItem: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginBottom: 4,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderLeftWidth: 3,
    borderLeftColor: '#4caf50',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  secaoTexto: {
    color: '#444',
    fontSize: 13,
    marginLeft: 10,
    flexShrink: 1,
  },
  rodape: {
    backgroundColor: 'white',
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  rodapeItem: {
    alignItems: 'center',
    flex: 1,
  },
  rodapeLabel: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },
  botaoCentral: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1976d2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
});

function App() {
  return (
    <View style={estilos.fundo}>

      {/* Cabeçalho */}
      <View style={estilos.cabecalho}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image source={require('./img/avatar.png')} style={estilos.avatar} />
          <Text style={estilos.nomeUsuario}>New Cleiton</Text>
        </View>
        <Image source={require('./img/dispositivo.png')} style={{ width: 24, height: 24, resizeMode: 'contain' }} />
      </View>

      {/* Cards de menu */}
      {menuCards.map(card => (
        <View key={card.id} style={[estilos.menuCard, { backgroundColor: card.cor }]}>
          <View style={estilos.menuCardEsquerda}>
            <Image source={card.icone} style={{ width: 24, height: 24, resizeMode: 'contain' }} />
            <Text style={estilos.menuCardTitulo}>{card.titulo}</Text>
            {card.badge && <Text style={estilos.badge}>{card.badge}</Text>}
          </View>
          <Text style={estilos.seta}>›</Text>
        </View>
      ))}

      {/* Corpo com seções */}
      <ScrollView style={estilos.corpo}>
        {secoes.map(secao => (
          <View key={secao.id}>
            <Text style={estilos.secaoTitulo}>{secao.titulo}</Text>
            <View style={estilos.secaoItem}>
              <Image source={secao.icone} style={{ width: 24, height: 24, resizeMode: 'contain' }} />
              <Text style={estilos.secaoTexto}>{secao.conteudo}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Rodapé de navegação */}
      <View style={estilos.rodape}>
        {rodapeItens.map(item =>
          item.central ? (
            <View key={item.id} style={estilos.rodapeItem}>
              <View style={estilos.botaoCentral}>
                <Image source={item.icone} style={{ width: 26, height: 26, resizeMode: 'contain' }} />
              </View>
            </View>
          ) : (
            <View key={item.id} style={estilos.rodapeItem}>
              <Image source={item.icone} style={{ width: 22, height: 22, resizeMode: 'contain' }} />
              <Text style={estilos.rodapeLabel}>{item.label}</Text>
            </View>
          )
        )}
      </View>

    </View>
  );
}

export default App;
