import React from 'react';

import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
} from 'react-native';

import { useLocalSearchParams } from 'expo-router';

import {
    useDispatch,
    useSelector,
} from 'react-redux';

import { addToCart } from '../../store/cart/cartSlice';

export default function ProductDetailsScreen() {
    const { id } = useLocalSearchParams();

    const dispatch = useDispatch();

    const product = useSelector((state) =>
        state.products.items.find(
            (item) => item.id === id
        )
    );

    if (!product) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>
                    Товар не знайдено
                </Text>
            </View>
        );
    }

    const handleAddToCart = () => {
        dispatch(addToCart(product));

        Alert.alert(
            'Кошик',
            'Товар додано до кошика'
        );
    };

    return (
        <ScrollView style={styles.container}>
            <Image
                source={{ uri: product.image }}
                style={styles.image}
            />

            <View style={styles.content}>
                <Text style={styles.name}>
                    {product.name}
                </Text>

                <Text style={styles.price}>
                    {product.price} грн
                </Text>

                <Text style={styles.description}>
                    {product.fullDescription}
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleAddToCart}
                >
                    <Text style={styles.buttonText}>
                        Додати до кошика
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },

    image: {
        width: '100%',
        height: 280,
    },

    content: {
        padding: 20,
    },

    name: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    price: {
        fontSize: 24,
        color: '#007bff',
        fontWeight: 'bold',
        marginBottom: 20,
    },

    description: {
        fontSize: 17,
        lineHeight: 25,
        color: '#333',
        marginBottom: 25,
    },

    button: {
        backgroundColor: '#28a745',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
    },

    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: 'bold',
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    error: {
        fontSize: 22,
        fontWeight: 'bold',
    },
});