//GRADING: SUBJECT
class GridObjectArea {
  constructor() {
    this.type = 0;
    this.exposed = true;
    this.observers = [];
  }

  // GRADING: OBSERVE
  addObserver(observer) {
    this.observers.push(observer);

  }
  // GRADING: TRIGGER
  notify() {
    this.observers.forEach(obs => obs());
  }

  setType(t) {
    this.type = t;
    this.notify(); // GRADING: TRIGGER
    

  }
  getType() {
    return this.type;
  }

setExposed(value) {
  this.exposed = value;
  this.notify(); // GRADING: TRIGGER
}

isExposed() {
  return this.exposed;
 }
}
// 3x3 model grid
export function createGrid() {
    const grid = [];
for(let r = 0; r < 3; r++) {
  grid[r] = [];
  for (let c = 0; c < 3; c++){
    grid[r][c] = new GridObjectArea();
  }  

}
return grid;
}
// GRADING: 1.A SUBJECT-OVERALL
export class GameState {
  constructor() {
    this.message = "Game Ready";
    this.observers = [];
  }
  //GRADING: 1.A OBSERVER-OVERALL
  addObserver(observer) {
    this.observers.push(observer);
  }

//GRADING: 1.A TRIGGER-OVERALL
notify() {
  this.observers.forEach(obs => obs());
}
setMessage(msg) {
  this.message = msg;
  this.notify();
}
getMessage() {
  return this.message;

}
}
