import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { AudioDynamics } from './hosted-track';
import { HostedPlayerService } from './hosted-player.service';
import { ImmersiveInputService } from './immersive-input.service';

const SILENT_DYNAMICS: AudioDynamics = { level: 0, bass: 0, mid: 0, high: 0 };
const FIELD_FADE_MS = 360;

export function fieldModeForPageClass(pageClass: string): number {
  if (pageClass.includes('album-four')) {
    return 0;
  }
  if (pageClass.includes('album-seven')) {
    return 1;
  }
  if (pageClass.includes('album-ten')) {
    return 2;
  }
  if (pageClass.includes('album-twelve')) {
    return 3;
  }
  if (pageClass.includes('album-15')) {
    return 4;
  }
  if (pageClass.includes('album-20')) {
    return 6;
  }
  if (pageClass.includes('album-21')) {
    return 7;
  }
  if (pageClass.includes('album-one')) {
    return 8;
  }
  if (pageClass.includes('album-two')) {
    return 9;
  }
  if (pageClass.includes('album-three')) {
    return 10;
  }
  if (pageClass.includes('album-five')) {
    return 11;
  }
  if (pageClass.includes('album-six')) {
    return 12;
  }
  if (pageClass.includes('album-eight')) {
    return 13;
  }
  if (pageClass.includes('album-nine')) {
    return 14;
  }
  if (pageClass.includes('album-eleven')) {
    return 15;
  }
  if (pageClass.includes('album-13')) {
    return 16;
  }
  if (pageClass.includes('album-14')) {
    return 17;
  }
  if (pageClass.includes('album-16')) {
    return 18;
  }
  if (pageClass.includes('album-17')) {
    return 19;
  }
  if (pageClass.includes('album-18')) {
    return 20;
  }
  if (pageClass.includes('album-19')) {
    return 21;
  }
  return 5;
}

export function artworkMayWarp(pageClass: string): boolean {
  return [
    'album-three',
    'album-four',
    'album-seven',
    'album-ten',
    'album-twelve',
    'album-13',
    'album-15',
    'album-17',
    'album-18',
    'album-19',
    'album-20',
    'album-21',
    'music-all-bg-img',
  ].some((name) => pageClass.includes(name));
}

