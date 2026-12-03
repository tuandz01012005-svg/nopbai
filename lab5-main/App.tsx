import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


const Stack = createNativeStackNavigator();

// =====================================================
// DATA
// =====================================================

const bikes = [
  {
    id: 1,
    name: "Pinarello",
    category: "Roadbike",
    price: 1800,
    image: require("./assets/screen1.png"),
  },
  {
    id: 2,
    name: "Pina Mountai",
    category: "Mountain",
    price: 1700,
    image: require("./assets/screen2.png"),
  },
  {
    id: 3,
    name: "Pina Bike",
    category: "Roadbike",
    price: 1500,
    image: require("./assets/screen3.png"),
  },
  {
    id: 4,
    name: "Pinarello",
    category: "Roadbike",
    price: 1900,
    image: require("./assets/screen4.png"),
  },
  {
    id: 5,
    name: "Pinarello",
    category: "Mountain",
    price: 2700,
    image: require("./assets/screen5.png"),
  },
  {
    id: 6,
    name: "Pinarello",
    category: "Mountain",
    price: 1350,
    image: require("./assets/screen6.png"),
  },
];

// =====================================================
// SCREEN 1
// =====================================================

function Screen01({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.screen}>
        <View style={styles.welcomeCard}>

          <Text style={styles.welcomeText}>
            A premium online store for{"\n"}
            sporter and their stylish choice
          </Text>

          <View style={styles.heroBox}>
            <Image
              source={require('./assets/screen1.png')} 
              style={styles.heroBike}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.powerBike}>POWER BIKE</Text>
          <Text style={styles.shop}>SHOP</Text>

          <TouchableOpacity
            style={styles.getStarted}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Screen02")}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>

        </View>
      </View>
    </SafeAreaView>
  );
}

// =====================================================
// SCREEN 2
// =====================================================

function Screen02({ navigation }) {
  const [filter, setFilter] = useState("All");

  const filteredBikes =
    filter === "All"
      ? bikes
      : bikes.filter((bike) => bike.category === filter);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.screen}>

        <View style={styles.listContainer}>

          <Text style={styles.title}>
            The world's Best Bike
          </Text>

          {/* FILTER */}
          <View style={styles.filterRow}>
            {["All", "Roadbike", "Mountain"].map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.filterButton,
                  filter === item && styles.filterActive,
                ]}
                onPress={() => setFilter(item)}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === item && styles.filterTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* BIKE GRID */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.grid}
          >
            {filteredBikes.map((bike) => (
              <TouchableOpacity
                key={bike.id}
                style={styles.bikeCard}
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate("Screen03", {
                    bike,
                  })
                }
              >
                <View style={styles.cardImageBox}>

                  <Text style={styles.heart}>
                    ♡
                  </Text>

                  <Image
              source={bike.image}
              style={styles.detailImage}
              resizeMode="contain"
            />
                </View>

                <Text style={styles.bikeName}>
                  {bike.name}
                </Text>

                <Text style={styles.price}>
                  $ {bike.price}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

        </View>
      </View>
    </SafeAreaView>
  );
}

// =====================================================
// SCREEN 3
// =====================================================

function Screen03({ route, navigation }) {
  const { bike } = route.params;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.screen}>

        <View style={styles.detailContainer}>

          {/* BACK */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          {/* IMAGE */}
          <View style={styles.detailImageBox}>
            <Image
              source={bike.image}
              style={styles.detailImage}
              resizeMode="contain"
            />
          </View>

          {/* NAME */}
          <Text style={styles.detailName}>
            {bike.name}
          </Text>

          <View style={styles.discountRow}>
            <Text style={styles.discount}>
              15% OFF | 350$
            </Text>

            <Text style={styles.oldPrice}>
              449$
            </Text>
          </View>

          {/* DESCRIPTION */}
          <Text style={styles.descriptionTitle}>
            Description
          </Text>

          <Text style={styles.description}>
            It is a very important form of writing as we
            write almost everything in paragraphs, be it
            an answer, essay, story, emails, etc.
          </Text>

          {/* BOTTOM */}
          <View style={styles.bottomRow}>
            <TouchableOpacity style={styles.favorite}>
              <Text style={styles.favoriteText}>♡</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.addButton}>
              <Text style={styles.addText}>
                Add to card
              </Text>
            </TouchableOpacity>
          </View>

        </View>

      </View>
    </SafeAreaView>
  );
}

