import React from 'react';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import ProductCard from './ProductCard';

const ProductList = ({ produtos, onAdicionar }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.secaoTitulo}>Nossos Produtos</Text>
      <FlatList
        data={produtos}
        renderItem={({ item }) => (
          <ProductCard produto={item} onAdicionar={onAdicionar} />
        )}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 15,
    marginBottom: 20,
  },
  secaoTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
});

export default ProductList;