import { sendTask } from "./api";

export const syncTasks = async (tasks, updateTasks) => {
  const updatedTasks = [...tasks];

  for (let task of updatedTasks) {
    if (!task.synced) {
      try {
        await sendTask(task);
        task.synced = true;
      } catch (error) {
        console.log("Error sincronizando", error);
      }
    }
  }

  updateTasks(updatedTasks);
};