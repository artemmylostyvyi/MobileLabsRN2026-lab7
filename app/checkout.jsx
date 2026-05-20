import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
} from 'react-native';

import { router } from 'expo-router';

import {
    useDispatch,
    useSelector,
} from 'react-redux';

import { clearCart } from '../store/cart/cartSlice';
import { saveUserData } from '../store/users/usersSlice';
import { addOrder } from '../store/orders/ordersSlice';

export default function CheckoutScreen() {
    const dispatch = useDispatch();

    const cartItems = useSelector(
        (state) => state.cart.items
    );

    const savedUserData = useSelector(
        (state) => state.users.checkoutData
    );

    const [fullName, setFullName] = useState(savedUserData.fullName);
    const [email, setEmail] = useState(savedUserData.email);
    const [phone, setPhone] = useState(savedUserData.phone);
    const [address, setAddress] = useState(savedUserData.address);

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const handleSubmit = () => {
        if (!fullName || !email || !phone || !address) {
            Alert.alert(
                'Помилка',
                'Заповніть усі поля'
            );

            return;
        }

        if (cartItems.length === 0) {
            Alert.alert(
                'Помилка',
                'Кошик порожній'
            );

            return;
        }

        const order = {
            id: Date.now().toString(),
            date: new Date().toLocaleString(),
            products: cartItems,
            total,
            user: {
                fullName,
                email,
                phone,
                address,
            },
        };

        dispatch(saveUserData({
            fullName,
            email,
            phone,
            address,
        }));

        dispatch(addOrder(order));
        dispatch(clearCart());

        Alert.alert(
            'Успішно',
            'Замовлення оформлено'
        );

        router.replace('/orders');
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>
                Оформлення замовлення
            </Text>

            <Text style={styles.label}>
                ПІБ
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Введіть ПІБ"
                value={fullName}
                onChangeText={setFullName}
            />

            <Text style={styles.label}>
                Email
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Введіть email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
            />

            <Text style={styles.label}>
                Телефон
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Введіть телефон"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
            />

            <Text style={styles.label}>
                Адреса
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Введіть адресу"
                value={address}
                onChangeText={setAddress}
            />

            <Text style={styles.total}>
                До сплати: {total} грн
            </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={handleSubmit}
            >
                <Text style={styles.buttonText}>
                    Підтвердити замовлення
                </Text>
            </TouchableOpacity>
        </ScrollView>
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
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 25,
    },

    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 6,
        color: '#333',
    },

    input: {
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#ddd',
    },

    total: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
    },

    button: {
        backgroundColor: '#28a745',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 40,
    },

    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: 'bold',
    },
});