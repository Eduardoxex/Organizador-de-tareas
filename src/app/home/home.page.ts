import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { AddNewTaskPage } from '../add-new-task/add-new-task.page';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {


Todo_List = [{itemName: " ",
      itemDeuDate: "",
      itemPriority: " ",
      itemCategory: " "}]
/*[
    {
      itemName: "Make home work",
      itemDeuDate: "07/22/25",
      itemPriority: "high",
      itemCategory: "home work"

    },
    {
      itemName: "Study english",
      itemDeuDate: "07/23/25",
      itemPriority: "low",
      itemCategory: "home work"

    },
    {
      itemName: "change job",
      itemDeuDate: "08/22/25",
      itemPriority: "medium",
      itemCategory: "personal life"

    },
     {
      itemName: "workout",
      itemDeuDate: "07/28/25",
      itemPriority: "low",
      itemCategory: "personal life",


    }
  ]
    */

  today: number = Date.now();
  
  constructor( public modalCtrl: ModalController) {} 
  
async  AddTask(){

const modal = await this.modalCtrl.create({
  component: AddNewTaskPage
});

 modal.onDidDismiss().then((newtaskobject) => {
  //console.log(newtaskobject.data);
  this.Todo_List.push(newtaskobject.data);
})

return await modal.present();

}

delet(index: any){
  this.Todo_List.splice(index, 1);

}


}
