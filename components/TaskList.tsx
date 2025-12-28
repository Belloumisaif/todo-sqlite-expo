import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const COLORS = {
  card: "#fff",
  primary: "#007AFF",
  danger: "#FF3B30",
};

export default function TaskList({ tasks, onDelete, onToggle }: any) {
  return (
    <View>
      {tasks.map((t: any) => (
        <View key={t.id} style={styles.card}>
          <Text style={styles.title}>{t.title}</Text>
          {t.description ? <Text>{t.description}</Text> : null}

          {t.deadline && (
            <Text style={styles.deadline}>
              📅 {new Date(t.deadline).toLocaleDateString()}
            </Text>
          )}

          <View style={styles.row}>
            <TouchableOpacity onPress={() => onToggle(t)}>
              <Text style={{ color: COLORS.primary }}>{t.status}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => onDelete(t.id)}>
              <Text style={{ color: COLORS.danger }}>Supprimer</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginVertical: 6,
  },
  title: {
    fontWeight: "700",
    fontSize: 16,
  },
  deadline: {
    marginTop: 4,
    color: "#8E8E93",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
});
