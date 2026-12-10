
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';

// DATA BARANG
const products = [
  {
    id: '1',
    code: 'BRG001',
    name: 'Laptop Lenovo',
    category: 'Elektronik',
    stock: 15,
  },
  {
    id: '2',
    code: 'BRG002',
    name: 'Keyboard Mechanical',
    category: 'Aksesoris',
    stock: 30,
  },
  {
    id: '3',
    code: 'BRG003',
    name: 'Mouse Wireless',
    category: 'Aksesoris',
    stock: 45,
  },
  {
    id: '4',
    code: 'BRG004',
    name: 'Monitor 24 Inch',
    category: 'Elektronik',
    stock: 12,
  },
  {
    id: '5',
    code: 'BRG005',
    name: 'Printer Epson',
    category: 'Elektronik',
    stock: 10,
  },
  {
    id: '6',
    code: 'BRG006',
    name: 'Kertas A4',
    category: 'ATK',
    stock: 100,
  },
  {
    id: '7',
    code: 'BRG007',
    name: 'Pulpen',
    category: 'ATK',
    stock: 150,
  },
  {
    id: '8',
    code: 'BRG008',
    name: 'Flashdisk 64GB',
    category: 'Aksesoris',
    stock: 25,
  },

  // 7 BARANG BARU - TUGAS 1

  {
    id: '9',
    code: 'BRG009',
    name: 'Scanner Canon',
    category: 'Elektronik',
    stock: 8,
  },
  {
    id: '10',
    code: 'BRG010',
    name: 'Smartphone Samsung',
    category: 'Elektronik',
    stock: 20,
  },
  {
    id: '11',
    code: 'BRG011',
    name: 'Kamera Canon',
    category: 'Elektronik',
    stock: 10,
  },
  {
    id: '12',
    code: 'BRG012',
    name: 'Headset Bluetooth',
    category: 'Aksesoris',
    stock: 25,
  },
  {
    id: '13',
    code: 'BRG013',
    name: 'Buku Tulis',
    category: 'ATK',
    stock: 75,
  },
  {
    id: '14',
    code: 'BRG014',
    name: 'Meja Kantor',
    category: 'Furniture',
    stock: 12,
  },
  {
    id: '15',
    code: 'BRG015',
    name: 'Kursi Kantor',
    category: 'Furniture',
    stock: 18,
  },
];

// KATEGORI BARANG - TUGAS 2

const categories = [
  'Semua',
  'Elektronik',
  'Aksesoris',
  'ATK',
  'Furniture',
];

// FILTER KONDISI STOK - BONUS 20

const stockFilters = [
  'Semua Stok',
  'Stok Tersedia',
  'Stok Menipis',
  'Stok Habis',
];

