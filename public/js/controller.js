import { createGrid, GameState } from "./model.js";
import { ObjectView } from "./view.js";


document.addEventListener("DOMContentLoaded", () => {

  const grid1Element = document.getElementById("grid1");
  const grid2Element = document.getElementById("grid2");
  const infoArea = document.getElementById("squareInfoArea");
  const statusArea = document.getElementById("statusArea");
  const buildCheckBox = document.getElementById("buildCheckBox");
  const displayCheckBox = document.getElementById("displayCheckBox");
  const cheatMode = document.getElementById("cheatMode");
  const activeTypeDisplay = document.getElementById("activeType");

  const type1Btn = document.getElementById("type1");
  const type2Btn = document.getElementById("type2");
  const type3Btn = document.getElementById("type3");
  const removeButton = document.getElementById("remove");
  const resetButton = document.getElementById("reset");

  const player1Grid = createGrid();
  const player2Grid = createGrid();

  const gameState = new GameState();

  //GRADING: 1.A OBSERVER-OVERALL
  gameState.addObserver(() => {
      statusArea.textContent = gameState.getMessage();
  });
 
 let activeType = 0;


  
  // GRID
  function buildGrid(grid, container) {
  for (let r = 0; r < 3; r++) {

    for (let c = 0; c < 3; c++) {

      const button = document.createElement("button");
      button.id = `btn_${r}_${c}`;
      container.appendChild(button);

      
      new ObjectView(grid[r][c], button);  

      button.addEventListener("click", () => {

       if(displayCheckBox.checked) {
        infoArea.textContent = `r${r} c${c} Type t${grid[r][c].getType()}.`;
        return;
       }

       //BUILD MODE
       if (buildCheckBox.checked) {

           
           grid[r][c].setType(activeType);
           grid[r][c].setExposed(true);
      }
      else {
        grid[r][c].setExposed(true);
      }
      saveState();
    });
  }

}
  }
  buildGrid(player1Grid, grid1Element, );
  buildGrid(player2Grid, grid2Element, );
//TYPE BUTTONS
  type1Btn.addEventListener("click", () => {
    activeType = 1;
    activeTypeDisplay.textContent = "Active Type: 1";
  });
  type2Btn.addEventListener("click", () => {
    activeType = 2;
    activeTypeDisplay.textContent = "Active Type: 2";
  });
  type3Btn.addEventListener("click", () => {
    activeType = 3;
    activeTypeDisplay.textContent = "Active Type: 3";
  });

  removeButton.addEventListener("click", () => {
    activeType = 0;
    activeTypeDisplay.textContent = "Active Type: 0";

  });
  cheatMode.addEventListener("click", () => {
    const grids = [player1Grid, player2Grid];

    grids.forEach(grid => {
      for(let r = 0; r < 3; r++) {
        for(let c = 0; c < 3; c++) {
          grid[r][c].setExposed(cheatMode.checked);
        }

    }
  });
  saveState();
});

resetButton.addEventListener("click", () => {
  [player1Grid, player2Grid].forEach(grid => {
    for(let r = 0; r < 3; r++){
      for(let c = 0; c < 3; c++) {
        grid[r][c].setType(0);
        grid[r][c].setExposed(true);
      }
    }  
  });
  localStorage.removeItem("gameState");
  gameState.setMessage("Game Reset");
});
function saveState() {

  const state = {
    player1: serializeGrid(player1Grid),player2: serializeGrid(player2Grid)
  };
  localStorage.setItem("gameState", JSON.stringify(state));
}
function serializeGrid(grid) {
  return grid.map(row => row.map(cell => ({ type: cell.getType(), exposed: cell.isExposed()
}))
  );
}
 function loadState() {
  const saved = localStorage.getItem("gameState");
  if (!saved) return;

  const state = JSON.parse(saved);
  [player1Grid, player2Grid].forEach((grid, index) => {
    const data = index === 0 ? state.player1 : state.player2;
    for(let r = 0; r < 3; r++) {
        for(let c = 0; c < 3; c++) {
          grid[r][c].setType(data[r][c].type);
          grid[r][c].setExposed(data[r][c].exposed);
        }
    }
 });
}

loadState();
});


    