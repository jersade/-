function addTask() {
    let title = document.getElementById('taskTitle').value;
    let desc = document.getElementById('taskDesc').value;
    
    if (!title) return;
    
    let task = document.createElement('div');
    task.className = 'task';
    task.innerHTML = '<h3>' + title + '</h3><p>' + (desc || 'Нет описания') + '</p><button class="delete-btn" onclick="this.parentElement.remove()">Удалить</button>';
    
    document.getElementById('tasksList').appendChild(task);
    
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDesc').value = '';
}