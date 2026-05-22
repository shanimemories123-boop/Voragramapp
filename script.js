// --- Toggle Likes Feature ---
function toggleLike(heartIcon, likeId) {
    const likeElement = document.getElementById(likeId);
    let currentLikes = parseInt(likeElement.innerText.replace(/,/g, ''));

    if (heartIcon.classList.contains('fa-regular')) {
        heartIcon.classList.remove('fa-regular');
        heartIcon.classList.add('fa-solid', 'liked');
        currentLikes++;
    } else {
        heartIcon.classList.remove('fa-solid', 'liked');
        heartIcon.classList.add('fa-regular');
        currentLikes--;
    }

    likeElement.innerText = currentLikes.toLocaleString() + " likes";
}

// --- Enable Post Button When User Types ---
function checkInput(input) {
    const postBtn = input.nextElementSibling;
    if (input.value.trim() !== "") {
        postBtn.disabled = false;
    } else {
        postBtn.disabled = true;
    }
}

// --- Dynamic Comment Appending ---
function addComment(button, commentListId) {
    const input = button.previousElementSibling;
    const commentText = input.value.trim();
    const commentsList = document.getElementById(commentListId);

    if (commentText !== "") {
        const newComment = document.createElement('li');
        newComment.className = 'comment-item';
        newComment.innerHTML = `<span class="username" style="font-weight:500; margin-right:6px;">you</span><span>${commentText}</span>`;
        
        commentsList.appendChild(newComment);
        
        // Reset 
        input.value = "";
        button.disabled = true;
    }
}