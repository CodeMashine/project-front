import * as playersApi from "../resourses/api.js";
import settings from "../resourses/settings.js";
import {renderTable} from "./renderTable/renderTable.js";

let pageButtons = [];

export async function renderPageLine() {
    let block = document.querySelector(".page-line-counter");
    block.innerHTML = "";
    let amountPlayers = await playersApi.getPlayersAmount();
    let amountPages = amountPlayers / settings.userPerPage;
    for (let i = 0; i < amountPages; i++) {
        let btn = document.createElement("button");
        btn.textContent = i + 1;
        btn.dataset.serverPage = i;
        btn.addEventListener("click", chosePage);
        block.append(btn);
        pageButtons.push(btn);
    }
    markBtn();
}

function chosePage(event) {
    let serverPage = event.target.dataset.serverPage;
    settings.currentPage = serverPage;
    markBtn();
    renderTable();
}

function markBtn() {
    pageButtons.forEach((btn)=>{
        if (btn.dataset.serverPage == settings.currentPage) {
            btn.classList.add("btn-chosen");
        } else {
            btn.classList.remove("btn-chosen");
        }
    })
}
