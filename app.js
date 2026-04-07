      (function() {
        const taskInputElement = document.getElementById("taskInputField");
        const taskListParent = document.getElementById("taskContainerList");

        function buildTaskItem(taskContent) {
          const listItem = document.createElement("li");
          
          const taskSpan = document.createElement("span");
          taskSpan.className = "taskText";
          const taskTextNode = document.createTextNode(taskContent);
          taskSpan.appendChild(taskTextNode);
          
          const actionWrapper = document.createElement("div");
          actionWrapper.className = "btnGroup";
          
          const editButton = document.createElement("button");
          const editLabel = document.createTextNode("✏️ Edit");
          editButton.appendChild(editLabel);
          editButton.className = "editAction";
          
          const deleteButton = document.createElement("button");
          const deleteLabel = document.createTextNode("🗑 Delete");
          deleteButton.appendChild(deleteLabel);
          deleteButton.className = "deleteAction";
          
          actionWrapper.appendChild(editButton);
          actionWrapper.appendChild(deleteButton);
          
          listItem.appendChild(taskSpan);
          listItem.appendChild(actionWrapper);
          
          editButton.setAttribute("data-role", "editTrigger");
          deleteButton.setAttribute("data-role", "deleteTrigger");
          
          editButton.onclick = function(event) {
            event.stopPropagation();
            const freshValue = prompt("Modify your task:", taskContent);
            if (freshValue !== null && freshValue.trim() !== "") {
              taskSpan.firstChild.data = freshValue.trim();
            } else if (freshValue !== null && freshValue.trim() === "") {
              alert("Task cannot be empty. Keep previous value.");
            }
          };
          
          deleteButton.onclick = function(event) {
            event.stopPropagation();
            listItem.remove();
            checkEmptyListVisual();
          };
          
          return listItem;
        }
        
        function checkEmptyListVisual() {
          if (taskListParent.children.length === 0) {
            const emptyNotice = document.createElement("div");
            emptyNotice.className = "emptyMessage";
            emptyNotice.id = "tempEmptyMsg";
            emptyNotice.innerText = "✨ No tasks yet. Add something productive!";
            if (!document.getElementById("tempEmptyMsg")) {
              taskListParent.appendChild(emptyNotice);
            }
          } else {
            const existingEmpty = document.getElementById("tempEmptyMsg");
            if (existingEmpty) existingEmpty.remove();
          }
        }
        
        function removeEmptyPlaceholder() {
          const emptyHint = document.getElementById("tempEmptyMsg");
          if (emptyHint) emptyHint.remove();
        }
        
        function insertNewTodoItem(rawInput) {
          if (rawInput === undefined || rawInput.trim() === "") {
            alert("Task cannot be empty. Write something first.");
            return false;
          }
          const sanitized = rawInput.trim();
          const newListItem = buildTaskItem(sanitized);
          removeEmptyPlaceholder();
          taskListParent.appendChild(newListItem);
          return true;
        }
        
        function handleAddAction() {
          const currentValue = taskInputElement.value;
          if (currentValue.trim() === "") {
            alert("Please enter a task before adding.");
            return;
          }
          const success = insertNewTodoItem(currentValue);
          if (success) {
            taskInputElement.value = "";
            taskInputElement.focus();
          }
        }
        
        function eraseAllTasks() {
          if (taskListParent.children.length === 0) {
            alert("No tasks to delete.");
            return;
          }
          const userConfirm = confirm("⚠️ Delete all tasks permanently?");
          if (userConfirm) {
            while (taskListParent.firstChild) {
              taskListParent.removeChild(taskListParent.firstChild);
            }
            checkEmptyListVisual();
          }
        }
        
        const addButton = document.getElementById("createTaskBtn");
        const deleteAllButton = document.getElementById("eraseAllBtn");
        
        addButton.addEventListener("click", handleAddAction);
        deleteAllButton.addEventListener("click", eraseAllTasks);
        
        taskInputElement.addEventListener("keypress", function(event) {
          if (event.key === "Enter") {
            event.preventDefault();
            handleAddAction();
          }
        });
        
        checkEmptyListVisual();
      })();