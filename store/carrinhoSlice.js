import { createSlice } from '@reduxjs/toolkit';

const carrinhoSlice = createSlice({
  name: 'carrinho',

  initialState: {
    produtos: [],
  },

  reducers: {
    adicionarProduto: (state, action) => {
      const produtoExistente = state.produtos.find(
        (produto) => produto.id === action.payload.id
      );

      if (produtoExistente) {
        produtoExistente.quantidade += 1;
      } else {
        state.produtos.push({
          ...action.payload,
          quantidade: 1,
        });
      }
    },

    removerProduto: (state, action) => {
      state.produtos = state.produtos.filter(
        (produto) => produto.id !== action.payload
      );
    },

    limparCarrinho: (state) => {
      state.produtos = [];
    },
  },
});

export const {
  adicionarProduto,
  removerProduto,
  limparCarrinho,
} = carrinhoSlice.actions;

export default carrinhoSlice.reducer;