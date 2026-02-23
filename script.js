let word = prompt("Enter: characters, spells, books, movies, potions");

let ul = document.querySelector("#details");
let baseUrl = "https://api.potterdb.com/v1/";
let totalUrl = baseUrl + word;

function saveToLocal(key, data){
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromLocal(key){
    return JSON.parse(localStorage.getItem(key));
}


async function getImg(){

    try{

        let stored = getFromLocal(word);

        if(stored){
            renderData(stored);
            return;
        }

        const config = {
            headers:{ Accept:"application/json" }
        };

        let res = await axios.get(totalUrl, config);
        let apiData = res.data.data;

        saveToLocal(word, apiData);
        renderData(apiData);

    }
    catch(error){
        console.log(error);
        alert("No Details Found");
    }
}


function renderData(data){

    ul.innerHTML = "";

    data.forEach(ele => {

        let card = document.createElement("div");
        card.className = "card";

        if(word === "characters"){
            card.innerHTML = `
                <li>${ele.attributes.name}</li>
                <img src="${ele.attributes.image || ''}">
            `;
        }

        else if(word === "spells"){
            card.innerHTML = `
                <li>${ele.attributes.name}</li>
                <p>Category: ${ele.attributes.category}</p>
                <p>Effect: ${ele.attributes.effect}</p>
                <img src="${ele.attributes.image || ''}">
            `;
        }

        else if(word === "books"){
            card.innerHTML = `
                <li>${ele.attributes.title}</li>
                <img src="${ele.attributes.cover || ''}">
            `;
        }

        else if(word === "movies"){
            card.innerHTML = `
                <li>${ele.attributes.title}</li>
                <p>Year: ${ele.attributes.release_date}</p>
                <p>${ele.attributes.summary}</p>
                <img src="${ele.attributes.poster || ''}">
            `;
        }

        else if(word === "potions"){
            card.innerHTML = `
                <li>${ele.attributes.name}</li>
                <p>${ele.attributes.effect}</p>
                <img src="${ele.attributes.image || ''}">
            `;
        }

        ul.appendChild(card);

    });
}


let btn = document.querySelector("#hpimg");
btn.innerText = `Show ${word}`;
btn.addEventListener("click", getImg);

document.querySelector("#clearCache")
        .addEventListener("click", () => {
            localStorage.clear();
            alert("Cache Cleared");
        });
