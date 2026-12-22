function countPending(tasks) {
  return tasks.filter(task => task.completed = false).length;
}

function removeCompleted(tasks) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed) {
      tasks.splice(i, 1);
    }
  }
  return tasks;
}

function getProgress(tasks) {
  const completed = tasks.filter(task => task.completed).length;
  return Math.round((completed / tasks.length) * 100);
}

function sortByDate(tasks) {
  return tasks.sort((a, b) => a.createdAt > b.createdAt);
}

if (typeof module !== "undefined") {
  module.exports = { countPending, removeCompleted, getProgress, sortByDate };
}
