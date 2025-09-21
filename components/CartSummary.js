import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

const CartSummary = ({ carrinho, valorTotal, onRemover }) => {
  const totalItens = Object.values(carrinho).reduce(
    (total, item) => total + item.quantidade,
    0
  );

  return (
    <View style={styles.resumoCarrinho}>
      <Text style={styles.secaoTitulo}>Resumo do Carrinho</Text>
      {Object.keys(carrinho).length > 0 ? (
        <View>
          {Object.values(carrinho).map((item) => (
            <View key={item.produto.id} style={styles.carrinhoItem}>
              <View>
                <Text style={styles.carrinhoItemNome}>
                  {item.produto.nome} (x{item.quantidade})
                </Text>
                <Text>
                  Total: R$ {(item.produto.preco * item.quantidade).toFixed(2)}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.botaoRemover}
                onPress={() => onRemover(item.produto.id)}>
                <Text style={styles.textoBotaoRemover}>Remover (1)</Text>
              </TouchableOpacity>
            </View>
          ))}
          <View style={styles.totalContainer}>
            <Text style={styles.totalItensTexto}>
              Itens no carrinho: {totalItens}
            </Text>
            <Text style={styles.valorTotalTexto}>
              Valor total: R$ {valorTotal.toFixed(2)}
            </Text>
          </View>
        </View>
      ) : (
        <Text style={styles.carrinhoVazio}>Seu carrinho está vazio.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  resumoCarrinho: {
    margin: 15,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  secaoTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  carrinhoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  carrinhoItemNome: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoRemover: {
    backgroundColor: '#e74c3c',
    padding: 8,
    borderRadius: 5,
  },
  textoBotaoRemover: {
    color: '#fff',
    fontWeight: 'bold',
  },
  totalContainer: {
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 10,
  },
  totalItensTexto: {
    fontSize: 16,
    color: '#666',
  },
  valorTotalTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginTop: 5,
  },
  carrinhoVazio: {
    fontStyle: 'italic',
    color: '#999',
  },
});

export default CartSummary;