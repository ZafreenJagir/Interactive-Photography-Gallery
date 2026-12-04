
// Function for mouse over
function upDate(previewPic) {
    console.log("Mouse over image");

    previewPic.style.border = "4px solid blue";
}

// Function for mouse leave
function unDo() {
    console.log("Mouse left image");

    let images = document.querySelectorAll(".gallery img");

    images.forEach(function(image) {
        image.style.border = "none";
    });
}

// Function for focus
function focusImage(previewPic) {
    console.log("Image focused");

    previewPic.style.border = "4px solid green";
}

// Function for blur
function blurImage(previewPic) {
    console.log("Image lost focus");

    previewPic.style.border = "none";
}

// Function to add tabindex to images
function addTabFocus() {
    console.log("Page loaded - adding tabindex");

    let images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}

// Add event listeners
window.addEventListener("load", addTabFocus);

let images = document.querySelectorAll(".gallery img");

images.forEach(function(image) {
    image.addEventListener("mouseover", function() {
        upDate(image);
    });

    image.addEventListener("mouseleave", function() {
        unDo();
    });

    image.addEventListener("focus", function() {
        focusImage(image);
    });

    image.addEventListener("blur", function() {
        blurImage(image);
    });
});
