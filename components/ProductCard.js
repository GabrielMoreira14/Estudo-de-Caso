import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

const ProductCard = ({ produto, onAdicionar }) => {
  return (
    <View style={styles.produtoItem}>
      <Text style={styles.produtoNome}>{produto.nome}</Text>
      <Text style={styles.produtoPreco}>R$ {produto.preco.toFixed(2)}</Text>
      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => onAdicionar(produto)}>
        <Text style={styles.textoBotao}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  produtoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  produtoNome: {
    fontSize: 16,
    flex: 1,
  },
  produtoPreco: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginRight: 10,
  },
  botaoAdicionar: {
    backgroundColor: '#4CAF50',
    padding: 8,
    borderRadius: 5,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default ProductCard;