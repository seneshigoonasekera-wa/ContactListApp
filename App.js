import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  StatusBar,
} from "react-native";

const contacts = [
  {
    id: "1",
    name: "Amal Perera",
    phone: "0771234567",
  },
  {
    id: "2",
    name: "Nimal Silva",
    phone: "0712345678",
  },
  {
    id: "3",
    name: "Kasun Fernando",
    phone: "0763456789",
  },
  {
    id: "4",
    name: "Ayesha Perera",
    phone: "0754567890",
  },
  {
    id: "5",
    name: "Dinuka Jayasinghe",
    phone: "0785678901",
  },
  {
    id: "6",
    name: "Malith Gunawardena",
    phone: "0726789012",
  },
  {
    id: "7",
    name: "Sachini Silva",
    phone: "0747890123",
  },
  {
    id: "8",
    name: "Tharindu Perera",
    phone: "0708901234",
  },
  {
    id: "9",
    name: "Hiruni Fernando",
    phone: "0779012345",
  },
  {
    id: "10",
    name: "Ravindu Dias",
    phone: "0710123456",
  },
];

export default function App() {
  const [search, setSearch] = useState("");

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.labText}>CSI2114 • LAB 05</Text>

        <Text style={styles.title}>
          Contact Directory
        </Text>

        <Text style={styles.subtitle}>
          Search and find your contacts quickly
        </Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search contacts..."
        placeholderTextColor="#74819a"
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.contactCount}>
        {filteredContacts.length} contact
        {filteredContacts.length !== 1 ? "s" : ""}
      </Text>

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.contactCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.name.charAt(0)}
              </Text>
            </View>

            <View style={styles.contactDetails}>
              <Text style={styles.contactName}>
                {item.name}
              </Text>

              <Text style={styles.contactPhone}>
                ☎ {item.phone}
              </Text>
            </View>

            <View style={styles.statusDot} />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>
              🔍
            </Text>

            <Text style={styles.emptyText}>
              No contacts found
            </Text>

            <Text style={styles.emptySubText}>
              Try searching using another name.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#030712",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  header: {
    marginBottom: 24,
  },

  labText: {
    color: "#4f7cff",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 2.5,
    marginBottom: 8,
  },

  title: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 0.8,
  },

  subtitle: {
    color: "#77829a",
    fontSize: 14,
    fontWeight: "400",
    letterSpacing: 0.3,
    marginTop: 7,
  },

  searchInput: {
    backgroundColor: "#0b1220",
    color: "#ffffff",
    borderWidth: 1,
    borderColor: "#16213a",
    borderRadius: 15,
    paddingHorizontal: 17,
    paddingVertical: 14,
    fontSize: 16,
    fontWeight: "500",
    letterSpacing: 0.3,
    marginBottom: 12,
  },

  contactCount: {
    color: "#66738d",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.5,
    marginBottom: 12,
  },

  listContainer: {
    paddingBottom: 30,
  },

  contactCard: {
    backgroundColor: "#0b1220",
    borderWidth: 1,
    borderColor: "#17223b",
    borderRadius: 17,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#142f72",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  avatarText: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  contactDetails: {
    flex: 1,
  },

  contactName: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.4,
  },

  contactPhone: {
    color: "#7b8db6",
    fontSize: 14,
    fontWeight: "400",
    letterSpacing: 0.5,
    marginTop: 6,
  },

  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#4f7cff",
  },

  emptyContainer: {
    alignItems: "center",
    marginTop: 80,
  },

  emptyIcon: {
    fontSize: 42,
    marginBottom: 15,
  },

  emptyText: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  emptySubText: {
    color: "#6f7c95",
    fontSize: 14,
    fontWeight: "400",
    letterSpacing: 0.3,
    marginTop: 8,
    textAlign: "center",
  },
});