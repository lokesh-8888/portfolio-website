"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import * as shapes from "@/lib/shapes";

const vertex = /* glsl */ `
attribute vec3 aTo; attribute vec3 cFrom; attribute vec3 cTo;
attribute float kFrom; attribute float kTo; attribute float seed;
uniform float uMix, uTime, uSize, uAspect, uBurst, uAlive;
uniform vec2 uMouse;
varying vec3 vColor;

vec3 move(vec3 p, float k, inout vec3 c) {
  float t = uTime * uAlive;
  if (k > 0.5 && k < 1.5) {
    float line = sin(t * 0.7) * 1.35;
    c += vec3(0.6, 0.9, 1.0) * smoothstep(0.14, 0.0, abs(p.y - line));
  } else if (k > 1.5 && k < 2.5) {
    p.y = mod(p.y + 0.9 - t * (0.9 + seed), 3.2) - 0.9;
  } else if (k > 2.5 && k < 3.5) {
    float h = sin(p.x * 3.1 - t * 2.4) * sin(p.z * 2.0 + t) + 0.5 * sin(p.x * 7.0 + t * 3.0 + p.z * 3.0);
    float env = exp(-p.x * p.x * 0.22);
    p.y += h * env * 0.75;
    c *= 0.75 + abs(h) * env * 0.7;
  } else if (k > 3.5) {
    c *= 0.75 + 0.6 * pow(0.5 + 0.5 * sin(t * 2.5 - length(p) * 4.0), 4.0);
  }
  return p;
}

void main() {
  vec3 a = cFrom, b = cTo;
  vec3 from = move(position, kFrom, a);
  vec3 to = move(aTo, kTo, b);
  float m = smoothstep(0.0, 1.0, clamp(uMix * 1.5 - seed * 0.5, 0.0, 1.0));
  vec3 p = mix(from, to, m);
  vec3 scatter = vec3(sin(seed * 91.0), cos(seed * 57.0), sin(seed * 33.0));
  p += scatter * (sin(m * 3.14159) * 0.9 + uBurst * 6.0);
  p += 0.012 * uAlive * vec3(sin(uTime + seed * 40.0), cos(uTime * 1.3 + seed * 70.0), 0.0);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  // particles move out of the pointer's way
  vec2 d = gl_Position.xy / gl_Position.w - uMouse;
  d.x *= uAspect;
  float push = smoothstep(0.22, 0.0, length(d));
  gl_Position.xy += normalize(d + 0.0001) * push * 0.09 * gl_Position.w;
  gl_PointSize = uSize * (0.55 + seed * 0.9) / -mv.z;
  vColor = mix(a, b, m) * (1.0 + push);
}`;

const fragment = /* glsl */ `
uniform float uFade;
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  gl_FragColor = vec4(vColor, pow(1.0 - d * 2.0, 1.4) * uFade);
}`;

// how each shape is framed
const views: Record<string, { yaw: number; pitch: number; scale: number }> = {
  brain: { yaw: 0.25, pitch: 0.08, scale: 1 },
  lesion: { yaw: -0.35, pitch: 0.15, scale: 1.05 },
  car: { yaw: -0.55, pitch: 0.18, scale: 0.95 },
  network: { yaw: 0, pitch: 0, scale: 0.95 },
  stack: { yaw: 0, pitch: 0.42, scale: 0.95 },
  wave: { yaw: -0.3, pitch: 0.5, scale: 0.9 },
  knot: { yaw: 0.3, pitch: -0.5, scale: 0.85 },
  hello: { yaw: 0, pitch: 0, scale: 0.9 },
};

