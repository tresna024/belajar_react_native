import { Text, useColorScheme, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#2657dc",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          color: "white",
          shadowColor: "black",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.5,
          shadowRadius: 10,
          textAlign: "center",
          fontSize: 24,
        }}
      >
        Ini adalah sebuah permulaan
      </Text>

    </View>
  );
}
