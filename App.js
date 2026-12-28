
import React, { useEffect, useState } from 'react';

import {
  Text,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import ProductScreen from './screens/ProductScreen';
import TransactionScreen from './screens/TransactionScreen';
import ProfileScreen from './screens/ProfileScreen';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';

const Tab = createBottomTabNavigator();

export default function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [showRegister, setShowRegister] = useState(false);

  const [checkingLogin, setCheckingLogin] = useState(true);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {

    try {

      const status =
        await AsyncStorage.getItem(
          '@student_app_logged_in'
        );

      if (status === 'true') {
        setIsLoggedIn(true);
      }

    } catch (error) {

      console.log(error);

    } finally {

      setCheckingLogin(false);

    }

  };

  const handleLogout = async () => {

    await AsyncStorage.removeItem(
      '@student_app_logged_in'
    );

    setIsLoggedIn(false);

  };

  if (checkingLogin) {
    return null;
  }

  if (showRegister) {
    return (
      <RegisterScreen
        onRegisterSuccess={() =>
          setShowRegister(false)
        }
        onBackToLogin={() =>
          setShowRegister(false)
        }
      />
    );
  }

  if (!isLoggedIn) {
    return (
      <LoginScreen
        onLogin={() =>
          setIsLoggedIn(true)
        }
        onRegister={() =>
          setShowRegister(true)
        }
      />
    );
  }

  return (
    <NavigationContainer>

      <Tab.Navigator
        screenOptions={{
          headerShown: false,

          tabBarStyle: {
            height: 70,
            paddingTop: 2,
            paddingBottom: 10,
          },

          tabBarActiveTintColor: '#1769aa',
          tabBarInactiveTintColor: '#8a949e',

          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          },
        }}
      >

        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>

              </Text>
            ),
          }}
        />

        <Tab.Screen
          name="Barang"
          component={ProductScreen}
          options={{
            tabBarLabel: 'Barang',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>

              </Text>
            ),
          }}
        />

        <Tab.Screen
          name="Transaksi"
          component={TransactionScreen}
          options={{
            tabBarLabel: 'Transaksi',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>

              </Text>
            ),
          }}
        />

        <Tab.Screen
          name="Profil"
          children={() => (
            <ProfileScreen onLogout={handleLogout} />
          )}
          options={{
            tabBarLabel: 'Profil',
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>

              </Text>
            ),
          }}
        />

      </Tab.Navigator>

    </NavigationContainer>
  );
}
