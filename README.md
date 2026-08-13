Claro, mano. Copia **tudo dentro do bloco** e cola no `README.md`. Fiz sem emojis nem acentos para evitar aquela cagada de codificação do Windows.

````markdown
# Loja Mobile

Aplicativo mobile de e-commerce desenvolvido em React Native com Expo como projeto academico.

O aplicativo permite visualizar produtos por categorias, consultar detalhes dos produtos atraves de uma API REST, adicionar produtos ao carrinho e realizar o fluxo de login e logout.

## Funcionalidades

- Login com validacao dos campos
- Listagem de produtos masculinos
- Listagem de produtos femininos
- Filtro por categorias
- Consulta de detalhes do produto
- Exibicao das imagens dos produtos
- Exibicao de preco e desconto
- Adicao de produtos ao carrinho
- Remocao de produtos do carrinho
- Limpeza do carrinho
- Calculo do total do carrinho
- Logout
- Navegacao entre as telas

## Tecnologias utilizadas

- React Native
- Expo SDK 54
- React Navigation
- Native Stack
- Material Top Tabs
- Axios
- Redux Toolkit
- React Redux
- JavaScript

## API

O projeto utiliza a API REST DummyJSON para obtencao dos produtos.

Base da API:

https://dummyjson.com

As requisicoes sao realizadas utilizando Axios.

Exemplo de consulta de produto:

```text
https://dummyjson.com/products/{id}
````

## Categorias

### Masculino

* Camisetas - mens-shirts
* Sapatos - mens-shoes
* Relogios - mens-watches

### Feminino

* Bolsas - womens-bags
* Vestidos - womens-dresses
* Joias - womens-jewellery
* Sapatos - womens-shoes
* Relogios - womens-watches

## Fluxo do aplicativo

```text
Login
  |
  v
Loja Mobile
  |
  +-- Masculino
  |     |
  |     +-- Produtos
  |           |
  |           +-- Detalhes
  |
  +-- Feminino
  |     |
  |     +-- Produtos
  |           |
  |           +-- Detalhes
  |
  +-- Carrinho
        |
        +-- Produtos
        +-- Remover
        +-- Limpar carrinho
        +-- Total
```

## Gerenciamento do carrinho

O carrinho e gerenciado utilizando Redux Toolkit.

O estado global contem os produtos adicionados ao carrinho.

Principais acoes:

* adicionarProduto
* removerProduto
* limparCarrinho

## Estrutura do projeto

```text
LojaMobile/
|
+-- assets/
|   +-- adaptive-icon.png
|   +-- favicon.png
|   +-- icon.png
|   +-- splash-icon.png
|
+-- screens/
|   +-- Login.js
|   +-- Masculino.js
|   +-- Feminino.js
|   +-- ProdutoDetalhes.js
|   +-- Carrinho.js
|
+-- services/
|   +-- api.js
|
+-- store/
|   +-- carrinhoSlice.js
|   +-- store.js
|
+-- App.js
+-- index.js
+-- app.json
+-- package.json
+-- package-lock.json
+-- README.md
```

## Como executar

### 1. Instalar as dependencias

Dentro da pasta do projeto:

```bash
npm install
```

### 2. Iniciar o Expo

```bash
npx expo start
```

### 3. Executar no celular

Instale o Expo Go no dispositivo Android ou iOS e escaneie o QR Code exibido pelo Expo.

Tambem e possivel executar utilizando um emulador compativel.

## Login

O login possui validacao dos campos de e-mail e senha.

Para entrar no aplicativo, basta preencher os campos e selecionar "Entrar".

Nao existe autenticacao real com servidor. O login foi desenvolvido como uma simulacao para o projeto academico.

## Produtos

Os produtos sao carregados dinamicamente atraves da API DummyJSON.

O aplicativo possui duas categorias principais:

* Masculino
* Feminino

Cada categoria possui suas respectivas subcategorias.

Ao selecionar um produto, o aplicativo envia o ID do produto para a tela de detalhes.

A tela de detalhes realiza uma nova consulta na API utilizando esse ID.

## Carrinho

Os produtos podem ser adicionados ao carrinho atraves da tela de detalhes.

O carrinho permite:

* Visualizar os produtos adicionados
* Remover produtos
* Limpar o carrinho
* Visualizar a quantidade de itens
* Visualizar o valor total

O estado do carrinho e armazenado globalmente utilizando Redux Toolkit.

## Logout

O aplicativo possui um botao "Sair" na tela principal.

Ao utilizar o logout, o usuario retorna para a tela de Login.

## Projeto academico

O projeto demonstra conhecimentos em:

* Desenvolvimento mobile com React Native
* Navegacao entre telas
* Consumo de APIs REST
* Requisicoes HTTP com Axios
* Gerenciamento de estado com Redux Toolkit
* Desenvolvimento de interfaces mobile
* Organizacao de um projeto React Native

## Observacoes

Os produtos apresentados no aplicativo sao obtidos dinamicamente atraves da API DummyJSON.

O projeto nao possui funcionalidades de cadastro, edicao ou exclusao de produtos, pois essas funcionalidades nao fazem parte dos requisitos da atividade.
