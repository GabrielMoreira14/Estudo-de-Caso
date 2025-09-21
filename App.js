import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Text, TouchableOpacity } from 'react-native';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CartSummary from './components/CartSummary';

// A lista de produtos e o produto do dia podem permanecer aqui ou em um arquivo separado de dados.
const produtos = [
  { id: '1', nome: 'Pão Francês', preco: 0.50 },
  { id: '2', nome: 'Leite Integral (1L)', preco: 4.50 },
  { id: '3', nome: 'Ovos (dúzia)', preco: 10.00 },
  { id: '4', nome: 'Café (500g)', preco: 15.00 },
  { id: '5', nome: 'Manteiga (200g)', preco: 8.00 },
  { id: '6', nome: 'Queijo Minas (fatia)', preco: 7.50 },
  { id: '7', nome: 'Sabão em Pó (1kg)', preco: 9.00 },
  { id: '8', nome: 'Água Mineral (500ml)', preco: 2.00 },
];

const produtoDoDia = produtos[Math.floor(Math.random() * produtos.length)];

export default function App() {
  const [carrinho, setCarrinho] = useState({});
  const [valorTotal, setValorTotal] = useState(0);

  useEffect(() => {
    let valor = 0;
    for (const itemId in carrinho) {
      valor += carrinho[itemId].produto.preco * carrinho[itemId].quantidade;
    }
    setValorTotal(valor);
  }, [carrinho]);

  const adicionarAoCarrinho = (produto) => {
    setCarrinho((carrinhoAtual) => {
      const novoCarrinho = { ...carrinhoAtual };
      if (novoCarrinho[produto.id]) {
        novoCarrinho[produto.id].quantidade += 1;
      } else {
        novoCarrinho[produto.id] = { produto, quantidade: 1 };
      }
      return novoCarrinho;
    });
  };

  const removerDoCarrinho = (produtoId) => {
    setCarrinho((carrinhoAtual) => {
      const novoCarrinho = { ...carrinhoAtual };
      if (novoCarrinho[produtoId]) {
        if (novoCarrinho[produtoId].quantidade > 1) {
          novoCarrinho[produtoId].quantidade -= 1;
        } else {
          delete novoCarrinho[produtoId];
        }
      }
      return novoCarrinho;
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* O componente Header agora lida com a exibição do título e subtítulo */}
      <Header />

      {/* Destaque do Produto do Dia */}
      <View style={styles.produtoDoDiaContainer}>
        <Text style={styles.produtoDoDiaTitulo}>Produto do Dia</Text>
        <Text style={styles.produtoDoDiaNome}>{produtoDoDia.nome}</Text>
        <Text style={styles.produtoDoDiaPreco}>R$ {produtoDoDia.preco.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={() => adicionarAoCarrinho(produtoDoDia)}>
          <Text style={styles.textoBotao}>Adicionar ao Carrinho</Text>
        </TouchableOpacity>
      </View>

      {/* O ProductList agora renderiza a lista de produtos */}
      <ProductList produtos={produtos} onAdicionar={adicionarAoCarrinho} />

      {/* O CartSummary mostra o resumo do carrinho */}
      <CartSummary
        carrinho={carrinho}
        valorTotal={valorTotal}
        onRemover={removerDoCarrinho}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingTop: 40,
  },
  produtoDoDiaContainer: {
    backgroundColor: '#FFEB3B',
    padding: 20,
    marginHorizontal: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FBC02D',
  },
  produtoDoDiaTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  produtoDoDiaNome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  produtoDoDiaPreco: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  botaoAdicionar: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 5,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});