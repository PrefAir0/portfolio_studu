const blockList = document.querySelector('.block-list');
const items = document.querySelectorAll('.item');
const checkButton = document.querySelector('#check');
const result = document.querySelector('#result');

let draggedElement = null;

document.addEventListener('dragstart', (event) => {
    const element = event.target.closest('.block-list img, .item img');

    if (!element) return;

    draggedElement = element;

    event.dataTransfer.setData(
        'text/plain',
        element.dataset.type
    );

    event.dataTransfer.effectAllowed = 'move';
});

items.forEach(item => {

    item.addEventListener('dragover', (event) => {
        event.preventDefault();
        item.classList.add('hovered');
    });

    item.addEventListener('drop', (event) => {
        event.preventDefault();

        item.classList.remove('hovered');

        if (!draggedElement) return;

        const sourceItem = draggedElement.closest('.item');

        if (sourceItem === item) return;

        const targetElement = item.querySelector('img');

        if (targetElement) {

            if (sourceItem) {
                sourceItem.appendChild(targetElement);
            } else {
                blockList.appendChild(targetElement);
            }
        }

        item.appendChild(draggedElement);

        draggedElement = null;
        result.textContent = '';
    });

});

blockList.addEventListener('dragover', (event) => {
    event.preventDefault();
});

blockList.addEventListener('drop', (event) => {
    event.preventDefault();

    if (!draggedElement) return;

    const sourceItem = draggedElement.closest('.item');

    if (sourceItem) {
        sourceItem.appendChild(draggedElement)
    };

    blockList.appendChild(draggedElement);

    draggedElement = null;
    result.textContent = '';
});


checkButton.addEventListener('click', () => {
    let correct = 0;
    let empty = 0;

    items.forEach(item => {
        const answer = item.dataset.answer;
        const image = item.querySelector('img');
    
        if(answer == undefined){
            empty++;
        }
    
        if (image && image.dataset.type === answer) {
            correct++;
            
        }
    });

    let finalList = items.length - empty

    if (correct === finalList) {
        result.textContent = 'Победа';
    } else {
        result.textContent = `Правильно заполнено: ${correct} из ${finalList}`;
    }
});
