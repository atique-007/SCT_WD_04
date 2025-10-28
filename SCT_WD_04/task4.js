    const addBtn = document.getElementById('addBtn');
    const taskInput = document.getElementById('taskInput');
    const taskDateTime = document.getElementById('taskDateTime');
    const taskList = document.getElementById('taskList');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function saveTasks() {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function createTaskElement(taskObj, index) {
      const li = document.createElement('li');
      if (taskObj.completed) li.classList.add('completed');

      const taskContent = document.createElement('div');
      taskContent.innerHTML = `<strong>${taskObj.text}</strong><br><span class="datetime">${taskObj.dateTime || ''}</span>`;

      const actions = document.createElement('div');
      actions.className = "task-actions";
      actions.innerHTML = `
        <button class="complete">✅</button>
        <button class="edit">✏️</button>
        <button class="delete">🗑️</button>
      `;

      li.appendChild(taskContent);
      li.appendChild(actions);

      actions.querySelector('.complete').onclick = () => {
        taskObj.completed = !taskObj.completed;
        li.classList.toggle('completed');
        saveTasks();
      };

      actions.querySelector('.edit').onclick = () => {
        const newTask = prompt("Edit task:", taskObj.text);
        if (newTask !== null && newTask.trim() !== "") {
          taskObj.text = newTask;
          taskContent.innerHTML = `<strong>${taskObj.text}</strong><br><span class="datetime">${taskObj.dateTime || ''}</span>`;
          saveTasks();
        }
      };

      actions.querySelector('.delete').onclick = () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      };

      return li;
    }

    function renderTasks() {
      taskList.innerHTML = "";
      tasks.forEach((task, index) => {
        const li = createTaskElement(task, index);
        taskList.appendChild(li);
      });
    }

    addBtn.addEventListener('click', () => {
      const taskText = taskInput.value.trim();
      const dateTime = taskDateTime.value;

      if (taskText === "") {
        alert("Please enter a task!");
        return;
      }

      const newTask = {
        text: taskText,
        dateTime: dateTime,
        completed: false
      };

      tasks.push(newTask);
      saveTasks();
      renderTasks();

      taskInput.value = "";
      taskDateTime.value = "";
    });
    renderTasks();