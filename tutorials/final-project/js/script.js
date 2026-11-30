

const memories = {
    photo: {
        title: "The Photograph",
        image: "images/mylo.jpg",
        text: "Here you lie, my wonderful dog, Mylo. You were my best friend and I miss you every day. You were the best dog I could ask for."
    },
    books: {
        title: "The Bookshelf",
        image: "images/book.jpeg",
        text: "One of my favorite book, 'Fourth Wing' by Rebecca Yarros. Fantasy books have always been my favorite, and this one is no exception. I love the world building and the characters."
    },
    computer: {
        title: "The Old Computer",
        image: "images/roblox.jpg",
        text: "My very first time launching a computer was when I was 7 years old. I remember being so excited to play games and explore the internet. I downloaded roblox and played 'Lumber Tycoon 2' with my cousins for hours."
    },
    window: {
        title: "The Window",
        image: "images/police.png",
        text: "2am, heard loud sirens outside my window. I looked out and saw a police car arresting a man. I was very nosy and wanted to know what happened. I would assume this guy was drunk driving. "
    },
    bed: {
        title: "The Bed",
        image: "images/sleepparalysis.png",
        text: "I remember lying in bed, unable to move or speak. It was a terrifying experience, but I also felt a strange sense of comfort. I have gotten used to it now since it happens to me at least once a month. Thank god I'm a side sleeper because it only happens when I sleep on my back."
    }
};

// keeps track of which memories were opened
const found = [];

// runs when you click an object
function showMemory(name) {
    document.getElementById("popup-title").textContent = memories[name].title;
    document.getElementById("popup-text").textContent = memories[name].text;

    // only some memories have a photo
    const img = document.getElementById("popup-image");
    if (memories[name].image) {
        img.src = memories[name].image;
        img.alt = memories[name].title;
        img.style.display = "block";
    } else {
        img.style.display = "none";
    }

    document.getElementById("popup").classList.remove("hidden");

    // count each memory only once
    if (!found.includes(name)) {
        found.push(name);
    }
    document.getElementById("counter").textContent = "Memories found: " + found.length + " / 5";
}

// runs when you click the Close button
function closeMemory() {
    document.getElementById("popup").classList.add("hidden");
}