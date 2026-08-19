"use strict"

import * as playersApi from "./api.js";
import settings from "./settings.js";

function constructUserPerPageBlock() {
    let defaultAmountUserPerPage = settings.userPerPage;
    let selectBlock = document.querySelector(".table-users-select-counter");

    for (let i = 1; i <= 10; i++) {
        let option = document.createElement("option");
        option.className = "table-users-select-counter-cell";
        option.value = i;
        option.textContent = i;
        if (i === defaultAmountUserPerPage) {
            option.selected = true;
        }
        selectBlock.append(option);
    }

    selectBlock.addEventListener("change", (e) => {
        settings.userPerPage = e.target.value;
        fillTable();
        fillFooter();
    })
}

async function fillTable() {
    let tableBody = document.querySelector(".table-users-table-body");
    tableBody.innerHTML = "";
    let json = await playersApi.loadPlayers(settings);

    json.forEach((player) => {
        const row = getPlayerRow(player);
        tableBody.appendChild(row);
    })

}

function getPlayerRow(player) {
    const row = document.createElement("tr");
    for (let field in player) {
        let cell = document.createElement("td");
        let output = player[field];
        if (field === "birthday") {
            output = getLocaleDate(player[field]);
        }
        cell.innerText = output;
        row.appendChild(cell);
    }
    return row;
}

function getLocaleDate(timestamp) {
    return new Date(timestamp).toLocaleDateString("ru-RU")
}

let pageButtons = [];

async function fillFooter() {
    let block = document.querySelector(".footer-counter");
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
    fillTable();
}

function markBtn() {
    pageButtons.forEach((btn)=>{
        if (btn.dataset.serverPage === settings.currentPage) {
            btn.classList.add("btn-chosen");
        } else {
            btn.classList.remove("btn-chosen");
        }
    })
}


export {constructUserPerPageBlock, fillTable, fillFooter} ;