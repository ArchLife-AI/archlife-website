import{_ as e,a as t,o as n,r,x as i}from"./three-DARARFWH.js";function a(){let a=new n,o=[];for(let e of[-1,1]){let t=(t,n,r)=>o.push(e*(t+1e-4),n,r);for(let e=0;e<=240;e++){let n=e/240;for(let e=0;e<7;e++)t(n,0,e),t(n,1,e),t(1,n,e);t(0,n,0);for(let e of[.046,.954])t(e,.038+n*.924,7),t(.046+n*.908,e*.96+.02,7)}for(let e=0;e<48;e++)for(let n=0;n<175;n++)t(.09+.82*n/174,.5+(e/47-.5)*.62,8);for(let e=0;e<15;e++)for(let n=0;n<114;n++)t(.09+e*.82/14,.19+.62*n/113,9);for(let e=0;e<480;e++){let n=e/480*Math.PI*2;t(.5+Math.cos(n)*.289,.5+Math.sin(n)*.204,10),t(.5+Math.cos(n)*.304,.5+Math.sin(n)*.215,11)}for(let e of[.113,.887])for(let n=0;n<110;n++)t(.37+n*.26/110,e,12)}let s=new r;s.setAttribute(`position`,new t(o,3));let c={clock:{value:0},opening:{value:0},pixels:{value:1}},l=new i({transparent:!0,depthWrite:!1,blending:2,uniforms:c,vertexShader:`
    uniform float clock,opening,pixels;
    varying vec4 tint;
    void main(){
      float hand=sign(position.x);
      float u=abs(position.x),v=position.y,k=position.z;
      float leaf=k<7.?k:0.;
      float phase=clock*.54+hand*.65;
      float fold=1.14-opening*1.07+.072*sin(phase)+.021*leaf;
      float amount=.37;
      vec3 bone=vec3(1.,.92,.74);
      vec3 ink=hand<0.?vec3(1.,.54,.28):vec3(.32,.96,.87);
      if(k==0.){amount=.94;ink=bone;}
      else if(k<7.)amount=.36;
      else if(k==7.)amount=.45;
      else if(k==8.||k==9.){
        vec2 q=vec2(u-.5,(v-.5)*1.42);
        float r=length(q);
        if(hand<0.){
          v+=.127*sin(7.9*u+5.*v+phase)*sin(3.14159*u)*(.62+.38*cos(13.*v-phase));
          amount=k==9.?.045:.49+.33*cos(16.*v+phase);
        }else{
          float d=1.-smoothstep(.05,.32,r);
          v+=d*.061*cos(phase+6.*u+7.*v);
          u+=d*.085*sin(phase-5.*v);
          amount=k==9.?.71:.35;
        }
        ink=mix(ink,bone,.45*(1.-smoothstep(.0,.23,r)));
      }else{
        amount=k==11.?.31:.92;ink=mix(ink,bone,.7);
      }
      float width=.85*u;
      float bow=(.087+.016*sin(phase))*sin(u*3.14159);
      vec3 p=vec3(hand*(.008+width*cos(fold)),(v-.5)*1.19,
        width*sin(fold)+bow-.2-.027*leaf);
      p.y+=.024*u*sin(phase)+.013*leaf*(v-.5);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=max(1.1,(k==0.?2.4:1.75)*pixels*5./-eye.z);
      tint=vec4(ink,amount);
    }`,fragmentShader:`varying vec4 tint;
    void main(){gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));}`}),u=new e(s,l);return u.frustumCulled=!1,a.add(u),{group:a,update(e){c.clock.value=e.reduced?0:e.time,c.opening.value=e.value,c.pixels.value=Math.max(.78,e.pixels/235),a.rotation.set(.52,-.19+.07*Math.sin(c.clock.value*.32),-.095)},dispose(){a.clear(),s.dispose(),l.dispose()}}}export{a as createDiptych};