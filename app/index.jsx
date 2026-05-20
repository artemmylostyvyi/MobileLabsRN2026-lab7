import React from 'react';

import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';

import {
    Link,
    router,
} from 'expo-router';

import {
    useDispatch,
    useSelector,
} from 'react-redux';

import { addToCart } from '../store/cart/cartSlice';

export default function CatalogScreen() {
    const dispatch = useDispatch();

    const products = useSelector(
        (state) => state.products.items
    );

    const cartItems = useSelector(
        (state) => state.cart.items
    );

    const cartCount = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));

        Alert.alert(
            'Кошик',
            'Товар додано до кошика'
        );
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Link
                href={`/details/${item.id}`}
                asChild
            >
                <TouchableOpacity>
                    <Image
                        source={{ uri: item.image }}
                        style={styles.image}
                    />

                    <View style={styles.info}>
                        <Text style={styles.name}>
                            {item.name}
                        </Text>

                        <Text style={styles.description}>
                            {item.description}
                        </Text>

                        <Text style={styles.price}>
                            {item.price} грн
                        </Text>
                    </View>
                </TouchableOpacity>
            </Link>

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddToCart(item)}
            >
                <Text style={styles.addButtonText}>
                    Додати до кошика
                </Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.topBar}>
                <Text style={styles.title}>
                    Каталог
                </Text>

                <TouchableOpacity
                    style={styles.cartButton}
                    onPress={() => router.push('/cart')}
                >
                    <Text style={styles.cartText}>
                        Кошик ({cartCount})
                    </Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.ordersButton}
                onPress={() => router.push('/orders')}
            >
                <Text style={styles.ordersText}>
                    Історія замовлень
                </Text>
            </TouchableOpacity>

            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
            />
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

    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
    },

    cartButton: {
        backgroundColor: '#007bff',
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 10,
    },

    cartText: {
        color: '#fff',
        fontWeight: 'bold',
    },

    ordersButton: {
        backgroundColor: '#222',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 15,
    },

    ordersText: {
        color: '#fff',
        fontWeight: 'bold',
    },

    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 18,
        overflow: 'hidden',
        elevation: 3,
    },

    image: {
        width: '100%',
        height: 170,
    },

    info: {
        padding: 15,
    },

    name: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 6,
    },

    description: {
        fontSize: 15,
        color: '#555',
        marginBottom: 8,
    },

    price: {
        fontSize: 18,
        color: '#007bff',
        fontWeight: 'bold',
    },

    addButton: {
        backgroundColor: '#28a745',
        padding: 14,
        alignItems: 'center',
    },

    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});