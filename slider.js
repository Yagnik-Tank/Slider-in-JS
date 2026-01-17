let images = ["img1.jpg", "img2.jpg", "img3.jpg", "img4.jpg"];
let index = 0;

let sliderImage = document.getElementById("sliderImage");

function showImage() {
  sliderImage.src = images[index];
}

function nextImage() {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  showImage();
}

function prevImage() {
  index--;
  if (index < 0) {
    index = images.length - 1;
  }
  showImage();
}

// Auto Slide (every 2 seconds)
setInterval(nextImage, 2000);
