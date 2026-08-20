"use strict"

import settings from "../settings.js";
import {renderFooter} from "./renderFooter.js"
import {renderTable} from "./renderTable/renderTable.js"

function renderUserAmount() {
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
        renderTable();
        renderFooter();
    })
}


export {renderUserAmount, renderTable , renderFooter} ;