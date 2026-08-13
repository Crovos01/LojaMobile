import { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';

import api from '../services/api';

export default function Home({ navigation }) {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function carregarProdutos() {
    try {
      const resposta = await api.get('/products');

      console.log(resposta.data);

      setProdutos(resposta.data);
    } catch (erro) {
      console.log('Erro ao buscar produtos:', erro);
    }
  }

  function abrirProduto(produto) {
  navigation.navigate('ProdutoDetalhes', {
    produto: produto,
  });
}


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Loja Mobile</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => abrirProduto(item)}
          >
            <Image
              source={{ uri: item.thumbnail }}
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