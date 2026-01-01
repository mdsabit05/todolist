
const taskInput = document.getElementById('input');
const addbtn = document.querySelector('button');
const tasklist = document.querySelector('ul');

// make array jaha sab store hoga
let tasks = [];

//task lena user se using add btn 
taskInput.addEventListener('keydown', function(e){
  if (e.key === 'Enter') {
    addtask();
  }
});

//local storage se data le rhe hai
localStorage.getItem('tasks') && (tasks = JSON.parse(localStorage.getItem('tasks')));
tasks.forEach((task) => showtask(task));


addbtn.addEventListener('click' , addtask ) ;
function addtask(){
  const text = taskInput.value.trim()

  if (text === "") return;

  const task = {
    text : text,
    complete : false
  };

  tasks.push(task);
  showtask(task);
}

// usko show karana
function showtask(task) {
  const li = document.createElement('li');
 

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';

  const span = document.createElement('span');
  span.textContent = task.text;
  span.style.flex = "1";

  const delBtn = document.createElement('button');
  delBtn.textContent = '✖';

 
  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed');
  });

  delBtn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(delBtn);

  tasklist.appendChild(li);

  localStorage.setItem('tasks', JSON.stringify(tasks));
  taskInput.value = '';
};

