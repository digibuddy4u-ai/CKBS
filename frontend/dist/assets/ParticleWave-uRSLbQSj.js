import{a as e}from"./rolldown-runtime-Dd404Og2.js";import{c as t,i as n}from"./motion-vendor-BsLlHsY7.js";import{a as r,c as i,i as a,n as o,o as s,r as c,s as l,t as u}from"./three-vendor-CuBmGH-4.js";import{N as d}from"./index-BJhbOfhP.js";import{a as f,i as p,r as m}from"./helpers-BO0CTxpN.js";var h=e(t(),1),g=n();function _({cols:e,rows:t,mouseRef:n,reducedMotion:u}){let f=(0,h.useRef)(null),p=(0,h.useRef)(null),{geometry:m,material:_}=(0,h.useMemo)(()=>{let n=e*t,o=new Float32Array(n*3),s=new Float32Array(n),u=new Float32Array(n),f=0;for(let n=0;n<e;n+=1){let r=n/(e-1);for(let e=0;e<t;e+=1){let n=e/(t-1),i=(r-.5)*18,a=(n-.5)*12;o[f*3]=i,o[f*3+1]=0,o[f*3+2]=a,s[f]=.72+(1-n)*.85,u[f]=Math.min(1,Math.max(0,r*.65+(1-n)*.45)),f+=1}}let p=new a;return p.setAttribute(`position`,new c(o,3)),p.setAttribute(`aScale`,new c(s,1)),p.setAttribute(`aColorMix`,new c(u,1)),{geometry:p,material:new l({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uMouse:{value:new i(0,0)},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,d.particleWave.maxDpr)},uColorBlue:{value:new r(`#105991`)},uColorCyan:{value:new r(`#18BDEB`)}},vertexShader:`
        attribute float aScale;
        attribute float aColorMix;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uPixelRatio;
        varying float vColorMix;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          float waveA = sin(pos.x * 0.58 + uTime * 0.75) * 0.65;
          float waveB = cos(pos.z * 0.85 - uTime * 0.55) * 0.5;
          float waveC = sin((pos.x + pos.z) * 0.42 + uTime * 0.42) * 0.36;
          float pointerLift = (uMouse.x * pos.x * 0.03) + (uMouse.y * pos.z * 0.03);

          pos.y += waveA + waveB + waveC + pointerLift;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float dist = max(1.0, -mvPosition.z);
          gl_PointSize = (28.0 * aScale * uPixelRatio) / dist;

          float edgeFade = smoothstep(-8.5, 4.5, pos.x) * smoothstep(6.2, -4.5, pos.z);
          vAlpha = clamp(0.34 + edgeFade * 0.66, 0.1, 0.95);
          vColorMix = clamp(aColorMix + (pos.y * 0.16), 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColorBlue;
        uniform vec3 uColorCyan;
        varying float vColorMix;
        varying float vAlpha;

        void main() {
          vec2 cxy = 2.0 * gl_PointCoord - 1.0;
          float r = dot(cxy, cxy);
          if (r > 1.0) discard;

          float soft = pow(1.0 - r, 1.75);
          vec3 col = mix(uColorBlue, uColorCyan, vColorMix);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `})}},[e,t]);return(0,h.useEffect)(()=>()=>{m.dispose(),_.dispose()},[m,_]),o((e,t)=>{let r=p.current;r&&(u||(r.uniforms.uTime.value+=t*d.particleWave.waveSpeed*2.2),r.uniforms.uMouse.value.x=s.lerp(r.uniforms.uMouse.value.x,n.current.x,.06),r.uniforms.uMouse.value.y=s.lerp(r.uniforms.uMouse.value.y,n.current.y,.06))}),(0,g.jsx)(`points`,{ref:f,geometry:m,position:[2.4,-1.65,-1.7],rotation:[-.24,-.34,.08],children:(0,g.jsx)(`primitive`,{object:_,ref:p,attach:`material`})})}function v({reducedMotion:e}){let t=(0,h.useRef)(null);return(0,h.useEffect)(()=>{let n=t.current;if(!n)return;let r=n.getContext(`2d`);if(!r)return;let i=0,a=0,o=()=>{let e=Math.min(window.devicePixelRatio||1,1.5),t=n.getBoundingClientRect();n.width=t.width*e,n.height=t.height*e,r.setTransform(e,0,0,e,0,0)};o(),window.addEventListener(`resize`,o);let s=()=>{let t=n.getBoundingClientRect(),o=t.width,c=t.height;r.clearRect(0,0,o,c);for(let e=0;e<38;e+=1)for(let t=0;t<20;t+=1){let n=e/37,i=t/19,s=o*(.28+n*.78),l=c*(.48+i*.5)+Math.sin(n*6+a)*14+Math.cos(i*5-a*.7)*10,u=Math.max(.06,Math.min(.72,n*.6*(1-i*.4)));r.fillStyle=n>.55?`rgba(24, 189, 235, ${u})`:`rgba(16, 89, 145, ${u})`,r.beginPath(),r.arc(s,l,1.3+(1-i)*1.15,0,Math.PI*2),r.fill()}e||(a+=.015,i=requestAnimationFrame(s))};return s(),()=>{cancelAnimationFrame(i),window.removeEventListener(`resize`,o)}},[e]),(0,g.jsx)(`canvas`,{ref:t,"aria-hidden":`true`,className:`h-full w-full pointer-events-none`})}function y(){let e=p(),t=f(`(max-width: 767px)`),n=(0,h.useRef)({x:0,y:0}),[r]=(0,h.useState)(()=>m());(0,h.useEffect)(()=>{if(t||e)return;let r=e=>{let t=e.clientX/window.innerWidth*2-1,r=-(e.clientY/window.innerHeight)*2+1;n.current={x:t*d.particleWave.mouseInfluence,y:r*d.particleWave.mouseInfluence}};return window.addEventListener(`pointermove`,r,{passive:!0}),()=>window.removeEventListener(`pointermove`,r)},[t,e]);let i=t?d.particleWave.colsMobile:d.particleWave.colsDesktop,a=t?d.particleWave.rowsMobile:d.particleWave.rowsDesktop;return(0,g.jsx)(`div`,{"aria-hidden":`true`,className:`ckbs-particle-mask pointer-events-none absolute inset-0 overflow-hidden`,children:r?(0,g.jsx)(u,{dpr:[1,d.particleWave.maxDpr],camera:{position:[0,2.2,8.2],fov:46,near:.1,far:40},gl:{alpha:!0,antialias:!1,powerPreference:`high-performance`},style:{pointerEvents:`none`},children:(0,g.jsx)(_,{cols:i,rows:a,mouseRef:n,reducedMotion:e})}):(0,g.jsx)(v,{reducedMotion:e})})}export{y as default};