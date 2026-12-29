// Intro videos: a click on a title picture opens the YouTube player in an
// overlay. The player is only created on that click and removed on closing.
(function () {
    const overlay = document.getElementById('video-overlay');
    if (!overlay || !overlay.showModal) return;

    const frameBox = overlay.querySelector('.video-overlay-frame');

    document.addEventListener('click', (e) => {
        const cover = e.target.closest('.video-cover');
        // let Ctrl/Shift/Cmd clicks open YouTube in a new tab or window
        if (!cover || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();

        const frame = document.createElement('iframe');
        frame.src = `https://www.youtube-nocookie.com/embed/${cover.dataset.videoId}?autoplay=1&rel=0`;
        frame.title = cover.dataset.videoTitle;
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frameBox.replaceChildren(frame);

        overlay.setAttribute('aria-label', cover.dataset.videoTitle);
        overlay.showModal();
        document.body.style.overflow = 'hidden';
    });

    // remove the player first: it must fall silent at once, and the close event
    // comes late while the player is still loading
    function stop() {
        frameBox.replaceChildren();
        document.body.style.overflow = '';
    }
    function close() {
        stop();
        overlay.close();
    }

    overlay.querySelector('.lightbox-close').addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });
    // Esc; a late event must not remove the player of a video opened since
    overlay.addEventListener('close', () => {
        if (!overlay.open) stop();
    });
})();
