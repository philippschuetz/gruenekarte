import {Component} from '@angular/core';
import {buildInfo} from "../../build-info";
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [
    RouterLink
  ],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  protected readonly buildInfo = buildInfo;
  protected readonly repoUrl = "https://github.com/philippschuetz/gruenekarte";
  protected commitUrl = `${this.repoUrl}/commit/${this.buildInfo.commitHashFull}`;
}
