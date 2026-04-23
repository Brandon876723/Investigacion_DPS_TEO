import { sendTask } from "./api";

export const syncTasks = async (tasks, updateTasks) => {
  try {
    const syncedTasks = [];
    for (const task of tasks) {
      if (!task.synced) {
        await sendTask(task);
        syncedTasks.push({ ...task, synced: true });
      } else {
        syncedTasks.push(task);
      }
    }
    await updateTasks(syncedTasks);
    return true; // éxito
  } catch (error) {
    console.log("Error sincronizando", error);
    throw error; // para que el catch en App.js lo capture
  }
};