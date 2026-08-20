import {playerInfo} from "../../playerInfo.js";

export function renderSelectBlock(cell,player) {
    let field = cell.dataset.name;
    let current = cell.innerText;
    let variants = playerInfo[field];

    let selectBlock = document.createElement("select");
    variants.forEach((variant) => {
        let option = document.createElement("option");
        option.value = option.textContent = variant

        if (variant === current) {
            option.selected = true;
        }
        selectBlock.append(option);
    })
    cell.innerHTML = "";
    cell.append(selectBlock);

    selectBlock.addEventListener("change",(e)=>{
        console.log(e.target.value);
        player[field] = e.target.value;
    })
}