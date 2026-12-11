import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-cost-breakdown',
  templateUrl: './cost-breakdown.component.html',
  styleUrls: ['./cost-breakdown.component.scss']
})
export class CostBreakdownComponent implements OnInit {

  constructor(public commonService: CommonService, public router: Router) { }

  ngOnInit(): void {
  }

  public navigateLink(index:any){
    this.router.navigate([this.commonService.costBreakdown[index].navigateUrl]);
  }
}
