import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Ipassenger } from '../../models/passenger';
import { PassengerService } from '../../services/passenger.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {
@Input() passobj !: Ipassenger
isInEditMode : boolean = false
@ViewChild('fullname') fullname !: ElementRef

  constructor(private passservice : PassengerService,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onUpdate(){
    this.passobj.fullname = this.fullname.nativeElement.value
    this.passservice.onUpdatepassenger(this.passobj)
    .subscribe({
      next : data => {
        this.snackbar.opensanckbar(data.msg)
        this.isInEditMode = false
      },
      error : err=>{
        this.snackbar.opensanckbar(err.msg)
      }
    })
  }
  onRemove(){
    this.passservice.onRemovepassenger(this.passobj.id)
    .subscribe({
      next : data => {
        this.snackbar.opensanckbar(data.msg)
        this.isInEditMode = false
      },
      error : err => {
        this.snackbar.opensanckbar(err.msg)
      }
    })

  }

}
