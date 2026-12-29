import {Component} from '@angular/core';
import {buildInfo} from "../../build-info";

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  protected readonly buildInfo = buildInfo;
  protected readonly repoUrl = "https://github.com/philippschuetz/gruenekarte";
  protected commitUrl = `${this.repoUrl}/commit/${this.buildInfo.commitHashFull}`;
}
