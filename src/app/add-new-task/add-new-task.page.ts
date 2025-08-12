import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { TodoService } from '../todo.service';



@Component({
  selector: 'app-add-new-task',
  templateUrl: './add-new-task.page.html',
  styleUrls: ['./add-new-task.page.scss'],
  standalone: false,
})
export class AddNewTaskPage implements OnInit {
  
  categorys: string[] = []
 
  newtaskobject={};
  taskName: string = "";
  taskDeuDate: string = "";
  taskPriority: string = "";
  taskCategory: string = "";
  objectTask: any;


constructor( public ModalCtrl: ModalController, public todoservice: TodoService) {}

back(){
  this.ModalCtrl.dismiss(this.objectTask);
}

  ngOnInit() {
    this.categorys.push("Work");
    this.categorys.push("Personal");
    this.categorys.push("Study");
    this.categorys.push("relationships");
  }

  SelectedCategory(index: any){

    this.taskCategory = this.categorys[index]
  }

  async addnewtask(){
 this.objectTask = ({
  itemName: this.taskName,
  itemDeuDate: this.taskDeuDate,
  itemCategory: this.taskCategory,
  itemPriority: this.taskPriority

 })

 this.back();

  }

}
