import * as playersApi from "../../api.js";
import {renderSelectBlock} from "./renderSelectBlock.js";
import {renderInputBlock} from "./renderInputBlock.js";
import {btnCreator} from "../btnCreator.js";
import {renderPlayerRow} from "./renderPlayerRow.js";
import {renderTable} from "./renderTable.js";

export function renderEditRow(row,player) {
    for (let cell of row.children) {
        if (!cell.dataset.name || cell.dataset.name === "id" || cell.dataset.name === "birthday" || cell.dataset.name === "level") {
            continue;
        }
        if (cell.dataset.name === "race" || cell.dataset.name === "profession" || cell.dataset.name === "banned") {
            renderSelectBlock(cell,player);
        }
        if(cell.dataset.name === "name" || cell.dataset.name === "title"){
            renderInputBlock(cell,player);
        }
        if(cell.dataset.name === "second_btn"){
            cell.innerHTML ="";
        }
        if(cell.dataset.name === "first_btn"){
            cell.innerHTML="";
            let saveBtn = btnCreator("save");
            cell.append(saveBtn);
            saveBtn.addEventListener("click" ,(e)=> saveBtnHandler(player , row));
        }

    }
}


async function saveBtnHandler(player, row){
    console.log(player);
    let result = await playersApi.updatePlayer(player);
    if(result){
        row.replaceWith(renderPlayerRow(player));
    }else{
        console.error(`player ${player.id} not updated`);
    }
}
