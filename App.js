
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

export default function App() {
  const handlePress = () => {
    Alert.alert(
      'Mobile Warehouse',
      'Project berhasil dijalankan!'
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.icon}>📦</Text>

      <Text style={styles.title}>
        Mobile Warehouse
      </Text>

      <Text style={styles.subtitle}>
        Management System
      </Text>

      <Text style={styles.description}>
        Aplikasi mobile untuk membantu pengelolaan
        data dan aktivitas gudang.
      </Text>

      {/* Identitas Mahasiswa */}
      <View style={styles.profile}>
        <Text style={styles.profileTitle}>
          Identitas Mahasiswa
        </Text>

        <Text style={styles.info}>
          Nama: Fatimah Az Zahra
        </Text>

        <Text style={styles.info}>
          NIM: 202413009
        </Text>

        <Text style={styles.info}>
          Program Studi: Sistem Informasi
        </Text>
      </View>

      {/* Informasi Gudang */}
      <View style={styles.warehouse}>
        <Text style={styles.warehouseTitle}>
          Gudang Simulasi
        </Text>

        <Text style={styles.warehouseName}>
          Gudang Sejahtera
        </Text>

        <View style={styles.statistic}>
          <Text style={styles.statNumber}>
            120
          </Text>

          <Text style={styles.statLabel}>
            Barang Aktif
          </Text>
        </View>
      </View>

      {/* Tombol Mulai Aplikasi */}
      <Pressable
        style={styles.button}
        onPress={handlePress}
      >
        <Text style={styles.buttonText}>
          Mulai Aplikasi
        </Text>
      </Pressable>

      <Text style={styles.footer}>
        Modul 1 — Project Initialization
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  icon: {
    fontSize: 55,
    marginBottom: 10,
  },

  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#873D5C',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D66B91',
    marginTop: 4,
  },

  description: {
    fontSize: 13,
    lineHeight: 21,
    color: '#876575',
    textAlign: 'center',
    marginTop: 14,
    marginBottom: 20,
  },

  profile: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F7D5E2',
  },

  profileTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#873D5C',
    marginBottom: 10,
  },

  info: {
    fontSize: 13,
    color: '#876575',
    marginBottom: 6,
  },

  warehouse: {
    width: '100%',
    backgroundColor: '#FADCE8',
    padding: 16,
    borderRadius: 15,
    marginBottom: 20,
  },

  warehouseTitle: {
    fontSize: 13,
    color: '#A65D7B',
  },

  warehouseName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#873D5C',
    marginTop: 4,
  },

  statistic: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#EFC0D3',
    paddingTop: 10,
  },

  statNumber: {
    fontSize: 25,
    fontWeight: '800',
    color: '#D65386',
  },

  statLabel: {
    fontSize: 12,
    color: '#A65D7B',
  },

  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#D65386',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  footer: {
    marginTop: 20,
    fontSize: 12,
    color: '#B58A9D',
  },
});
