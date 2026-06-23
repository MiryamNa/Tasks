import { StatusEnum } from "./StatusEnum"


export interface ITask{
     taskId:number,
    name:string,
    description:string,
    price:number,
    scheduling: string,
    status:StatusEnum
}