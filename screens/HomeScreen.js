
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

export default function HomeScreen() {

  const handleNotification = () => {
    Alert.alert(
      'Notifikasi',
      'Belum ada notifikasi baru.'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <View style={styles.header}>
        <View>
          <Text style={styles.smallText}>
            MOBILE WAREHOUSE
          </Text>

          <Text style={styles.title}>
            Dashboard
          </Text>
        </View>

        <Pressable
          style={styles.notification}
          onPress={handleNotification}
        >
          <Text style={styles.notificationIcon}>
            🔔
          </Text>
        </Pressable>
      </View>

      <View style={styles.welcomeCard}>
        <Text style={styles.welcome}>
          Halo, Fatimah!
        </Text>

        <Text style={styles.welcomeDescription}>
          Selamat datang di Mobile Warehouse
          Management System.
        </Text>

        <Text style={styles.warehouseName}>
          PT.202413009
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Ringkasan Gudang
      </Text>

      <View style={styles.statsContainer}>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📦</Text>
          <Text style={styles.statNumber}>120</Text>
          <Text style={styles.statLabel}>Barang</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📥</Text>
          <Text style={styles.statNumber}>35</Text>
          <Text style={styles.statLabel}>Barang Masuk</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📤</Text>
          <Text style={styles.statNumber}>18</Text>
          <Text style={styles.statLabel}>Barang Keluar</Text>
        </View>

      </View>

      <Text style={styles.sectionTitle}>
        Menu Utama
      </Text>

      <View style={styles.menuContainer}>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>📦</Text>
          <View>
            <Text style={styles.menuTitle}>
              Data Barang
            </Text>
            <Text style={styles.menuDescription}>
              Kelola data barang gudang
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>🔄</Text>
          <View>
            <Text style={styles.menuTitle}>
              Transaksi
            </Text>
            <Text style={styles.menuDescription}>
              Kelola barang masuk dan keluar
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>📋</Text>
          <View>
            <Text style={styles.menuTitle}>
              Riwayat
            </Text>
            <Text style={styles.menuDescription}>
              Lihat riwayat transaksi
            </Text>
          </View>
        </Pressable>

      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          Informasi
        </Text>

        <Text style={styles.infoText}>
          Gunakan aplikasi ini untuk mengelola
          data barang dan aktivitas gudang
          secara lebih terstruktur.
        </Text>
      </View>

      <Text style={styles.footer}>
        Mobile Warehouse Management System
      </Text>

      <Text style={styles.version}>
        Modul 2 • React Native + Expo
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 55,
    marginBottom: 20,
  },

  smallText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D65386',
    letterSpacing: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#873D5C',
    marginTop: 3,
  },

  notification: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationIcon: {
    fontSize: 20,
  },

  welcomeCard: {
    backgroundColor: '#D65386',
    borderRadius: 18,
    padding: 22,
    marginBottom: 25,
  },

  welcome: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },

  welcomeDescription: {
    color: '#FFF0F5',
    fontSize: 13,
    lineHeight: 20,
  },

  warehouseName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    marginTop: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#873D5C',
    marginBottom: 14,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },

  statCard: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingVertical: 17,
    alignItems: 'center',
  },

  statIcon: {
    fontSize: 24,
    marginBottom: 6,
  },

  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#D65386',
  },

  statLabel: {
    fontSize: 11,
    color: '#876575',
    marginTop: 4,
    textAlign: 'center',
  },

  menuContainer: {
    marginBottom: 20,
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  menuIcon: {
    fontSize: 27,
    marginRight: 15,
  },

  menuTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#873D5C',
  },

  menuDescription: {
    fontSize: 12,
    color: '#876575',
    marginTop: 3,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 25,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#873D5C',
    marginBottom: 8,
  },

  infoText: {
    fontSize: 13,
    color: '#876575',
    lineHeight: 20,
  },

  footer: {
    textAlign: 'center',
    color: '#A65D7B',
    fontSize: 12,
  },

  version: {
    textAlign: 'center',
    color: '#B58A9D',
    fontSize: 11,
    marginTop: 5,
    marginBottom: 30,
  },

});
