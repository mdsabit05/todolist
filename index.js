
const taskInput = document.getElementById('task');
const taskCategory = document.getElementById('category');
const date = document.getElementById('date');
const addBtn = document.getElementById('addbtn');
const tasklist = document.getElementById('tasklist');
const searchInput = document.getElementById('search');
const allBtn = document.getElementById('allbtn')
const pendingBtn = document.getElementById('pendingbtn')
const completedBtn = document.getElementById('completedbtn')

let currentStatus = "all";

let Tasks = JSON.parse(localStorage.getItem('Tasks')) || [];
statusList();


addBtn.addEventListener('click' , addtask);

taskInput.addEventListener('keydown' , function (e) {
  if (e.key === 'Enter') {
    addtask();
  }
});
taskCategory.addEventListener('keydown' , function (e) {
  if (e.key === 'Enter') {
    addtask();
  }
});
date.addEventListener('keydown' , function (e) {
  if (e.key === 'Enter') {
    addtask();
  }
});

function addtask (){
  const text = taskInput.value.trim();

  if (text === "") return;

  const task = {
  text: text,
  category: taskCategory.value.trim(),
  date: date.value,
  complete: false
};

  Tasks.push(task);
  statusList();
  saveTasks();
}

function showtask(task){
  const li = document.createElement('li');

  const checkbox = document.createElement('input')
  checkbox.type = 'checkbox';
  checkbox.checked = task.complete;

   
  const spantext = document.createElement('span')
  spantext.textContent = task.text;

  const spancategory = document.createElement('span')
  spancategory.textContent = task.category;

  const dueDate = document.createElement('span')
  dueDate.textContent = task.date;

  const dltbtn = document.createElement('button')
  dltbtn.textContent = "✖";
  
  dltbtn.addEventListener('click', () => {
  Tasks = Tasks.filter(t => t !== task);
  statusList();
  saveTasks();
});

  checkbox.addEventListener( 'change' , () => {
    task.complete = checkbox.checked;
    spantext.classList.toggle('complete')
    saveTasks();
    statusList();
  });

  li.appendChild(checkbox)
  li.appendChild(spantext)
  li.appendChild(spancategory)
  li.appendChild(dueDate)
  li.appendChild(dltbtn)

  tasklist.appendChild(li)
  
};
function saveTasks () {
localStorage.setItem('Tasks', JSON.stringify(Tasks));
};


// function searchTasks (){
//   const query = searchInput.value.toLowerCase();
//   tasklist.innerHTML = "";

//    if (query === "") {
//     Tasks.forEach(task => showtask(task));
//     return;
//   }

//   const filterTask = Tasks.filter(task => 
//     task.text.toLowerCase().includes(query) || 
//     task.category.toLowerCase().includes(query)
//   );

//   filterTask.forEach(task => showtask(task));
// };


searchInput.addEventListener('input' , () => {
  statusList();
});

allBtn.addEventListener('click' , () => {
  currentStatus = "all"
  statusList();
});
pendingBtn.addEventListener('click' , () => {
  currentStatus = "pending"
  statusList();
});
completedBtn.addEventListener('click' , () => {
  currentStatus = "completed"
  statusList();
});


function statusList() {
  tasklist.innerHTML = "";

  const query = searchInput.value.toLowerCase();

  let listShow = Tasks.filter(
    task => {
      let matchStatus = true;
      
      if ( currentStatus === "pending") 
        {
         matchStatus =  task.complete === false;
        }
        else if ( currentStatus === "completed")
        {
         matchStatus = task.complete === true;
        }

        const matchSearch = 
        task.text.toLowerCase().includes(query) ||
        task.category.toLowerCase().includes(query);

        return matchStatus && matchSearch;
                            
    });
    listShow.forEach( task => showtask(task));
};


