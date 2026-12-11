import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-day-itinerary',
  templateUrl: './day-itinerary.component.html',
  styleUrls: ['./day-itinerary.component.scss']
})
export class DayItineraryComponent implements OnInit {

  public allExpanded = false;

  constructor(public commonService: CommonService) { }

  ngOnInit(): void {
    console.log(this.commonService.days);
  }

  public toggle(index: number): void {
    this.commonService.days[index].expanded = !this.commonService.days[index].expanded;
  }

  public toggleAll(): void {
    this.allExpanded = !this.allExpanded;
    this.commonService.days.forEach((day:any) => {
      day.expanded = this.allExpanded;
    });
  }

}
