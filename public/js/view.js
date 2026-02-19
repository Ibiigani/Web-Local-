export class ObjectView {
   constructor(model, button ) {
    this.model = model;
    this.button = button
    


    //GRADING: 1.A SUBJECT-OVERALL
    this.model.addObserver(() => this.update());

    this.update();

  }
update() {


  if (!this.model.isExposed()) {
    this.button.textContent = "";
     this.button.style.backgroundColor = "#ffffff";
     return;
  } 
  const type = this.model.getType();
  this.button.textContent = type === 0 ? "" : type;


  if (type === 1) 
    this.button.style.backgroundColor = "#ffadad";
  
  else if (type === 2) 
    this.button.style.backgroundColor = "#ffd6a5";
  
  else if (type === 3) 
    this.button.style.backgroundColor = "#caffbf";
  
else 
  this.button.style.backgroundColor = "#e8eef7"
}
 }

