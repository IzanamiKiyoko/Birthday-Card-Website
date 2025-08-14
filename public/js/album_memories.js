function slide_album() {
  document.getElementById("clickSound").currentTime = 0;
  document.getElementById("clickSound").play();
  document.getElementById("memoriesSection").classList.add("memories-show");
  document.getElementById("wishlistSection").classList.add("wishlist-show");
  document.getElementById("goStory5").classList.remove('show-continue-btn');
  document.getElementById("memoriesSection").scrollIntoView({ behavior: 'smooth', block: 'start' });
  const container = document.querySelector('.memories-container');
  const clone = container.innerHTML;
  container.innerHTML += clone; // nhân đôi để scroll vô hạn
};

