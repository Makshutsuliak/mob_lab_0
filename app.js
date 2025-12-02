import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import TaskInput from './components/TaskInput';
import TaskItem from './components/TaskItem';
import { loadTasks, saveTasks } from './utils/storage';

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks().then((stored) => {
      if (stored) setTasks(stored);
    });
  }, []);

  const addTask = (text) => {
    if (!text.trim()) return;
    const newTasks = [...tasks, { id: Date.now().toString(), text }];
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const deleteTask = (id) => {
    const newTasks = tasks.filter((t) => t.id !== id);
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 ToDo List</Text>

      <TaskInput onAdd={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem item={item} onDelete={() => deleteTask(item.id)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
});
