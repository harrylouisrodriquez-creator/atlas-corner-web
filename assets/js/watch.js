// Replace a pressed Short link with the YouTube player. Nothing loads from YouTube until then;
// without JavaScript the link still opens the Short on YouTube.
document.querySelectorAll("a.short[data-video-id]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const id = link.dataset.videoId;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    frame.title = link.dataset.title || "Atlas Corner Short";
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    frame.className = "short-player";
    link.replaceWith(frame);
    frame.focus();
  });
});
