import * as playersApi from "../../resourses/api.js";
import settings from "../../resourses/settings.js";
import {renderPlayerRow} from "./renderPlayerRow.js";

export async function renderTable() {
    let tableBody = document.querySelector(".table-users-table-body");
    tableBody.innerHTML = "";
    let json = await playersApi.loadPlayers(settings);

    json.forEach((player) => {
        const row = renderPlayerRow(player);
        tableBody.append(row);
    })

}

