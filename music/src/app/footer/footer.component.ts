import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { aboutSocialLinks, footerSocialLinks } from '../shared/social-links';

@Component({
    selector: 'app-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss'],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterModule]
})
export class FooterComponent {
  public copyrightYear = new Date().getFullYear();
  platformLinks = aboutSocialLinks;
  socialLinks = footerSocialLinks;
}
