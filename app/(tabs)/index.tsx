import { useAuth } from "@/lib/auth-context";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";

export default function Index() {
  const { signOut } = useAuth();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={style.home}>This is Home Screen</Text>

      <Button mode="text" icon={"logout"} onPress={signOut}>
        Sign Out
      </Button>
    </View>
  );
}

const style = StyleSheet.create({
  home: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
});
