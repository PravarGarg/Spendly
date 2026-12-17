// "See how it works" video modal

const videoModal = document.getElementById("video-modal");
const videoFrame = document.getElementById("video-frame");

// The iframe exists only while the modal is open, so closing it stops the video.
document.getElementById("video-open").addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = videoFrame.dataset.videoUrl;
    iframe.title = "How Spendly works";
    iframe.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    videoFrame.replaceChildren(iframe);
    videoModal.showModal();
});

document.getElementById("video-close").addEventListener("click", () => videoModal.close());

// The content fills the dialog, so a click on the dialog itself is on the backdrop.
videoModal.addEventListener("click", (event) => {
    if (event.target === videoModal) videoModal.close();
});

// Also fires when the modal is closed with the Escape key.
videoModal.addEventListener("close", () => videoFrame.replaceChildren());