export default function Scene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    } catch {
      return; // no WebGL: the page still reads without the scene
    }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = innerWidth < 800;
    const n = small ? 11000 : 24000;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.z = 8;

    const font = getComputedStyle(document.body).getPropertyValue("--font-display") || "sans-serif";
    const clouds: Record<string, shapes.Cloud> = {
      brain: shapes.brain(n), lesion: shapes.lesion(n), car: shapes.car(n), network: shapes.network(n),
      stack: shapes.stack(n), wave: shapes.wave(n), knot: shapes.knot(n), hello: shapes.word(n, "HELLO", font),
    };

    const geo = new THREE.BufferGeometry();
    const attr = (name: string, size: number) => {
      const a = new THREE.BufferAttribute(new Float32Array(n * size), size);
      geo.setAttribute(name, a);
      return a;
    };
    const from = [attr("position", 3), attr("cFrom", 3), attr("kFrom", 1)];
    const to = [attr("aTo", 3), attr("cTo", 3), attr("kTo", 1)];
    attr("seed", 1).array.set(Float32Array.from({ length: n }, () => Math.random()));
    const load = (slot: THREE.BufferAttribute[], c: shapes.Cloud) =>
      [c.pos, c.col, c.kind].forEach((data, i) => {
        slot[i].array.set(data);
        slot[i].needsUpdate = true;
      });

    const u = {
      uMix: { value: 0 }, uTime: { value: 0 }, uSize: { value: 1 }, uAspect: { value: 1 },
      uBurst: { value: still ? 0 : 1 }, uAlive: { value: still ? 0 : 1 }, uFade: { value: 0.9 },
      uMouse: { value: new THREE.Vector2(9, 9) },
    };
    const material = new THREE.ShaderMaterial({
      uniforms: u, vertexShader: vertex, fragmentShader: fragment,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, material);
    points.frustumCulled = false;
    scene.add(points);

    const stops = Array.from(document.querySelectorAll<HTMLElement>("[data-shape]"));
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = u.uAspect.value = w / h;
      camera.updateProjectionMatrix();
      u.uSize.value = (w < 800 ? 34 : 40) * renderer.getPixelRatio() * Math.min(1.3, h / 850);
    };
    resize();

    const mouse = new THREE.Vector2(0, 0);
    const onMove = (e: PointerEvent) => {
      mouse.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
      u.uMouse.value.copy(mouse);
    };
    const onLeave = () => u.uMouse.value.set(9, 9);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onLeave);
    document.addEventListener("pointerleave", onLeave);
    addEventListener("resize", resize);

    let pair = "";
    const cur = { x: 0, y: 0, s: 1, yaw: 0, pitch: 0 };
    const clock = new THREE.Clock();
    let first = true;

    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = (u.uTime.value += dt);
      // which two sections are we between?
      const mid = innerHeight / 2;
      const centres = stops.map((s) => {
        const b = s.getBoundingClientRect();
        // tall sections hold their shape for as long as they cover the screen centre
        const half = Math.max(0, b.height / 2 - innerHeight / 2);
        return [b.top + b.height / 2 - half, b.top + b.height / 2 + half];
      });
      let i = 0;
      while (i < stops.length - 2 && mid > centres[i + 1][0]) i++;
      const gap = centres[i + 1][0] - centres[i][1];
      let mix = THREE.MathUtils.clamp((mid - centres[i][1]) / (gap || 1), 0, 1);
      mix = THREE.MathUtils.clamp((mix - 0.15) / 0.7, 0, 1);
      if (still) mix = Math.round(mix);
      const a = stops[i].dataset.shape!, b = stops[i + 1].dataset.shape!;
      if (a + b !== pair) {
        pair = a + b;
        load(from, clouds[a]);
        load(to, clouds[b]);
      }
      u.uMix.value = mix;
      u.uBurst.value *= Math.pow(0.08, dt);

      const wide = el.clientWidth >= 900;
      const half = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const spot = (s: HTMLElement) => {
        const side = s.dataset.side;
        const word = s.dataset.shape === "hello";
        if (wide) return { x: side === "left" ? -half * camera.aspect * 0.46 : side === "right" ? half * camera.aspect * 0.46 : 0, y: side === "top" ? half * 0.5 : 0, k: 1 };
        return { x: 0, y: half * (word ? 0.68 : 0.46), k: Math.min(1, camera.aspect * 1.05) };
      };
      const pa = spot(stops[i]), pb = spot(stops[i + 1]), va = views[a], vb = views[b];
      const lerp = THREE.MathUtils.lerp;
      const ease = first || still ? 1 : 1 - Math.pow(0.002, dt);
      first = false;
      const sway = still || (mix < 0.5 ? a : b) === "hello" ? 0 : Math.sin(t * 0.35) * 0.35;
      cur.x += (lerp(pa.x, pb.x, mix) - cur.x) * ease;
      cur.y += (lerp(pa.y, pb.y, mix) - cur.y) * ease;
      cur.s += (lerp(va.scale * pa.k, vb.scale * pb.k, mix) - cur.s) * ease;
      cur.yaw += (lerp(va.yaw, vb.yaw, mix) + sway + mouse.x * 0.25 - cur.yaw) * ease;
      cur.pitch += (lerp(va.pitch, vb.pitch, mix) - mouse.y * 0.15 - cur.pitch) * ease;
      points.position.set(cur.x, cur.y, 0);
      points.scale.setScalar(cur.s);
      points.rotation.set(cur.pitch, cur.yaw, 0);
      // dim the cloud where text sits on top of it
      u.uFade.value = wide ? 0.9 : 0.75;
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onLeave);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("resize", resize);
      geo.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="scene" aria-hidden="true" />;
}
