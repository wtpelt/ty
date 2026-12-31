import { AfterViewInit, Component, ElementRef, HostListener, OnInit, ChangeDetectionStrategy, ViewChild, inject } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NgClass } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { LatestMusicComponent } from './latest-music/latest-music.component';
import { FooterComponent } from './footer/footer.component';
import { EmbedYieldService } from './player/embed-yield.service';
import { HostedPlayerService } from './player/hosted-player.service';
import { ImmersiveFieldComponent } from './player/immersive-field.component';
import { ArtworkLensService } from './player/artwork-lens.service';
import { BackgroundViewService } from './player/background-view.service';

// Interface to define the structure of an image configuration
interface ImageConfig {
  imgClass: string;
  position: string;
  bgSize?: string;  // Add optional bgSize property
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NgClass, HeaderComponent, HomeComponent, RouterOutlet, LatestMusicComponent, FooterComponent, ImmersiveFieldComponent]
})
export class AppComponent implements OnInit, AfterViewInit {
  title = 'home';
  public name = '';
  bgImg = '';
  bgPosition = '';
  isHomepage = false;
  isMainMusicPage = false;
  defaultPosition: string = 'center';
  defaultBgSize: string = 'contain';
  readonly player = inject(HostedPlayerService);
  readonly backgroundView = inject(BackgroundViewService);
  private embedYield = inject(EmbedYieldService);
  private artworkLens = inject(ArtworkLensService);

  @ViewChild('pageStage') private pageStage?: ElementRef<HTMLElement>;

  // whatever image you want to feature for the homepage
  homeBgImg: string = 'album-21-bg-img';

  // Object to store image configuration against respective keys
  private imageConfig: { [key: string]: ImageConfig } = {
    musicBgImgAll: {
      imgClass: 'music-all-bg-img',
      position: this.defaultPosition,
    },
    albumOneBgImg: {
      imgClass: 'album-one-bg-img',
      position: this.defaultPosition,
    },
    albumTwoBgImg: {
      imgClass: 'album-two-bg-img',
      position: this.defaultPosition,
    },
    albumThreeBgImg: {
      imgClass: 'album-three-bg-img',
      position: this.defaultPosition,
    },
    albumFourBgImg: {
      imgClass: 'album-four-bg-img',
      position: 'top',
    },
    albumFiveBgImg: {
      imgClass: 'album-five-bg-img',
      position: this.defaultPosition,
    },
    albumSixBgImg: {
      imgClass: 'album-six-bg-img',
      position: 'top',
    },
    albumSevenBgImg: {
      imgClass: 'album-seven-bg-img',
      position: 'bottom',
    },
    albumEightBgImg: {
      imgClass: 'album-eight-bg-img',
      position: 'top',
    },
    albumNineBgImg: {
      imgClass: 'album-nine-bg-img',
      position: this.defaultPosition,
    },
    albumTenBgImg: {
      imgClass: 'album-ten-bg-img',
      position: this.defaultPosition,
    },
    albumElevenBgImg: {
      imgClass: 'album-eleven-bg-img',
      position: this.defaultPosition,
    },
    albumTwelveBgImg: {
      imgClass: 'album-twelve-bg-img',
      position: this.defaultPosition,
    },
    album13BgImg: {
      imgClass: 'album-13-bg-img',
      position: this.defaultPosition,
    },
    album14BgImg: {
      imgClass: 'album-14-bg-img',
      position: this.defaultPosition,
    },
    album15BgImg: {
      imgClass: 'album-15-bg-img',
      position: this.defaultPosition,
    },
    album16BgImg: {
      imgClass: 'album-16-bg-img',
      position: this.defaultPosition,
    },
    album17BgImg: {
      imgClass: 'album-17-bg-img',
      position: this.defaultPosition,
    },
    album18BgImg: {
      imgClass: 'album-18-bg-img',
      position: this.defaultPosition,
    },
    album19BgImg: {
      imgClass: 'album-19-bg-img',
      position: this.defaultPosition,
    },
    album20BgImg: {
      imgClass: 'album-20-bg-img',
      position: this.defaultPosition,
    },
    album21BgImg: {
      imgClass: 'album-21-bg-img',
      position: this.defaultPosition,
    },
    homeBgImg: {
      imgClass: this.homeBgImg,
      position: this.defaultPosition,
      // bgSize: this.defaultBgSize,
    },
    aboutBgImg: {
      imgClass: 'about-bg-img',
      position: 'top',
    },
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.embedYield.start();
    this.artworkLens.start();
    this.player.startHotkeys();
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        let route = this.route.root;
        while (route.firstChild) {
          // Find the last activated route
          route = route.firstChild;
        }

        if (route.snapshot.data.bgImg) {
          this.bgImg = route.snapshot.data.bgImg;
        }

        if (route.snapshot.data.bgPosition) {
          this.bgPosition = route.snapshot.data.bgPosition;
        }

        queueMicrotask(() => this.playPageEnter());
      });
  }

  ngAfterViewInit(): void {
    this.playPageEnter();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.backgroundView.active()) {
      this.backgroundView.exit();
    }
  }

  @HostListener('document:fullscreenchange')
  onFullscreenChange(): void {
    if (!document.fullscreenElement && this.backgroundView.active()) {
      this.backgroundView.exit();
    }
  }

  private playPageEnter(): void {
    const stage = this.pageStage?.nativeElement;
    if (!stage || (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      return;
    }
    stage.classList.remove('page-enter');
    void stage.offsetWidth;
    stage.classList.add('page-enter');
  }

  getBgImg() {
    const config = this.imageConfig[this.bgImg];
    return config ? config.imgClass : 'default-img';
  }

  getBgPosition() {
    const config = this.imageConfig[this.bgImg];
    return config ? config.position : 'default-position';
  }

  getBgSize() {
    const config = this.imageConfig[this.bgImg];
    return config?.bgSize || 'cover';
  }
}