// =====================================================
// APP
// =====================================================

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#eeeeee"
      />

      <Stack.Navigator
        initialRouteName="Screen01"
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen
          name="Screen01"
          component={Screen01}
        />

        <Stack.Screen
          name="Screen02"
          component={Screen02}
        />

        <Stack.Screen
          name="Screen03"
          component={Screen03}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// =====================================================
// STYLES
// =====================================================

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#e9e9e9",
  },

  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e9e9e9",
  },

  // ================= SCREEN 1 =================

  welcomeCard: {
    width: "90%",
    height: "90%",
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 15,
    alignItems: "center",
    elevation: 3,
  },

  welcomeText: {
    marginTop: 28,
    textAlign: "center",
    fontSize: 11,
    lineHeight: 15,
    fontWeight: "600",
    color: "#111",
  },

  heroBox: {
    width: "100%",
    height: 205,
    backgroundColor: "#faeaea",
    borderRadius: 28,
    marginTop: 15,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  heroBike: {
    width: "95%",
    height: "95%",
  },

  powerBike: {
    marginTop: 10,
    fontSize: 13,
    fontWeight: "900",
    color: "#111",
  },

  shop: {
    fontSize: 13,
    fontWeight: "900",
    color: "#111",
  },

  getStarted: {
    position: "absolute",
    bottom: 30,
    left: 10,
    right: 10,
    height: 43,
    borderRadius: 25,
    backgroundColor: "#f23b3b",
    alignItems: "center",
    justifyContent: "center",
  },

  getStartedText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },

  // ================= SCREEN 2 =================

  listContainer: {
    width: "90%",
    height: "90%",
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 8,
    elevation: 3,
  },

  title: {
    color: "#ff3b3b",
    fontSize: 15,
    fontWeight: "800",
    marginTop: 14,
    marginLeft: 4,
  },

  filterRow: {
    flexDirection: "row",
    gap: 7,
    marginTop: 18,
    marginBottom: 10,
  },

  filterButton: {
    height: 27,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#ffc2c2",
    borderRadius: 3,
    justifyContent: "center",
  },

  filterActive: {
    backgroundColor: "#fff5f5",
  },

  filterText: {
    color: "#aaa",
    fontSize: 9,
  },

  filterTextActive: {
    color: "#ff4545",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 15,
  },

  bikeCard: {
    width: "48.5%",
    backgroundColor: "#fff8f0",
    borderRadius: 7,
    marginBottom: 8,
    paddingBottom: 8,
    elevation: 2,
    overflow: "hidden",
  },

  cardImageBox: {
    height: 115,
    backgroundColor: "#fff",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },

  cardImage: {
    width: "90%",
    height: "90%",
  },

  heart: {
    position: "absolute",
    zIndex: 10,
    top: 5,
    left: 7,
    fontSize: 18,
    color: "#777",
  },

  bikeName: {
    textAlign: "center",
    fontSize: 10,
    color: "#777",
    marginTop: 5,
  },

  price: {
    textAlign: "center",
    fontSize: 11,
    color: "#111",
    marginTop: 2,
  },

  // ================= SCREEN 3 =================

  detailContainer: {
    width: "90%",
    height: "90%",
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 7,
    elevation: 3,
  },

  backButton: {
    position: "absolute",
    zIndex: 20,
    left: 14,
    top: 12,
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },

  backText: {
    fontSize: 30,
    lineHeight: 30,
    color: "#222",
  },

  detailImageBox: {
    width: "100%",
    height: 205,
    backgroundColor: "#faeaea",
    marginTop: 0,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },

  detailImage: {
    width: "100%",
    height: "100%",
  },

  detailName: {
    fontSize: 18,
    color: "#111",
    marginTop: 12,
    marginLeft: 3,
    fontWeight: "500",
  },

  discountRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginLeft: 4,
  },

  discount: {
    fontSize: 11,
    color: "#444",
  },

  oldPrice: {
    fontSize: 11,
    color: "#222",
    marginLeft: 28,
    textDecorationLine: "line-through",
  },

  descriptionTitle: {
    fontSize: 13,
    color: "#111",
    fontWeight: "600",
    marginTop: 16,
    marginLeft: 4,
  },

  description: {
    fontSize: 11,
    color: "#777",
    lineHeight: 15,
    marginTop: 12,
    marginHorizontal: 4,
  },

  bottomRow: {
    position: "absolute",
    bottom: 17,
    left: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  favorite: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  favoriteText: {
    fontSize: 29,
    color: "#222",
  },

  addButton: {
    flex: 1,
    height: 43,
    backgroundColor: "#f23b3b",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 7,
  },

  addText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
});