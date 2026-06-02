import { Injectable } from '@angular/core';
import { Ipassenger, Ires } from '../models/passenger';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
  passengerArr : Array<Ipassenger> = [
  {
    id:"1",
    fullname:'Stephen',
    ckeckedIn:true,
     checkInDate:11234567899,
     children:null
  },
  {
    id:"2",
    fullname:'Rose',
    ckeckedIn:false,
     checkInDate:null,
     children:[
      {name:'Ted',age:12},
      {name:'Chioe',age:7}
     ]
  },
  {
    id:"3",
    fullname:'john',
    ckeckedIn:false,
     checkInDate:18765421,
     children:null
  },
  {
    id:"2",
    fullname:'may',
    ckeckedIn:true,
     checkInDate:null,
     children:[
      {name:'hdd',age:14},
      {name:'fsd',age:6}
     ]
  }
  ]

  constructor() { }

  fetchpassenger() : Observable<Ipassenger[]>{
    return of(this.passengerArr)

  }

  getcheckedpassenger(){
    return of(this.passengerArr.filter(ele => ele.ckeckedIn === true))
  }

  onUpdatepassenger(updatedobj : Ipassenger): Observable<Ires<Ipassenger>>{
    let getindex = this.passengerArr.findIndex(s => s.id === updatedobj.id)
    this.passengerArr[getindex] = updatedobj
    return of({
      msg : `The Passenger With Id ${updatedobj.id} Is Updated Successfully !!`,
      data : updatedobj
    })
  }

  onRemovepassenger(id : string) :Observable<Ires<Ipassenger>>{
    let getindex = this.passengerArr.findIndex(s => s.id === id)
   let removeid =  this.passengerArr.splice(getindex,1)
    return of({
      msg : `The  Passenger Is Id ${removeid[0].id} Is Removed Successfully !!`,
      data : removeid[0]
    })
  }
}
