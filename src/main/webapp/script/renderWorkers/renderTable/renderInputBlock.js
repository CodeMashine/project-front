export function renderInputBlock(cell,player){
    let field = cell.dataset.name;
    let current = cell.innerText;

    let input = document.createElement("input");
    input.placeholder = current;
    cell.innerHTML ="";
    cell.append(input);

    input.addEventListener("blur" , (e)=>{
        player[field] = e.target.value ;
    })

}