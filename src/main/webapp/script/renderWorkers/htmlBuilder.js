import {renderPageLine} from "./renderPageLine.js"
import {renderTable} from "./renderTable/renderTable.js"
import {renderUserAmount} from "./renderUserAmount.js";
import {formHandler} from "./formHandler.js";

function start() {
    renderUserAmount();
    renderTable();
    renderPageLine();
    formHandler();
}


export {start} ;