export function backgroundUrlFromCss(value: string): string {
  const match = value.match(/url\(["']?(.*?)["']?\)/);
  return match?.[1] ?? '';
}

export function fieldDynamics(playing: boolean, dynamics: AudioDynamics): AudioDynamics {
  return playing ? dynamics : SILENT_DYNAMICS;
}

export function nebulaSpinSpeed(playing: boolean, bass: number, high: number): number {
  return (playing ? 0.055 : 0.028) + bass * 0.04 + high * 0.018;
}

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const FRAGMENT_SHADER = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform sampler2D uPrevTex;
uniform vec2 uRes;
uniform vec2 uTexSize;
uniform vec2 uLook;
uniform float uTime;
uniform float uBass;
uniform float uMid;
uniform float uHigh;
uniform float uLevel;
uniform float uMode;
uniform float uPulse;
uniform float uShove;
uniform vec2 uHit;
uniform float uPlaying;
uniform float uFade;
uniform float uSpin;
uniform float uWarp;

vec2 coverUv(vec2 uv) {
  float screenAspect = uRes.x / max(uRes.y, 1.0);
  float texAspect = uTexSize.x / max(uTexSize.y, 1.0);
  vec2 scale = vec2(1.0);
  if (screenAspect > texAspect) {
    scale.y = texAspect / screenAspect;
  } else {
    scale.x = screenAspect / texAspect;
  }
  return (uv - 0.5) * scale + 0.5;
}

void main() {
  vec2 uv = coverUv(vUv);
  float idle = 1.0 - uPlaying;
  uv += uLook * (0.028 + uPlaying * 0.017);
  uv.x += uShove * 0.03;
  if (uWarp > 0.5) {
    float zoom = 1.035 + idle * 0.012 * sin(uTime * 0.22) + uLevel * 0.08 + uPulse * 0.03;
    uv = (uv - 0.5) / zoom + 0.5;
    uv.x += sin(uTime * 0.16 + uv.y * 3.2) * (0.0024 + idle * 0.0016);
    uv.y += cos(uTime * 0.13 + uv.x * 2.8) * (0.0018 + idle * 0.0012);

    if (uMode < 0.5) {
      float shore = smoothstep(0.18, 0.92, uv.y);
      uv.x += sin(uv.y * 28.0 + uTime * 0.7) * (0.008 + uBass * 0.028) * shore;
      uv.y += cos(uv.x * 18.0 + uTime * 0.55) * (0.004 + uMid * 0.016);
    } else if (uMode < 1.5) {
      uv.x += sin(uTime * 0.35 + uv.y * 6.0) * (0.008 + uMid * 0.02);
      uv.y += cos(uTime * 0.28 + uv.x * 5.0) * (0.006 + uBass * 0.018);
    } else if (uMode < 2.5) {
      vec2 fromCenter = uv - 0.5;
      uv += fromCenter * (0.01 * sin(uTime * 0.45) + uBass * 0.08 + uPulse * 0.03);
    } else if (uMode < 3.5) {
      vec2 delta = uv - vec2(0.5, 0.58);
      float dist = length(delta);
      uv += normalize(delta + 0.0001) * sin(dist * 34.0 - uTime * 1.1) * (0.004 + uBass * 0.02);
    } else if (uMode < 4.5) {
      vec2 delta = uv - 0.5;
      float angle = uSpin;
      float s = sin(angle);
      float c = cos(angle);
      uv = vec2(c * delta.x - s * delta.y, s * delta.x + c * delta.y) + 0.5;
      uv += (uv - 0.5) * (uBass * 0.018 + uHigh * 0.008);
    } else if (uMode < 6.5) {
      uv.x += sin(uv.y * 7.2 + uTime * 0.46) * (0.024 + uBass * 0.032);
      uv.y += cos(uv.x * 6.0 + uTime * 0.36) * (0.02 + uMid * 0.024);
    } else if (uMode < 7.5) {
      uv.x += sin(uTime * 0.44 + uv.y * 6.8) * (0.022 + uMid * 0.03);
      uv.y += cos(uTime * 0.34 + uv.x * 5.6) * (0.018 + uBass * 0.026);
    } else if (uMode > 19.5 && uMode < 20.5) {
      vec2 fromCenter = uv - vec2(0.5, 0.42);
      uv += fromCenter * (0.016 * sin(uTime * 0.4) + uBass * 0.055 + uLevel * 0.02);
      uv.x += sin(uv.y * 9.0 + uTime * 0.34) * (0.009 + uMid * 0.02);
      uv.y += cos(uv.x * 7.5 + uTime * 0.28) * (0.008 + uBass * 0.016);
    } else {
      uv.x += sin(uTime * 0.32 + uv.y * 5.4) * (0.01 + uMid * 0.018);
      uv.y += cos(uTime * 0.26 + uv.x * 4.6) * (0.008 + uBass * 0.014);
    }

    vec2 hit = coverUv(uHit);
    float ripple = sin(distance(uv, hit) * 42.0 - uTime * 8.0) * uPulse * (0.008 + uPlaying * 0.004);
    uv += ripple;
  } else {
    float pace = 0.07 + uMode * 0.002;
    uv.x += sin(uTime * pace + uMode * 0.37) * (0.008 + uPlaying * 0.005);
    uv.y += cos(uTime * pace * 0.78 + uMode * 0.21) * (0.006 + uPlaying * 0.004);
    float zoom = 1.028 + (0.01 + uPlaying * 0.008) * sin(uTime * 0.13 + uMode * 0.33) + uPulse * 0.01;
    uv = (uv - 0.5) / zoom + 0.5;
  }

  vec2 sampleUv = clamp(uv, 0.001, 0.999);
  vec3 nextColor = texture2D(uTex, sampleUv).rgb;
  vec3 prevColor = texture2D(uPrevTex, sampleUv).rgb;
  vec3 color = mix(prevColor, nextColor, uFade);
  color += texture2D(uTex, clamp(uv + vec2(0.004, 0.0) * uHigh, 0.001, 0.999)).rgb * uHigh * 0.18 * uWarp;
  float light = 0.62 + idle * 0.04 + uLevel * 0.5 * uWarp + uPlaying * 0.08;
  color *= light;
  float vignette = smoothstep(1.15, 0.28, length(vUv - 0.5));
  color *= 0.42 + vignette * 0.7;
  gl_FragColor = vec4(color, 1.0);
}
`;

@Component({
  selector: 'app-immersive-field',
  templateUrl: './immersive-field.component.html',
  styleUrls: ['./immersive-field.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ImmersiveFieldComponent implements AfterViewInit, OnDestroy {
  readonly player = inject(HostedPlayerService);
  private readonly input = inject(ImmersiveInputService);

  @ViewChild('canvas') private canvasRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('glow') private glowRef?: ElementRef<HTMLDivElement>;
  @ViewChild('probe') private probeRef?: ElementRef<HTMLDivElement>;
  pageClass = '';

  private gl: WebGLRenderingContext | null = null;
  private program: WebGLProgram | null = null;
  private textures: [WebGLTexture | null, WebGLTexture | null] = [null, null];
  private currentTex = 0;
  private frame = 0;
  private loadedField = '';
  private texWidth = 1;
  private texHeight = 1;
  private startTime = 0;
  private fade = 1;
  private fadeStarted = 0;
  private textureReady = false;
  private spin = 0;
  private lastSpinTime = 0;
  private uniforms: Record<string, WebGLUniformLocation | null> = {};

  ngAfterViewInit(): void {
    this.input.start();
    this.startTime = performance.now();
    this.loop();
  }

  ngOnDestroy(): void {
    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }
    this.clearCssVars();
    document.querySelector('#full-wrap')?.classList.remove('is-immersive');
  }

  private loop = (): void => {
    this.frame = requestAnimationFrame(this.loop);
    this.input.step();
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) {
      return;
    }
    this.syncPageField();
    const field = this.pageFieldSrc();
    const reducedMotion = this.input.prefersReducedMotion();
    const canvasActive = !!field && (this.textureReady || reducedMotion);
    canvas.classList.toggle('is-active', canvasActive);
    document.querySelector('#full-wrap')?.classList.toggle('is-immersive', canvasActive);
    this.fillViewport(canvas);
    this.writeCssVars();
    this.moveGlow();
    if (!field) {
      return;
    }
    if (reducedMotion) {
      canvas.style.backgroundImage = `url("${field}")`;
      return;
    }
    canvas.style.backgroundImage = '';
    this.ensureGl(canvas);
    this.ensureTexture(field);
    this.draw(canvas, field);
  };

  private ensureGl(canvas: HTMLCanvasElement): void {
    if (this.gl) {
      return;
    }
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) {
      return;
    }
    const program = this.createProgram(gl);
    if (!program) {
      return;
    }
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.textures = [gl.createTexture(), gl.createTexture()];
    this.gl = gl;
    this.program = program;
    [
      'uTex', 'uPrevTex', 'uRes', 'uTexSize', 'uLook', 'uTime', 'uBass', 'uMid', 'uHigh',
      'uLevel', 'uMode', 'uPulse', 'uShove', 'uHit', 'uPlaying', 'uFade', 'uSpin', 'uWarp',
    ].forEach((name) => {
      this.uniforms[name] = gl.getUniformLocation(program, name);
    });
  }

  private syncPageField(): void {
    const wrap = document.querySelector('#full-wrap');
    if (!wrap) {
      return;
    }
    const nextClass = [...wrap.classList].find((name) => name.endsWith('-bg-img') || name === 'default-img') ?? '';
    if (nextClass !== this.pageClass) {
      this.pageClass = nextClass;
    }
    const probe = this.probeRef?.nativeElement;
    if (probe) {
      probe.className = `page-field-probe ${this.pageClass}`.trim();
    }
  }

  private pageFieldSrc(): string {
    const probe = this.probeRef?.nativeElement;
    if (!probe || !this.pageClass) {
      return '';
    }
    return backgroundUrlFromCss(getComputedStyle(probe).backgroundImage);
  }

  private ensureTexture(field: string): void {
    if (!this.gl || this.loadedField === field) {
      return;
    }
    const hadField = !!this.loadedField && this.textureReady;
    this.loadedField = field;
    const image = new Image();
    image.onload = () => {
      if (!this.gl || this.loadedField !== field) {
        return;
      }
      const nextTex = hadField ? 1 - this.currentTex : this.currentTex;
      const texture = this.textures[nextTex];
      if (!texture) {
        return;
      }
      this.texWidth = image.naturalWidth || 1;
      this.texHeight = image.naturalHeight || 1;
      this.gl.bindTexture(this.gl.TEXTURE_2D, texture);
      this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, 1);
      this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.gl.CLAMP_TO_EDGE);
      this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.gl.CLAMP_TO_EDGE);
      this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR);
      this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR);
      this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, image);
      if (hadField) {
        this.currentTex = nextTex;
        this.fade = 0;
        this.fadeStarted = performance.now();
      } else {
        this.fade = 1;
      }
      this.textureReady = true;
    };
    image.src = field;
  }

  private draw(canvas: HTMLCanvasElement, field: string): void {
    const gl = this.gl;
    const program = this.program;
    const texture = this.textures[this.currentTex];
    const prevTexture = this.textures[1 - this.currentTex] ?? texture;
    if (!gl || !program || !texture) {
      canvas.style.backgroundImage = `url("${field}")`;
      return;
    }
    const width = Math.max(1, Math.floor(window.innerWidth * 0.75));
    const height = Math.max(1, Math.floor(window.innerHeight * 0.75));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    if (this.fade < 1) {
      this.fade = Math.min(1, (performance.now() - this.fadeStarted) / FIELD_FADE_MS);
    }
    const playing = this.fieldIsPlaying();
    const dynamics = this.fieldMotionDynamics(playing);
    const now = performance.now();
    if (!this.lastSpinTime) {
      this.lastSpinTime = now;
    }
    const dt = Math.min(0.05, (now - this.lastSpinTime) / 1000);
    this.lastSpinTime = now;
    this.spin += nebulaSpinSpeed(playing, dynamics.bass, dynamics.high) * dt;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(this.uniforms['uTex'], 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, prevTexture);
    gl.uniform1i(this.uniforms['uPrevTex'], 1);
    gl.uniform2f(this.uniforms['uRes'], canvas.width, canvas.height);
    gl.uniform2f(this.uniforms['uTexSize'], this.texWidth, this.texHeight);
    gl.uniform2f(this.uniforms['uLook'], this.input.lookX, this.input.lookY);
    gl.uniform1f(this.uniforms['uTime'], (performance.now() - this.startTime) / 1000);
    gl.uniform1f(this.uniforms['uBass'], dynamics.bass);
    gl.uniform1f(this.uniforms['uMid'], dynamics.mid);
    gl.uniform1f(this.uniforms['uHigh'], dynamics.high);
    gl.uniform1f(this.uniforms['uLevel'], dynamics.level);
    gl.uniform1f(this.uniforms['uMode'], fieldModeForPageClass(this.pageClass));
    gl.uniform1f(this.uniforms['uPulse'], this.input.pulse);
    gl.uniform1f(this.uniforms['uShove'], this.input.shove);
    gl.uniform2f(this.uniforms['uHit'], this.input.hitX, this.input.hitY);
    gl.uniform1f(this.uniforms['uPlaying'], playing ? 1 : 0);
    gl.uniform1f(this.uniforms['uFade'], this.fade);
    gl.uniform1f(this.uniforms['uSpin'], this.spin);
    gl.uniform1f(this.uniforms['uWarp'], artworkMayWarp(this.pageClass) ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  private fieldIsPlaying(): boolean {
    return this.player.playing();
  }

  private fieldMotionDynamics(playing: boolean) {
    return fieldDynamics(playing, this.player.readDynamics());
  }

  private writeCssVars(): void {
    const dynamics = this.fieldMotionDynamics(this.fieldIsPlaying());
    const root = document.documentElement;
    root.style.setProperty('--audio-level', dynamics.level.toFixed(3));
    root.style.setProperty('--audio-bass', dynamics.bass.toFixed(3));
    root.style.setProperty('--audio-mid', dynamics.mid.toFixed(3));
    root.style.setProperty('--audio-high', dynamics.high.toFixed(3));
    root.style.setProperty('--look-x', this.input.lookX.toFixed(3));
    root.style.setProperty('--look-y', this.input.lookY.toFixed(3));
  }

  private clearCssVars(): void {
    const root = document.documentElement;
    ['--audio-level', '--audio-bass', '--audio-mid', '--audio-high', '--look-x', '--look-y']
      .forEach((name) => root.style.removeProperty(name));
  }

  private fillViewport(el: HTMLElement | undefined): void {
    if (!el) {
      return;
    }
    el.style.height = `${window.innerHeight}px`;
  }

  private moveGlow(): void {
    const glow = this.glowRef?.nativeElement;
    if (!glow) {
      return;
    }
    if (this.input.prefersReducedMotion()) {
      glow.style.opacity = '0';
      return;
    }
    const x = (this.input.lookX + 1) * 50;
    const y = (this.input.lookY + 1) * 50;
    glow.style.transform = `translate(${x}vw, ${y}vh)`;
    glow.style.opacity = this.fieldIsPlaying() ? '0.55' : '0.26';
  }

  private createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
    const vertex = this.compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = this.compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertex || !fragment) {
      return null;
    }
    const program = gl.createProgram();
    if (!program) {
      return null;
    }
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(gl.getProgramInfoLog(program));
      return null;
    }
    return program;
  }

  private compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
    const shader = gl.createShader(type);
    if (!shader) {
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader));
      return null;
    }
    return shader;
  }
}
