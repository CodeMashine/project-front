import * as playersApi from "../../resourses/api.js";
import {renderPageLine} from "../renderPageLine.js";
import {renderTable} from "./renderTable.js";
import {renderEditRow} from "./renderEditRow.js";
import {btnCreator} from "../btnCreator.js";

export function renderPlayerRow(player) {
    const row = document.createElement("tr");
    for (let field in player) {
        let cell = document.createElement("td");
        let output = player[field];
        if (field === "birthday") {
            output = getLocaleDate(player[field]);
        }
        cell.dataset.name = field;
        cell.innerText = output;
        row.append(cell);
    }

    let editBtn = btnCreator("edit")
    editBtn.addEventListener("click", (e) => {
        editBtnHandler(row, player);
    })

    let deleteBtn = btnCreator("delete")
    deleteBtn.addEventListener("click", (i) => {
        deletePlayer(player.id);
        renderTable();
        renderPageLine();
    })

    let editBtnTd = tdDecorator(editBtn);
    editBtnTd.dataset.name = "first_btn";

    let deleteBtnTd = tdDecorator(deleteBtn);
    deleteBtnTd.dataset.name = "second_btn";

    row.append(editBtnTd, deleteBtnTd);
    return row;
}

function editBtnHandler(row, player) {
    renderEditRow(row, player);
}

async function deletePlayer(id) {
    await playersApi.deletePlayer(id);
}

function getLocaleDate(timestamp) {
    return new Date(timestamp).toLocaleDateString("ru-RU")
}

function tdDecorator(someElement) {
    let td = document.createElement("td");
    td.append(someElement);
    return td;
}



