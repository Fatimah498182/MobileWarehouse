
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

export default function ProfileScreen({ onLogout }) {

  const handleLogout = () => {

    Alert.alert(
      'Konfirmasi Logout',
      'Apakah kamu yakin ingin keluar dari akun?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Ya, Logout',
          onPress: onLogout,
        },
      ]
    );

  };

  return (
    <ScrollView style={styles.container}>

      <View style={styles.profileHeader}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            F
          </Text>
        </View>

        <Text style={styles.name}>
          Fatimah Az Zahra
        </Text>

        <Text style={styles.nim}>
          202413009
        </Text>

        <Text style={styles.prodi}>
          Sistem Informasi
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Informasi Akun
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>Nama</Text>
          <Text style={styles.value}>Fatimah Az Zahra</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>NIM</Text>
          <Text style={styles.value}>202413009</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Program Studi</Text>
          <Text style={styles.value}>Sistem Informasi</Text>
        </View>

      </View>

      <View style={styles.card}>

        <Text style={styles.sectionTitle}>
          Tentang Aplikasi
        </Text>

        <Text style={styles.description}>
          Mobile Warehouse Management System
          merupakan aplikasi pembelajaran React Native
          yang dikembangkan secara bertahap.
        </Text>

      </View>

      <Pressable
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  profileHeader: {
    alignItems: 'center',
    marginBottom: 25,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#D65386',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
  },

  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#873D5C',
  },

  nim: {
    fontSize: 13,
    color: '#D65386',
    marginTop: 4,
  },

  prodi: {
    fontSize: 13,
    color: '#876575',
    marginTop: 3,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#873D5C',
    marginBottom: 15,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F7D5E2',
  },

  label: {
    fontSize: 12,
    color: '#876575',
  },

  value: {
    fontSize: 12,
    fontWeight: '700',
    color: '#873D5C',
  },

  description: {
    fontSize: 13,
    lineHeight: 21,
    color: '#876575',
  },

  logoutButton: {
    height: 50,
    backgroundColor: '#D65386',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },

  logoutText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

});
