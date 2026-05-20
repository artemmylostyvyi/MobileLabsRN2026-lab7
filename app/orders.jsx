import React from 'react';

import {
    View,
    Text,
    FlatList,
    StyleSheet,
} from 'react-native';

import { useSelector } from 'react-redux';

export default function OrdersScreen() {
    const orders = useSelector(
        (state) => state.orders.items
    );

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.date}>
                Дата: {item.date}
            </Text>

            <Text style={styles.total}>
                Загальна сума: {item.total} грн
            </Text>

            <Text style={styles.subtitle}>
                Товари:
            </Text>

            {item.products.map((product) => (
                <Text
                    key={product.id}
                    style={styles.product}
                >
                    • {product.name} x {product.quantity} = {product.price * product.quantity} грн
                </Text>
            ))}
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Історія замовлень
            </Text>

            {orders.length === 0 ? (
                <Text style={styles.empty}>
                    Замовлень ще немає
                </Text>
            ) : (
                <FlatList
                    data={orders}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 50,
        backgroundColor: '#f5f5f5',
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },

    empty: {
        fontSize: 20,
        textAlign: 'center',
        marginTop: 40,
        color: '#777',
    },

    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 14,
        marginBottom: 14,
        elevation: 3,
    },

    date: {
        fontSize: 16,
        marginBottom: 8,
        color: '#444',
    },

    total: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#007bff',
        marginBottom: 10,
    },

    subtitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 6,
    },

    product: {
        fontSize: 15,
        marginBottom: 4,
    },
});