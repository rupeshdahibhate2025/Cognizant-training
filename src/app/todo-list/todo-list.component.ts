import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {
  task="";
  taskList:{id:number,task:string}[]=[];

  addtask(){
    this.taskList.push({id:this.taskList.length+1 , task:this.task});
    this.task=' ';
    console.log(this.taskList);
  }

  deleteTask(taskid:number){
    // filter will return new array containing the element with new condition
    // it will not modify the original array
    this.taskList = this.taskList.filter((item)=>item.id!=taskid);

  }

  update(taskid:number , taskstr:string){
    this.task = taskstr;
    
  }





}
