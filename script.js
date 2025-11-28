document.addEventListener('DOMContentLoaded', function () {
    const mainLinks = document.querySelectorAll('.nav-link');
    const dropdownLinks = document.querySelectorAll('.dropdown-item');
    const allMenuLinks = [...mainLinks, ...dropdownLinks];
    const allSections = document.querySelectorAll('section[id]');

    // 1 изменение фона раздела
    allMenuLinks.forEach(link => {
        link.addEventListener('click', function (event) {

            const sectionId = this.getAttribute('href').substring(1);
            const changeSection = document.getElementById(sectionId);

            if (changeSection) { 
                highlightSection(changeSection);
            }
        });
    });

    function highlightSection(changeSection) 
    {
        allSections.forEach(section => {
            section.classList.remove('highlighted-section');
        });
        
        changeSection.classList.add('highlighted-section');
    }


    // 2 выделение столбца таблицы тенью
    const table = document.querySelector('table');
    const headers = table.querySelectorAll('thead th');
    let activeColumn = null;

    headers.forEach((header, index) => {
        header.addEventListener('click', function () {
            if (activeColumn === index) {
                removeHighlight();
                activeColumn = null;
            } else {
                removeHighlight();
                highlightColumn(index);
                activeColumn = index;
            }
        });
    });

    function highlightColumn(index) {
        const rows = table.querySelectorAll('tr');
        rows.forEach(row => {
            const cell = row.cells[index];
            if (cell) {
                cell.classList.add('highlight');
            }
        });
    }

    function removeHighlight() {
        table.querySelectorAll('.highlight').forEach(cell => {
            cell.classList.remove('highlight');
        });
    }

    // 3 помещение aside в всплывающее окно
    const adviceBox = document.getElementById('advice');

    adviceBox.addEventListener('click', function () {
        const text = adviceBox.innerText;
        alert(text);
    });

    // 4 обработка формы
    const form = document.querySelector('#survey form');
    const inputs = form.querySelectorAll('input:not([type=submit]):not([type=reset]), select, textarea');

    form.addEventListener('reset', function (event) {
        event.preventDefault();
        if (confirm('Вы уверены, что хотите сбросить форму?')) {
            inputs.forEach(input => {
                input.value = ''; 
                input.style.backgroundColor = 'red';
            });
        } else {
            inputs.forEach(input => {
                input.style.backgroundColor = 'green'; 
            });
        }

        setTimeout(() => {
            inputs.forEach(input => input.style.backgroundColor = '');
        }, 1000);
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        inputs.forEach(input => input.style.backgroundColor = 'blue');

        setTimeout(() => {
            inputs.forEach(input => input.style.backgroundColor = '');
            alert('Данные отправлены!');
        }, 1000);
    });
});




