import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-not-found-view',
  imports: [],
  templateUrl: './not-found-view.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './not-found-view.css'
})

export class NotFoundView implements OnInit{
    constructor(
        private titleService: Title
    ){}

    ngOnInit() { this.titleService.setTitle("DMNStudio - 404"); }
}
