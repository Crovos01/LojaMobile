import { useSelector, useDispatch } from 'react-redux';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';

import {
  removerProduto,
  limparCarrinho,
} from '../store/carrinhoSlice';

export default function Carrinho() {
  const produtos = useSelector(
    (state) => state.carrinho.produtos
  );

  const dispatch = useDispatch();

  const total = produtos.reduce(
    (soma, produto) =>
      soma + produto.price * produto.quantidade,
    0
  );

  const quantidadeTotal = produtos.reduce(
    (soma, produto) =>
      soma + produto.quantidade,
    0
  );

  function removerDoCarrinho(id) {
    dispatch(removerProduto(id));
  }

  function limparTodos() {
    dispatch(limparCarrinho());
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Meu Carrinho
      </Text>

      {produtos.length === 0 ? (
        <Text style={styles.mensagem}>
          Seu carrinho está vazio.
        </Text>
      ) : (
        <>
          <FlatList
            data={produtos}
            keyExtractor={(item) =>
              item.id.toString()
            }
            renderItem={({ item }) => (
              <View style={styles.card}>
                {item.images && item.images.length > 0 && (
                  <Image
                    source={{ uri: item.images[0] }}
                    style={styles.imagem}
                  />
                )}

                <View style={styles.informacoes}>
                  <Text style={styles.nome}>
                    {item.title}
                  </Text>

                  <Text style={styles.preco}>
                    R$ {item.price.toFixed(2)}
                  </Text>

                  <Text style={styles.quantidadeProduto}>
                    Quantidade: {item.quantidade}
                  </Text>

                  <Text style={styles.subtotal}>
                    Subtotal: R$ {(item.price * item.quantidade).toFixed(2)}
                  </Text>

                  <TouchableOpacity
                    style={styles.botaoRemover}
                    onPress={() => removerDoCarrinho(item.id)}
                  >
                    <Text style={styles.textoRemover}>
                      Remover
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />

          <View style={styles.resumo}>
            <Text style={styles.quantidade}>
              Itens no carrinho: {quantidadeTotal}
            </Text>

            <Text style={styles.total}>
              Total: R$ {total.toFixed(2)}
            </Text>

            <TouchableOpacity
              style={styles.botaoLimpar}
              onPress={limparTodos}
            >
              <Text style={styles.textoLimpar}>
                Limpar carrinho
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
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

  mensagem: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 40,
  },

  card: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },

  imagem: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },

  informacoes: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },

  nome: {
    fontSize: 17,
    fontWeight: 'bold',
  },

  preco: {
    fontSize: 18,
    marginTop: 8,
  },

  quantidadeProduto: {
    fontSize: 16,
    marginTop: 6,
  },

  subtotal: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 6,
  },

  botaoRemover: {
    backgroundColor: '#ddd',
    padding: 8,
    borderRadius: 6,
    marginTop: 10,
    alignSelf: 'flex-start',
  },

  textoRemover: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  resumo: {
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 15,
    paddingBottom: 10,
  },

  quantidade: {
    fontSize: 16,
    color: '#666',
  },

  total: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
  },

  botaoLimpar: {
    backgroundColor: '#ff4444',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },

  textoLimpar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});