import React from 'react';

import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { router } from 'expo-router';

import {
    useDispatch,
    useSelector,
} from 'react-redux';

import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
} from '../store/cart/cartSlice';

export default function CartScreen() {
    const dispatch = useDispatch();

    const cartItems = useSelector(
        (state) => state.cart.items
    );

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.name}>
                {item.name}
            </Text>

            <Text style={styles.text}>
                Ціна: {item.price} грн
            </Text>

            <Text style={styles.text}>
                Кількість: {item.quantity}
            </Text>

            <Text style={styles.total}>
                Сума: {item.price * item.quantity} грн
            </Text>

            <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.smallButton}
                    onPress={() => dispatch(decreaseQuantity(item.id))}
                >
                    <Text style={styles.buttonText}>-</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.smallButton}
                    onPress={() => dispatch(increaseQuantity(item.id))}
                >
                    <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => dispatch(removeFromCart(item.id))}
                >
                    <Text style={styles.buttonText}>
                        Видалити
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Кошик
            </Text>

            {cartItems.length === 0 ? (
                <Text style={styles.empty}>
                    Кошик порожній
                </Text>
            ) : (
                <>
                    <FlatList
                        data={cartItems}
                        keyExtractor={(item) => item.id}
                        renderItem={renderItem}
                    />

                    <Text style={styles.finalTotal}>
                        Загальна сума: {total} грн
                    </Text>

                    <TouchableOpacity
                        style={styles.checkoutButton}
                        onPress={() => router.push('/checkout')}
                    >
                        <Text style={styles.buttonText}>
                            Оформити замовлення
                        </Text>
                    </TouchableOpacity>
                </>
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

    name: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },

    text: {
        fontSize: 16,
        marginBottom: 4,
    },

    total: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#007bff',
        marginTop: 5,
    },

    actions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 14,
        alignItems: 'center',
    },

    smallButton: {
        backgroundColor: '#007bff',
        width: 42,
        height: 42,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },

    deleteButton: {
        backgroundColor: '#dc3545',
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 10,
    },

    finalTotal: {
        fontSize: 22,
        fontWeight: 'bold',
        marginVertical: 15,
        textAlign: 'center',
    },

    checkoutButton: {
        backgroundColor: '#28a745',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
    },

    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});