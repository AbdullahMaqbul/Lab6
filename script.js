const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCount = document.getElementById("likeCount");
const dislikeCount = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitComment = document.getElementById("submitComment");
const commentsList = document.getElementById("commentsList");
const resetBtn = document.getElementById("resetBtn");

function getCookie(name) {
    const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
    return match ? decodeURIComponent(match[2]) : null;
}

function setCookie(name, value) {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=31536000`;
}

function deleteCookie(name) {
    document.cookie = `${name}=; path=/; max-age=0`;
}

function loadData() {
    likeCount.textContent = getCookie("likes") || 0;
    dislikeCount.textContent = getCookie("dislikes") || 0;
    const comments = JSON.parse(getCookie("comments") || "[]");
    commentsList.innerHTML = "";
    comments.forEach(c => {
        const div = document.createElement("div");
        div.textContent = c;
        commentsList.appendChild(div);
    });
}

function disableVoting() {
    const voted = getCookie("voted");
    if (voted) {
        likeBtn.disabled = true;
        dislikeBtn.disabled = true;
    }
    const commented = getCookie("commented");
    if (commented) {
        commentInput.disabled = true;
        submitComment.disabled = true;
    }
}

likeBtn.onclick = () => {
    if (!getCookie("voted")) {
        let count = parseInt(getCookie("likes") || 0) + 1;
        setCookie("likes", count);
        setCookie("voted", "like");
        loadData();
        disableVoting();
    }
};

dislikeBtn.onclick = () => {
    if (!getCookie("voted")) {
        let count = parseInt(getCookie("dislikes") || 0) + 1;
        setCookie("dislikes", count);
        setCookie("voted", "dislike");
        loadData();
        disableVoting();
    }
};

submitComment.onclick = () => {
    const comment = commentInput.value.trim();
    if (comment && !getCookie("commented")) {
        const comments = JSON.parse(getCookie("comments") || "[]");
        comments.push(comment);
        setCookie("comments", JSON.stringify(comments));
        setCookie("commented", "true");
        commentInput.value = "";
        loadData();
        disableVoting();
    }
};

resetBtn.onclick = () => {
    deleteCookie("likes");
    deleteCookie("dislikes");
    deleteCookie("voted");
    deleteCookie("comments");
    deleteCookie("commented");
    likeCount.textContent = 0;
    dislikeCount.textContent = 0;
    commentsList.innerHTML = "";
    likeBtn.disabled = false;
    dislikeBtn.disabled = false;
    commentInput.disabled = false;
    submitComment.disabled = false;
};

loadData();
disableVoting();
