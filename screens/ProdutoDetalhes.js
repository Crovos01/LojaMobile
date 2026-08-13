import { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { useDispatch } from 'react-redux';

import api from '../services/api';
import { adicionarProduto } from '../store/carrinhoSlice';

export default function ProdutoDetalhes({ route }) {
  const { id } = route.params || {};

  const dispatch = useDispatch();

  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    carregarProduto();
  }, [id]);

  async function carregarProduto() {
    if (!id) {
      console.log('ERRO: ID DO PRODUTO NÃO FOI ENVIADO');
      setCarregando(false);
      return;
    }

    try {
      console.log('BUSCANDO PRODUTO ID:', id);

      const resposta = await api.get(`/products/${id}`);

      console.log('PRODUTO RECEBIDO:', resposta.data);

      setProduto(resposta.data);
    } catch (erro) {
      console.log('ERRO AO BUSCAR PRODUTO:', erro);
      setProduto(null);
    } finally {
      setCarregando(false);
    }
  }

  function adicionarAoCarrinho() {
    dispatch(adicionarProduto(produto));

    console.log(
      'PRODUTO ADICIONADO AO CARRINHO:',
      produto.title
    );
  }

  if (carregando) {
    return (
      <View style={styles.container}>
        <Text style={styles.mensagem}>
          Carregando produto...
        </Text>
      </View>
    );
  }

  if (!produto) {
    return (
      <View style={styles.container}>
        <Text style={styles.mensagem}>
          Produto não encontrado.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
    >
      {produto.images && produto.images.length > 0 && (
        <Image
          source={{ uri: produto.images[0] }}
          style={styles.imagem}
        />
      )}

      <Text style={styles.nome}>
        {produto.title}
      </Text>

      <Text style={styles.preco}>
        R$ {produto.price.toFixed(2)}
      </Text>

      <Text style={styles.desconto}>
        Desconto: {produto.discountPercentage.toFixed(2)}%
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={adicionarAoCarrinho}
        activeOpacity={0.7}
      >
        <Text style={styles.textoBotao}>
          🛒 Adicionar ao carrinho
        </Text>
      </TouchableOpacity>

      <Text style={styles.categoria}>
        Categoria: {produto.category}
      </Text>

      <Text style={styles.descricao}>
        {produto.description}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  conteudo: {
    padding: 20,
    paddingBottom: 40,
  },

  imagem: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
  },

  nome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
  },

  preco: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
  },

  desconto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
    marginTop: 8,
  },

  botao: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 20,
  },

  textoBotao: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },

  categoria: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },

  descricao: {
    fontSize: 17,
    lineHeight: 25,
    marginTop: 15,
  },

  mensagem: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 50,
  },
});