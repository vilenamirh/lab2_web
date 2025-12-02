const tasks = new Map();

Date.prototype.dateFormat = function () {
    return this.getDate() + "-" +
        String(this.getMonth() + 1).padStart(2, "0") + "-" +
        String(this.getFullYear()).padStart(2, "0");
};

class ToDoList {
    static getTask(dateKey) {
        return tasks.get(dateKey) || [];
    }

    static addTask(dateKey, text) {
        if (!tasks.has(dateKey)) {
            tasks.set(dateKey, []);
        }
        tasks.get(dateKey).push(text);
    }
}

let currentYear = new Date().getFullYear();
let currentMonth = new Date().getMonth() + 1;

function createCalendar(elem, year, month) {

    let mon = month - 1;
    let d = new Date(year, mon);

    let today = new Date().dateFormat();
    let table = '<table><tr><th>пн</th><th>вт</th><th>ср</th><th>чт</th><th>пт</th><th>сб</th><th>вс</th></tr><tr>';

    for (let i = 0; i < getDay(d); i++) {
        table += '<td></td>';
    }

    while (d.getMonth() === mon) {
        const dateKey = d.dateFormat();
        let className = "";

        if (dateKey === today) className += " today";
        if (ToDoList.getTask(dateKey).length > 0) className += " has-tasks";

        table += '<td data-date="' + dateKey + '" class="' + className.trim() + '">' + d.getDate() + '</td>';

        if (getDay(d) === 6) table += "</tr><tr>";

        d.setDate(d.getDate() + 1);
    }

    if (getDay(d) !== 0) {
        for (let i = getDay(d); i < 7; i++) table += '<td></td>';
    }

    table += "</tr></table>";
    elem.innerHTML = table;

    updateTitle(year, month);
    activateDayClicks();
}

function activateDayClicks() {
    document.querySelectorAll("td[data-date]").forEach(td => {
        td.addEventListener("click", () => {
            const dateKey = td.dataset.date;
            openTasksForDate(dateKey);
        });
    });
}

function openTasksForDate(dateKey) {
    const list = ToDoList.getTask(dateKey);

    let message = dateKey + "\n\n";

    if (list.length === 0) {
        message += "Планов нет\n";
    } else {
        message += "Дела:\n";
        for (let i = 0; i < list.length; i++) {
            message += (i + 1) + ". " + list[i] + "\n";
        }
    }

    message += "\nДобавить дело?";
    let text = prompt(message);

    if (text) {
        ToDoList.addTask(dateKey, text);
        render();
    }
}

function getDay(date) {
    let day = date.getDay();
    if (day == 0) day = 7;
    return day - 1;
}

function updateTitle(year, month) {
    const names = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    document.getElementById("month-title").textContent =
        names[month - 1] + " " + year;
}

function render() {
    createCalendar(document.getElementById('calendar'), currentYear, currentMonth);
}

document.getElementById("prev").addEventListener("click", () => {
    currentMonth--;
    if (currentMonth < 1) {
        currentMonth = 12;
        currentYear--;
    }
    render();
});

document.getElementById("next").addEventListener("click", () => {
    currentMonth++;
    if (currentMonth > 12) {
        currentMonth = 1;
        currentYear++;
    }
    render();
});

render();

