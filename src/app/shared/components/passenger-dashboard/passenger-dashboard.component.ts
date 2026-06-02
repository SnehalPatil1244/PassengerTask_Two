import { Component, OnInit } from '@angular/core';
import { Ipassenger } from '../../models/passenger';
import { PassengerService } from '../../services/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {
PassArr !: Ipassenger[]
checkInArr !: Ipassenger[]
  constructor(private passengerservice : PassengerService) { }

  ngOnInit(): void {
    this.getcheckInPass()
    this.getpassenger()
  }

  getpassenger(){
    this.passengerservice.fetchpassenger()
    .subscribe({
      next : data => {
        this.PassArr = data
      }
    })
  }

  getcheckInPass(){
    this.passengerservice.getcheckedpassenger().subscribe({
      next : data =>{
        this.checkInArr = data
      }
    })
  }

  trackByFun(index : number , passenger : Ipassenger){
    return passenger.id
  }

}
