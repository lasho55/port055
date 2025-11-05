import { Component } from '@angular/core';

@Component({
  selector: 'about-me',
  standalone: false,
  templateUrl: './about-me.html',
  styleUrl: './about-me.css',
})
export class AboutMe {

  public date = new Date();
}
