import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';

export default function App() {
  const menuItems = [
    {
      id: 1,
      name: 'อเมริกาโน่',
      desc: 'กาแฟดำ เข้มข้น หอมกรุ่น',
      price: '45 ฿',
      icon: '☕',
    },
    {
      id: 2,
      name: 'ลาเต้',
      desc: 'กาแฟผสมนมสด นุ่มละมุน',
      price: '50 ฿',
      icon: '🥛',
    },
    {
      id: 3,
      name: 'ชาเขียวนม',
      desc: 'มัทฉะแท้ หวานน้อยได้',
      price: '45 ฿',
      icon: '🍵',
    },
    {
      id: 4,
      name: 'โกโก้เย็น',
      desc: 'โกโก้เข้ม ๆ ชื่นใจ',
      price: '40 ฿',
      icon: '🍫',
    },
    {
      id: 5,
      name: 'คาปูชิโน่',
      desc: 'กาแฟหอมกรุ่น ฟองนมนุ่มฟู',
      price: '50 ฿',
      icon: '🫧',
    },
    {
      id: 6,
      name: 'มอคค่าเย็น',
      desc: 'กาแฟผสานช็อกโกแลตหวานกำลังดี',
      price: '55 ฿',
      icon: '🤎',
    },
    {
      id: 7,
      name: 'ชาไทยเย็น',
      desc: 'ชาซีลอนหอมมัน สดชื่นทุกแก้ว',
      price: '45 ฿',
      icon: '🧋',
    },
    {
      id: 8,
      name: 'ชามะนาว',
      desc: 'เปรี้ยวหวานสดชื่น ดับกระหาย',
      price: '40 ฿',
      icon: '🍋',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#63452C" />

      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={require('./assets/icon.png')}
            style={styles.logo}
          />
        </View>

        <View style={styles.headerTextContainer}>
          <Text style={styles.shopName}>NC Coffee</Text>
          <Text style={styles.shopTagline}>กาแฟสดหน้าวิทยาลัย</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {menuItems.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.iconBox}>
              <Text style={styles.iconEmoji}>{item.icon}</Text>
            </View>

            <View style={styles.menuInfo}>
              <Text style={styles.menuName}>{item.name}</Text>
              <Text style={styles.menuDesc}>{item.desc}</Text>
            </View>

            <Text style={styles.menuPrice}>{item.price}</Text>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>เปิดบริการทุกวัน 07:30 - 16:30 น.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EFEA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#63452C',
    paddingVertical: 20,
    paddingHorizontal: 18,
  },
  logoContainer: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    overflow: 'hidden',
  },
  logo: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },
  headerTextContainer: {
    flex: 1,
  },
  shopName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  shopTagline: {
    fontSize: 13,
    color: '#E6D7C8',
    marginTop: 2,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F8F4F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconEmoji: {
    fontSize: 24,
  },
  menuInfo: {
    flex: 1,
  },
  menuName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D2016',
  },
  menuDesc: {
    fontSize: 12,
    color: '#7A6A5D',
    marginTop: 2,
  },
  menuPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#63452C',
    marginLeft: 8,
  },
  footer: {
    marginTop: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#8C7A6B',
  },
});