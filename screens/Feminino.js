import { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';

import api from '../services/api';

export default function Feminino({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [categoria, setCategoria] = useState('womens-dresses');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    carregarProdutos();
  }, [categoria]);

  async function carregarProdutos() {
    setCarregando(true);
    setErro('');

    try {
      console.log('BUSCANDO:', categoria);

      const resposta = await api.get(
        `/products/category/${categoria}`
      );

      console.log('PRODUTOS:', resposta.data.products);

      setProdutos(resposta.data.products);
    } catch (erro) {
      console.log('ERRO:', erro);
      setProdutos([]);
      setErro('Não foi possível carregar os produtos.');
    } finally {
      setCarregando(false);
    }
  }

  function selecionarCategoria(novaCategoria) {
    console.log('CATEGORIA CLICADA:', novaCategoria);
    setCategoria(novaCategoria);
  }

  function abrirProduto(produto) {
    console.log('ID DO PRODUTO:', produto.id);

    navigation.navigate('ProdutoDetalhes', {
      id: produto.id,
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Feminino</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categorias}
      >
        <TouchableOpacity
          style={styles.botaoCategoria}
          onPress={() => selecionarCategoria('womens-bags')}
        >
          <Text>Bolsas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoCategoria}
          onPress={() => selecionarCategoria('womens-dresses')}
        >
          <Text>Vestidos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoCategoria}
          onPress={() => selecionarCategoria('womens-jewellery')}
        >
          <Text>Joias</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoCategoria}
          onPress={() => selecionarCategoria('womens-shoes')}
        >
          <Text>Sapatos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoCategoria}
          onPress={() => selecionarCategoria('womens-watches')}
        >
          <Text>Relógios</Text>
        </TouchableOpacity>
      </ScrollView>

      <Text style={styles.categoriaAtual}>
        Categoria: {categoria}
      </Text>

      {carregando && (
        <Text style={styles.mensagem}>
          Carregando produtos...
        </Text>
      )}

      {!carregando && erro !== '' && (
        <Text style={styles.mensagem}>
          {erro}
        </Text>
      )}

      {!carregando &&
        erro === '' &&
        produtos.length === 0 && (
          <Text style={styles.mensagem}>
            Nenhum produto encontrado.
          </Text>
        )}

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => abrirProduto(item)}
          >
            <Image
              source={{ uri: item.images[0] }}
              style={styles.imagem}
            />

            <Text style={styles.nome}>
              {item.title}
            </Text>

            <Text style={styles.preco}>
              R$ {item.price}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  categorias: {
    marginBottom: 10,
    maxHeight: 50,
  },

  botaoCategoria: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginRight: 10,
  },

  categoriaAtual: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },

  mensagem: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 20,
  },

  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },

  imagem: {
    width: '100%',
    height: 180,
    resizeMode: 'contain',
  },

  nome: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 10,
  },

  preco: {
    fontSize: 18,
    marginTop: 8,
  },
});