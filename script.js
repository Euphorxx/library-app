const myLibrary = [];

function Book(title, author, pages, status) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }

    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status =  status
};

const addBtn = document.querySelector('#add-btn');

addBtn.addEventListener('click', function(e){
    e.preventDefault();
    const title = document.querySelector('#title');
    const author = document.querySelector('#author');
    const pages = document.querySelector('#pages');
    const checkbox = document.querySelector('#status');
    const status = checkbox.checked ? 'Read' : 'Not Read';
    title.value = title.value.trim();
    author.value = author.value.trim();
    if (title.value.length > 1 && author.value.length > 1 && pages.value > 0 ) {
        const book = new Book(title.value,author.value,pages.value,status);
        myLibrary.push(book);
        book.UUID = crypto.randomUUID();
        displayBook();
        resetFormValues();
    } else
        {alert('Please enter a valid input')};
})


const cardWrapper = document.querySelector('.cards-section');

function displayBook() {
    resetDisplay();

    for (let i = 0; i < myLibrary.length; i++) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.setAttribute('data-uuid',myLibrary[i].UUID);
        cardWrapper.appendChild(card);

        const title = document.createElement('p');
        card.appendChild(title);
        title.textContent = myLibrary[i].title;
        title.classList.add('book-title');

        const author = document.createElement('p');
        card.appendChild(author);
        author.textContent = myLibrary[i].author;
        author.classList.add('book-author')

        const cardRow2 = document.createElement('div');
        cardRow2.classList.add('card-row2');
        card.appendChild(cardRow2);

        const pages = document.createElement('p');
        cardRow2.appendChild(pages);
        pages.textContent = `Pages: ${myLibrary[i].pages}`;
        pages.classList.add('book-pages')

        const cardBtns = document.createElement('div');
        cardRow2.appendChild(cardBtns);
        cardBtns.classList.add('card-btns');

        const status = document.createElement('button');
        cardBtns.appendChild(status);
        status.textContent = myLibrary[i].status;
        status.classList.add('book-status')

        const removeBtn = document.createElement('button');
        cardBtns.appendChild(removeBtn);
        removeBtn.textContent = 'Delete';
        removeBtn.classList.add('delete-btn')
        removeBtn.addEventListener('click',  function(e) {
            const cardId = e.target.parentElement.parentElement.parentElement.getAttribute('data-uuid');
            const bookIndex = myLibrary.findIndex(obj => obj.UUID === cardId);
            myLibrary.splice(bookIndex, 1);
            displayBook();
        })
    }
}

function resetDisplay() {
    if (cardWrapper.hasChildNodes()) {
        while(cardWrapper.firstChild) {
            cardWrapper.removeChild(cardWrapper.lastChild);
        }
    }
}

function resetFormValues() {
    const title = document.querySelector('#title');
    const author = document.querySelector('#author');
    const pages = document.querySelector('#pages');
    const checkbox = document.querySelector('#status');
    title.value = null;
    author.value = null;
    pages.value = null;
    checkbox.checked = false;
}

function toggleBookStatus(book) {
    if (book.status == 'Read') {book.status = 'Not Read'}
    else if (book.status == 'Not Read') {book.status = 'Read'}
    displayBook();
}

cardWrapper.addEventListener('click', function(e) {
    const hasBookStatusClass = e.target.classList.contains('book-status');
    if (hasBookStatusClass) {
            const cardId = e.target.parentElement.parentElement.parentElement.getAttribute('data-uuid');
            const book = myLibrary.find(obj => obj.UUID === cardId);
            toggleBookStatus(book);
    }
})