export default function ProductScreen() {

  // STATE SEARCH
  const [search, setSearch] = useState('');

  // STATE KATEGORI
  const [category, setCategory] = useState('Semua');

  // STATE FILTER KONDISI STOK
  const [stockFilter, setStockFilter] = useState('Semua Stok');

  // SEARCH, FILTER KATEGORI, DAN FILTER STOK

  const filteredProducts = products.filter((item) => {

    const keyword = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.code.toLowerCase().includes(keyword);

    const matchesCategory =
      category === 'Semua' ||
      item.category === category;

    // Memeriksa kondisi stok barang
    const matchesStock =
      stockFilter === 'Semua Stok' ||
      (stockFilter === 'Stok Tersedia' && item.stock > 10) ||
      (stockFilter === 'Stok Menipis' &&
        item.stock >= 1 &&
        item.stock <= 10) ||
      (stockFilter === 'Stok Habis' && item.stock === 0);

    return matchesSearch && matchesCategory && matchesStock;

  });

  // DETAIL BARANG

  const handleDetail = (item) => {

    Alert.alert(
      'Detail Barang',
      `Kode Barang : ${item.code}\n\n` +
      `Nama Barang : ${item.name}\n\n` +
      `Kategori : ${item.category}\n\n` +
      `Stok : ${item.stock}`
    );

  };

  // MENAMPILKAN ITEM BARANG

  const renderItem = ({ item }) => (

    <Pressable
      style={styles.card}
      onPress={() => handleDetail(item)}
    >

      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📦</Text>
      </View>

      <View style={styles.info}>

        <Text style={styles.code}>
          {item.code}
        </Text>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.categoryText}>
          {item.category}
        </Text>

      </View>

      <View style={styles.stockBox}>

        <Text style={styles.stockNumber}>
          {item.stock}
        </Text>

        <Text style={styles.stockText}>
          {item.stock === 0
            ? 'Habis'
            : item.stock <= 10
              ? 'Menipis'
              : 'Tersedia'}
        </Text>

      </View>

    </Pressable>

  );

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Data Barang
      </Text>

      <Text style={styles.subtitle}>
        Kelola inventori barang gudang
      </Text>

      {/* SEARCH */}

      <View style={styles.searchContainer}>

        <Text style={styles.searchIcon}>
          🔍
        </Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Cari kode atau nama barang..."
          placeholderTextColor="#b58a9b"
          value={search}
          onChangeText={setSearch}
        />

      </View>

      {/* FILTER KATEGORI */}

      <Text style={styles.filterTitle}>
        Filter Kategori
      </Text>

      <View style={styles.categoryContainer}>

        {categories.map((item) => (

          <Pressable
            key={item}
            style={[
              styles.categoryButton,
              category === item &&
                styles.categoryButtonActive,
            ]}
            onPress={() => setCategory(item)}
          >

            <Text
              style={[
                styles.categoryButtonText,
                category === item &&
                  styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>

          </Pressable>

        ))}

      </View>

      {/* FILTER KONDISI STOK - BONUS 20 */}

      <Text style={styles.filterTitle}>
        Filter Kondisi Stok
      </Text>

      <View style={styles.stockFilterContainer}>

        {stockFilters.map((item) => (

          <Pressable
            key={item}
            style={[
              styles.stockFilterButton,
              stockFilter === item &&
                styles.stockFilterButtonActive,
            ]}
            onPress={() => setStockFilter(item)}
          >

            <Text
              style={[
                styles.stockFilterText,
                stockFilter === item &&
                  styles.stockFilterTextActive,
              ]}
            >
              {item}
            </Text>

          </Pressable>

        ))}

      </View>

      {/* JUMLAH HASIL */}

      <View style={styles.resultContainer}>

        <Text style={styles.resultText}>
          {filteredProducts.length} barang ditemukan
        </Text>

        {search.length > 0 && (

          <Text style={styles.searchResult}>
            Pencarian: "{search}"
          </Text>

        )}

      </View>

      {/* DAFTAR BARANG */}

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}

        ListEmptyComponent={

          <View style={styles.emptyContainer}>

            <Text style={styles.emptyIcon}>
              📦
            </Text>

            <Text style={styles.emptyTitle}>
              Barang tidak ditemukan
            </Text>

            <Text style={styles.emptyText}>
              Coba gunakan kata kunci atau
              kategori yang berbeda.
            </Text>

          </View>

        }

      />

    </View>

  );

}

// STYLE PINK

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff5f8',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#783b55',
  },

  subtitle: {
    fontSize: 13,
    color: '#a4778c',
    marginTop: 5,
    marginBottom: 18,
  },

  searchContainer: {
    height: 50,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#f5d4e1',
  },

  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#783b55',
  },

  filterTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#783b55',
    marginBottom: 10,
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },

  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f5d4e1',
  },

  categoryButtonActive: {
    backgroundColor: '#e879a5',
    borderColor: '#e879a5',
  },

  categoryButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#a4778c',
  },

  categoryButtonTextActive: {
    color: '#ffffff',
  },

  // STYLE FILTER KONDISI STOK

  stockFilterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },

  stockFilterButton: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f5d4e1',
  },

  stockFilterButtonActive: {
    backgroundColor: '#e879a5',
    borderColor: '#e879a5',
  },

  stockFilterText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#a4778c',
  },

  stockFilterTextActive: {
    color: '#ffffff',
  },

  resultContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
  },

  resultText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#783b55',
  },

  searchResult: {
    fontSize: 11,
    color: '#d65d8e',
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f8dce7',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#ffe4ee',
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 24,
  },

  info: {
    flex: 1,
    marginLeft: 13,
  },

  code: {
    fontSize: 10,
    fontWeight: '700',
    color: '#d65d8e',
  },

  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#783b55',
    marginTop: 2,
  },

  categoryText: {
    fontSize: 11,
    color: '#a4778c',
    marginTop: 3,
  },

  stockBox: {
    alignItems: 'center',
    marginLeft: 10,
  },

  stockNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#e879a5',
  },

  stockText: {
    fontSize: 10,
    color: '#a4778c',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },

  emptyIcon: {
    fontSize: 50,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#783b55',
  },

  emptyText: {
    fontSize: 13,
    color: '#a4778c',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 7,
  },

});
