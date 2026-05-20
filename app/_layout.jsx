import React from 'react';

import { Stack } from 'expo-router';

import { Provider } from 'react-redux';

import { PersistGate } from 'redux-persist/integration/react';

import {
    View,
    ActivityIndicator,
} from 'react-native';

import {
    store,
    persistor,
} from '../store';

function Loader() {
    return (
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <ActivityIndicator size="large" />
        </View>
    );
}

export default function RootLayout() {
    return (
        <Provider store={store}>
            <PersistGate
                loading={<Loader />}
                persistor={persistor}
            >
                <Stack>
                    <Stack.Screen
                        name="index"
                        options={{
                            title: 'Каталог товарів',
                        }}
                    />

                    <Stack.Screen
                        name="details/[id]"
                        options={{
                            title: 'Деталі товару',
                        }}
                    />

                    <Stack.Screen
                        name="cart"
                        options={{
                            title: 'Кошик',
                        }}
                    />

                    <Stack.Screen
                        name="checkout"
                        options={{
                            title: 'Оформлення',
                        }}
                    />

                    <Stack.Screen
                        name="orders"
                        options={{
                            title: 'Історія замовлень',
                        }}
                    />
                </Stack>
            </PersistGate>
        </Provider>
    );
}