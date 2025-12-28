import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

const COLORS = {
  bg: "#F2F2F7",
  card: "#FFFFFF",
  primary: "#007AFF",
  text: "#1C1C1E",
  muted: "#8E8E93",
};

export default function TaskForm({ onSubmit }: any) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  function submit() {
    if (!title.trim()) return;

    onSubmit({
      title,
      description,
      status: "En cours",
      deadline: deadline ? deadline.toISOString() : null,
    });

    setTitle("");
    setDescription("");
    setDeadline(null);
  }

  function quick(days: number) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setDeadline(d);
  }

  return (
    <View style={styles.card}>
      <Text style={styles.section}>➕ Nouvelle tâche</Text>

      <Text style={styles.label}>Titre *</Text>
      <TextInput
        style={styles.input}
        placeholder="Titre de la tâche"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Ajouter des détails (optionnel)"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Date d’échéance</Text>

      <View style={styles.quickRow}>
        <Quick text="Aujourd’hui" onPress={() => quick(0)} />
        <Quick text="Demain" onPress={() => quick(1)} />
        <Quick text="+3 jours" onPress={() => quick(3)} />
      </View>

      <TouchableOpacity
        style={styles.dateBtn}
        onPress={() => setShowPicker(true)}
      >
        <Text style={{ color: COLORS.text }}>
          {deadline
            ? deadline.toLocaleDateString()
            : "Choisir une date personnalisée"}
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={deadline || new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={(_, d) => {
            setShowPicker(false);
            if (d) setDeadline(d);
          }}
        />
      )}

      <TouchableOpacity style={styles.addBtn} onPress={submit}>
        <Text style={styles.addText}>Ajouter la tâche</Text>
      </TouchableOpacity>
    </View>
  );
}

function Quick({ text, onPress }: any) {
  return (
    <TouchableOpacity style={styles.quickBtn} onPress={onPress}>
      <Text>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginVertical: 12,
  },
  section: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  label: {
    marginTop: 12,
    fontWeight: "600",
    color: COLORS.text,
  },
  input: {
    backgroundColor: "#F9F9FB",
    borderRadius: 10,
    padding: 12,
    marginTop: 6,
  },
  textArea: {
    height: 90,
    textAlignVertical: "top",
  },
  quickRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  quickBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "#EFEFF4",
  },
  dateBtn: {
    marginTop: 10,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#EFEFF4",
  },
  addBtn: {
    marginTop: 16,
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  addText: {
    color: "#fff",
    fontWeight: "600",
  },
});
