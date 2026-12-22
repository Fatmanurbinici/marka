// İletişim Formu Bildirimi
const contactForm = document.getElementById('contactForm');
const contactStatus = document.getElementById('contactStatus');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    contactStatus.textContent = 'Mesajınız alındı! En kısa sürede dönüş yapılacaktır.';
    contactForm.reset();
});

// Yorum Sistemi (Güvenli textContent ile)
const commentForm = document.getElementById('commentForm');
const userNameInput = document.getElementById('userName');
const userCommentInput = document.getElementById('userComment');
const commentsList = document.getElementById('commentsList');
const commentCount = document.getElementById('commentCount');

let comments = JSON.parse(localStorage.getItem('markaDedektifiYorumlar')) || [
    {
        name: 'Zeynep Kaya',
        text: 'Lacivert ve kehribar sarısı uyumu tam bir araştırma/dedektiflik havası vermiş, logo çok net duruyor.',
        date: '18.12.2026'
    }
];

function renderComments() {
    commentsList.innerHTML = '';
    commentCount.textContent = comments.length;

    comments.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'comment-item';

        const header = document.createElement('div');
        header.className = 'comment-header';

        const author = document.createElement('strong');
        author.textContent = item.name;

        const meta = document.createElement('div');
        meta.className = 'comment-meta';

        const dateSpan = document.createElement('span');
        dateSpan.textContent = item.date;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-delete';
        deleteBtn.textContent = 'Sil';
        deleteBtn.addEventListener('click', () => deleteComment(index));

        meta.appendChild(dateSpan);
        meta.appendChild(deleteBtn);
        header.appendChild(author);
        header.appendChild(meta);

        const body = document.createElement('p');
        body.textContent = item.text;

        card.appendChild(header);
        card.appendChild(body);
        commentsList.appendChild(card);
    });
}

function deleteComment(index) {
    comments.splice(index, 1);
    localStorage.setItem('markaDedektifiYorumlar', JSON.stringify(comments));
    renderComments();
}

commentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = userNameInput.value.trim();
    const text = userCommentInput.value.trim();

    if (name && text) {
        const today = new Date().toLocaleDateString('tr-TR');
        comments.unshift({ name, text, date: today });
        localStorage.setItem('markaDedektifiYorumlar', JSON.stringify(comments));
        renderComments();
        commentForm.reset();
    }
});

renderComments();