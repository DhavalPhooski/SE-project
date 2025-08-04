
function changeStyle(){
  const h1Tag = document.querySelector(".h1Tag");
  h1Tag.style.color = (h1Tag.style.color === "white") ? "yellow" : "white";
}

/* ----------------------------------------------Main Project---------------------------------------------- */

// // 🚨 REPLACE THESE WITH YOUR ACTUAL SUPABASE CREDENTIALS 🚨
// const SUPABASE_URL = "https://rpweaohjkewvnmsftqfn.supabase.co";
// const SUPABASE_ANON_KEY =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwd2Vhb2hqa2V3dm5tc2Z0cWZuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQzMTE4NDYsImV4cCI6MjA2OTg4Nzg0Nn0.8nR9gDhFHnckxzpmplrPXDY2hi7Mnn3DJss_SDZEssk";

// // Initialize Supabase client
// // This creates a connection to your Supabase database
// const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// // Function to show error messages to the user
// function showError(message) {
//   const errorDiv = document.getElementById("errorMessage");
//   errorDiv.innerHTML = `<div class="error">❌ Error: ${message}</div>`;
//   setTimeout(() => {
//     errorDiv.innerHTML = "";
//   }, 5000); // Hide error after 5 seconds
// }

// // Function to add a new todo
// async function addTodo() {
//   const taskInput = document.getElementById("taskInput");
//   const task = taskInput.value.trim();

//   // Check if task is not empty
//   if (!task) {
//     showError("Please enter a task!");
//     return;
//   }

//   try {
//     // Insert new todo into Supabase database
//     const { data, error } = await supabase
//       .from("todos") // table name
//       .insert([
//         {
//           task: task, // the task text
//           completed: false, // new tasks are not completed
//         },
//       ]);

//     if (error) {
//       throw error;
//     }

//     // Clear input and reload the list
//     taskInput.value = "";
//     loadTodos();

//     console.log("✅ Todo added successfully!");
//   } catch (error) {
//     console.error("Error adding todo:", error);
//     showError("Failed to add todo. Please check your Supabase configuration.");
//   }
// }

// // Function to load all todos from database
// async function loadTodos() {
//   const container = document.getElementById("todosContainer");
//   container.innerHTML = '<div class="loading">Loading todos...</div>';
  
//   try {
//     // Fetch all todos from Supabase, ordered by creation date (newest first)
//     const { data: todos, error } = await supabase
//       .from("todos")
//       .select("*") // select all columns
//       .order("created_at", { ascending: false }); // newest first

//     if (error) {
//       throw error;
//     }

//     displayTodos(todos);
//     updateStats(todos);

//     console.log(`✅ Loaded ${todos.length} todos`);
//   } catch (error) {
//     console.error("Error loading todos:", error);
//     container.innerHTML =
//       '<div class="error">Failed to load todos. Please check your Supabase configuration.</div>';
//   }
// }

// // Function to display todos in the HTML
// function displayTodos(todos) {
//   const container = document.getElementById("todosContainer");

//   if (todos.length === 0) {
//     container.innerHTML = `
//                     <div class="empty-state">
//                         <h3>🎉 No todos yet!</h3>
//                         <p>Add your first task above to get started.</p>
//                     </div>
//                 `;
//     return;
//   }

//   // Build HTML for all todos
//   const todosHTML = todos
//     .map(
//       (todo) => `
//                 <div class="todo-item ${todo.completed ? "completed" : ""}">
//                     <span class="todo-text ${
//                       todo.completed ? "completed" : ""
//                     }">${escapeHtml(todo.task)}</span>
//                     <div class="todo-actions">
//                         <button class="btn btn-small ${
//                           todo.completed ? "btn-success" : "btn-success"
//                         }" 
//                                 onclick="toggleTodo(${
//                                   todo.id
//                                 }, ${!todo.completed})">
//                             ${todo.completed ? "↩️ Undo" : "✅ Done"}
//                         </button>
//                         <button class="btn btn-small btn-danger" onclick="deleteTodo(${
//                           todo.id
//                         })">
//                             🗑️ Delete
//                         </button>
//                     </div>
//                 </div>
//             `
//     )
//     .join("");

//   container.innerHTML = `<div class="todos-list">${todosHTML}</div>`;
// }

// // Function to toggle todo completion status
// async function toggleTodo(todoId, completed) {
//   try {
//     const { error } = await supabase
//       .from("todos")
//       .update({ completed: completed }) // update the completed field
//       .eq("id", todoId); // where id matches todoId

//     if (error) {
//       throw error;
//     }

//     loadTodos(); // Reload list to show changes
//     console.log(`✅ Todo ${completed ? "completed" : "uncompleted"}`);
//   } catch (error) {
//     console.error("Error updating todo:", error);
//     showError("Failed to update todo.");
//   }
// }

// // Function to delete a todo
// async function deleteTodo(todoId) {
//   if (!confirm("Are you sure you want to delete this todo?")) {
//     return;
//   }

//   try {
//     const { error } = await supabase.from("todos").delete().eq("id", todoId); // delete where id matches todoId

//     if (error) {
//       throw error;
//     }

//     loadTodos(); // Reload list to show changes
//     console.log("✅ Todo deleted successfully");
//   } catch (error) {
//     console.error("Error deleting todo:", error);
//     showError("Failed to delete todo.");
//   }
// }

// // Function to update statistics
// function updateStats(todos) {
//   const statsDiv = document.getElementById("stats");
//   const total = todos.length;
//   const completed = todos.filter((todo) => todo.completed).length;
//   const pending = total - completed;

//   if (total > 0) {
//     statsDiv.style.display = "block";
//     statsDiv.innerHTML = `
//                     📊 Total: ${total} | ✅ Completed: ${completed} | ⏳ Pending: ${pending}
//                 `;
//   } else {
//     statsDiv.style.display = "none";
//   }
// }

// // Helper function to escape HTML (prevent XSS attacks)
// function escapeHtml(text) {
//   const div = document.createElement("div");
//   div.textContent = text;
//   return div.innerHTML;
// }

// // Allow adding todos by pressing Enter key
// document.getElementById("taskInput").addEventListener("keypress", function (e) {
//   if (e.key === "Enter") {
//     addTodo();
//   }
// });

// // Load todos when page loads
// window.addEventListener("load", function () {
//   // Check if Supabase credentials are configured
//   if (
//     SUPABASE_URL === "YOUR_SUPABASE_URL_HERE" ||
//     SUPABASE_ANON_KEY === "YOUR_SUPABASE_ANON_KEY_HERE"
//   ) {
//     document.getElementById("todosContainer").innerHTML = `
//                     <div class="error">
//                         <h3>⚠️ Configuration Required</h3>
//                         <p><strong>Please update your Supabase credentials in the JavaScript code:</strong></p>
//                         <ol style="margin-top: 10px; padding-left: 20px;">
//                             <li>Replace <code>YOUR_SUPABASE_URL_HERE</code> with your Project URL</li>
//                             <li>Replace <code>YOUR_SUPABASE_ANON_KEY_HERE</code> with your anon public key</li>
//                         </ol>
//                         <p style="margin-top: 10px;">Find these in your Supabase dashboard → Settings → API</p>
//                     </div>
//                 `;
//     return;
//   }

//   loadTodos();
// });



