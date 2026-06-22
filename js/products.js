import imageData from "./products-data.js";
import { connectionDatabase, goToElementCreatePage, isDatabaseEmpty, removeMovie } from "./functions.js";

const DATABASE = connectionDatabase();
// const imageId = +(localStorage.getItem("imageID"));

function makeCardList() {
    const section = document.createElement("section");
    section.classList.add("container");
    
    for(let index of DATABASE) {
        let imageId;

        if(typeof index === 'number') {
            imageId = index;
        }
        else if(typeof index === 'string') {
            const match = index.match(/(\d+)/);
            imageId = match ? Number(match[1]) : NaN;
        }
        // else {
        //     imageId = NaN;
        // }

        if(Number.isNaN(imageId)) {
            continue;
        }

        console.log(imageId);
        section.appendChild(createCard(imageId));
    }

    return section;
}

window.document.body.appendChild(makeCardList());

function createCard(imageId) {
    console.log(imageId);

    let currentData;
    for(let item of imageData) {
        console.log('item', item);
        if(item.id === imageId) {
            currentData = item;
            break;
        }
    }

    const ARTICLE = document.createElement("article");

    const FIGURE = document.createElement("figure");
    const IMG = document.createElement("img");
    
    // img.setAttribute("src", "images/vader.jpg");
    // img.setAttribute("alt", "Darth Vader");
    
    IMG.setAttribute("src", currentData.img);
    IMG.setAttribute("alt", currentData.title);
    FIGURE.appendChild(IMG);
    
    const H3 = document.createElement("h3");
    H3.innerText = currentData.title;
    
    const SPAN = document.createElement("span");
    SPAN.innerText = currentData.description;

    const flex = document.createElement("div");
    flex.classList.add("flex-container");
    
    const LINK = document.createElement("a");
    LINK.innerText = "Back to Home";
    LINK.setAttribute("href", "index.html");
    // LINK.setAttribute("target", "_blank");

    const buttonDelete = document.createElement("button");
    buttonDelete.innerText = "Delete";

    flex.appendChild(LINK);
    flex.appendChild(buttonDelete);

    buttonDelete.addEventListener('click', (e) => {
        removeMovie(imageId);
        ARTICLE.remove();

        if(isDatabaseEmpty()) {
            goToElementCreatePage();
        }
    });
    
    ARTICLE.appendChild(FIGURE);
    ARTICLE.appendChild(H3);
    ARTICLE.appendChild(SPAN);
    // ARTICLE.appendChild(LINK);
    // ARTICLE.appendChild(buttonDelete);
    ARTICLE.appendChild(flex);
    
    return ARTICLE;
}