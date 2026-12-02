const missionControl = {
  projectStatusCards: 'project_status_cards.html',
  taskList: 'task_list.html'
};

// Initialize the application
function init() {
  // Load project status cards
  fetch(missionControl.projectStatusCards).then(response => {
    if (response.ok) {
      response.text().then(text => {
        // Insert into appropriate section of the page
        document.getElementById('project-status').innerHTML = text;
      });
    }
  });

  // Load task list
  fetch(missionControl.taskList).then(response => {
    if (response.ok) {
      response.text().then(text => {
        // Insert into appropriate section of the page
        document.getElementById('task-entry').innerHTML = text;
      });
    }
  });
}

// Start the application
init();