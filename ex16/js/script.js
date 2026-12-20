const taskForm = document.getElementById('thanh-nhap');
const taskInput = document.getElementById('viec-moi');
const taskList = document.getElementById('danh-sach');
const counter = document.getElementById('chan-trang');

const tasks = [
    { name: 'Đọc chương HTML5 cơ bản', done: true },
    { name: 'Làm bài tập CSS Grid', done: false },
    { name: 'Quay video OBS nộp bài', done: false }
];

const createItem = ({ name, done }) => {
    const item = document.createElement('li');
    item.classList.toggle('done', done);

    const checkbox = document.createElement('button');
    checkbox.type = 'button';
    checkbox.className = 'o-kiem';
    checkbox.setAttribute('role', 'checkbox');
    checkbox.setAttribute('aria-checked', done);
    checkbox.setAttribute('aria-label', name);

    const label = document.createElement('span');
    label.className = 'ten-viec';
    label.textContent = name;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'nut-xoa';
    deleteButton.textContent = 'Xoá';
    deleteButton.setAttribute('aria-label', `Xoá ${name}`);

    item.append(checkbox, label, deleteButton);
    return item;
};

const render = () => {
    taskList.replaceChildren(...tasks.map(createItem));
    const remaining = tasks.filter((task) => !task.done).length;
    counter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
};

taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = taskInput.value.trim();
    taskInput.value = '';
    if (name === '') {
        taskInput.reportValidity();
        return;
    }
    tasks.push({ name, done: false });
    render();
});

taskList.addEventListener('click', (event) => {
    const item = event.target.closest('li');
    if (!item) return;
    const index = [...taskList.children].indexOf(item);

    if (event.target.closest('.nut-xoa')) {
        tasks.splice(index, 1);
        render();
        return;
    }
    tasks[index].done = !tasks[index].done;
    render();
    taskList.children[index].querySelector('.o-kiem').focus();
});

render();
