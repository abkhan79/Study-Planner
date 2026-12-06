import { LocalStorageAdapter } from './storage.js';
import { AssignmentService } from './assignmentService.js';

const service = new AssignmentService(new LocalStorageAdapter('assignments'));

const form = document.getElementById('assignmentForm');
const titleInput = document.getElementById('title');
const courseInput = document.getElementById('course');
const dueDateInput = document.getElementById('dueDate');
const tableBody = document.getElementById('assignmentTableBody');
const titleError = document.getElementById('titleError');
const dateError = document.getElementById('dateError');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

function getTodayISO() {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

if (dueDateInput) {
    dueDateInput.min = getTodayISO();
}

export function renderDashboard() {
    const { completedCount, totalCount, percentage } = service.calculateProgress();
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${completedCount} of ${totalCount} completed (${percentage}%)`;

    const sorted = service.getAllSorted();
    tableBody.innerHTML = '';

    if (sorted.length === 0) {
        const emptyRow = document.createElement('tr');
        const emptyCell = document.createElement('td');
        emptyCell.colSpan = 5;
        emptyCell.textContent = 'No upcoming assignments yet. Add one above!';
        emptyCell.style.textAlign = 'center';
        emptyCell.style.color = '#666';
        emptyRow.appendChild(emptyCell);
        tableBody.appendChild(emptyRow);
        return;
    }

    sorted.forEach((item) => {
        const row = document.createElement('tr');
        if (item.completed) {
            row.classList.add('completed-row');
        }

        const statusCell = document.createElement('td');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = item.completed;
        checkbox.setAttribute('aria-label', `Mark ${item.title} complete`);
        checkbox.addEventListener('change', () => {
            service.toggleComplete(item.id);
            renderDashboard();
        });
        statusCell.appendChild(checkbox);

        const titleCell = document.createElement('td');
        titleCell.textContent = item.title;

        const courseCell = document.createElement('td');
        courseCell.textContent = item.course || 'N/A';

        const dateCell = document.createElement('td');
        dateCell.textContent = item.date;

        const actionCell = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            service.deleteAssignment(item.id);
            renderDashboard();
        });
        actionCell.appendChild(deleteBtn);

        row.append(statusCell, titleCell, courseCell, dateCell, actionCell);
        tableBody.appendChild(row);
    });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    titleError.style.display = 'none';
    dateError.style.display = 'none';

    let isValid = true;
    const titleValue = titleInput.value.trim();
    const courseValue = courseInput.value.trim();
    const dateValue = dueDateInput.value;

    if (titleValue === '') {
        titleError.style.display = 'block';
        isValid = false;
    }

    if (dateValue === '') {
        dateError.innerText = 'Please select a date.';
        dateError.style.display = 'block';
        isValid = false;
    } else if (dateValue < getTodayISO()) {
        dateError.innerText = 'Due date cannot be in the past.';
        dateError.style.display = 'block';
        isValid = false;
    }

    if (isValid) {
        service.addAssignment({
            title: titleValue,
            course: courseValue,
            date: dateValue
        });
        renderDashboard();
        form.reset();
        dueDateInput.min = getTodayISO();
    }
});

renderDashboard();
