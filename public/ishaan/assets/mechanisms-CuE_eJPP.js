import{C as e,_ as t,a as n,c as r,f as i,i as a,l as o,m as s,n as c,o as l,p as u,r as d,s as f,u as p,x as m}from"./three-rBNnKhpp.js";var{PI:h,sin:g,cos:_,abs:v,sqrt:y,pow:b}=Math,x=h*2,S=[.42,.96,.87],C=[1,.59,.34],w=[.98,.92,.8],T=(e,t,n=1)=>{let r=e*2.399963,i=1-2*(e+.5)/t,a=y(1-i*i);return[_(r)*a*n,i*n,g(r)*a*n]},E=` .:~-=+/\\|o*#%@&`;function D(){let e=document.createElement(`canvas`);e.width=512,e.height=36;let t=e.getContext(`2d`);return t.font=`28px Jet,monospace`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`rgb(255 255 255)`,Array.from(E).forEach((e,n)=>t.fillText(e,n*32+16,18)),new a(e)}var O=[`clove`,`toothpracto`,`swachh`,`lab`,`mentor`,`mirror`,`ps11`,`radar`,`cortex`,`vest`,`glasses`,`horizon`,`paytm`,`boat`];function k(a,E){let k=new l,A=[],j=[],M=[],N=[],P=[],F=616,I=()=>(F=Math.imul(1664525,F)+0x3c6ef35f>>>0)/4294967296,L=(e,t=S,n=1.4,r=.65,i=[0,0,0],a=0,o=I())=>{A.push(...e),j.push(...i),M.push(...t),N.push(n,r,a,o)};function R(e,t,n=w,r=60,i=[0,0,0],a=1.45){for(let o=0;o<r;o++){let s=o/r;L([e[0]+s*(t[0]-e[0]),e[1]+s*(t[1]-e[1]),e[2]+s*(t[2]-e[2])],n,a,.74,i)}}let z=[];if(a===`clove`){let t=new f(1,1),n=new s({color:7857103}),a=new r(t,n,650),o=Array.from({length:650},(e,t)=>T(t,650,.79));o.forEach((e,t)=>{let n=.004+I()**3*.01;a.setMatrixAt(t,new i().makeScale(n,n,n).setPosition(...e)),L(e,t%8?S:C,10,.18)}),k.add(a),z.push(t,n,a);for(let t=0;t<100;t++){let n=new e(...o[t*6]),r=new e(...o[(t*6+211)%650]);for(let e=0;e<145;e++){let i=e/144,a=n.clone().lerp(r,i).normalize().multiplyScalar(.79+(.08+t%5*.2/5)*g(h*i));L([a.x,a.y,a.z],t%3?S:C,1.93,.74,[0,0,0],1,i)}}}else if(a===`toothpracto`)for(let e=0;e<56;e++)for(let t=0;t<240;t++){let n=t/239,r=e*x/56+n*3,i=.07+.32*(2*n-1)**2+.09*g(h*n);L([(n-.5)*1.8,i*_(r)+.18*g(n*x),i*g(r)],e%5?C:S,1.5,.57,[0,0,0],1,n)}else if(a===`swachh`)for(let e=0;e<27;e++){let t=e%3-1,n=Math.floor(e/3)%3-1,r=Math.floor(e/9)-1;for(let e=0;e<480;e++){let i=e%3,a=e%2?1:-1,o=I()>.5?1:-1,s=I()*2-1;L([t*.3+.115*(i===0?s:a),n*.3+.115*(i===1?s:o),r*.3+.115*(i===2?s:a*o)],r===0?C:S,1.35,.74,[t*.13,n*.13,r*.13])}}else if(a===`lab`)for(let e of[-1,1])for(let t=0;t<14;t++){let n=(t/13-.5)*h*1.13;for(let t=0;t<720;t++){let t=I()*x,r=I(),i=.092*(1-.33*r+.16*g(r*h));L([.67*g(n)+_(t)*i,e*(.34+.26*r+.014*_(4*t)+.06*g(n)**2),.76*_(n)-.31+g(t)*i*1.4],r<.05?C:w,1.45,.74,[0,-e*.31,0])}}else if(a===`mentor`){for(let e=0;e<13200;e++)L(T(e,13200,.565),e%13?S:w,1.55,.49);for(let e=0;e<2600;e++)L([I(),I(),I()],e%3?C:w,2.65,.85,[0,0,0],1,e/2600)}else if(a===`mirror`)for(let e=0;e<5;e++)for(let t=0;t<3300;t++){let n=t/3300*x,r=.235+e*.15+.026*(I()-.5),i=.4*g(2*n+e*.61);L([r*_(n),r*g(n)*.81,i*r+(I()-.5)*.028],e===4?C:e===1?w:S,1.95,.76,e===4?[.105*_(n)*g(5*n),.19*g(n)*_(4*n),.38*_(3*n)]:[0,0,0],1,t/3300)}else if(a===`ps11`){for(let e of[-1,1])for(let t=0;t<=25;t++)for(let n=0;n<180;n++){let r=n/179*1.4-.7,i=t/25*1.12-.56,a=e>0?S:w;L([r,.08*e,i],a,1.55,.52,[0,.32*e,0]),L([i*1.25,.08*e,r*.8],a,1.2,.34,[0,.32*e,0])}for(let e=0;e<12;e++){let e=I()-.5,t=I()-.5;for(let n=0;n<110;n++){let r=n/109*2-1;L([e,r*.08,t],C,2,.9,[.08*r,.32*r,0],1,n/109)}}let e=new c(1.55,1,1.24),t=new s({color:0x9ad9e2,transparent:!0,opacity:.065,depthWrite:!1,side:2,forceSinglePass:!0});k.add(new u(e,t));let r=new d;for(let e of[-1,1])for(let t of[-1,1])for(let n=0;n<3;n++)for(let r of[-1,1])P.push(.775*(n===0?r:e),.5*(n===1?r:t),.62*(n===2?r:e*t));r.setAttribute(`position`,new n(P,3));let i=new o({color:0x9fe6dc,transparent:!0,opacity:.46});k.add(new p(r,i)),z.push(e,t,r,i)}else if(a===`radar`){function e(t,n,r,i,a){if(a){let o=.32+I()*.38;r>i?(e(t,n,r*o,i,a-1),e(t+r*o,n,r*(1-o),i,a-1)):(e(t,n,r,i*o,a-1),e(t,n+i*o,r,i*(1-o),a-1));return}let o=I()*.5,s=o>.35?C:S,c=(t+r/2+.7)/1.4,l=[[t+.012,n+.012,o],[t+r-.012,n+.012,o],[t+r-.012,n+i-.012,o],[t+.012,n+i-.012,o]];l.forEach((e,t)=>{let n=l[(t+1)%4];for(let t=0;t<52;t++)L([e[0]+(n[0]-e[0])*t/52,e[1]+(n[1]-e[1])*t/52,o],s,1.7,.81,[0,0,o*.68],1,c)});for(let e=0;e<600;e++){let a=I(),l=I();L([t+.012+(r-.024)*a,n+.012+(i-.024)*(e%3?l:e%2),e%3?o:o*l],s,1.85,.58,[0,0,o*.68],1,c)}}e(-.7,-.62,1.4,1.24,5)}else if(a===`cortex`){let e=Array.from({length:2354},(e,t)=>T(t,2354,.71));e.forEach((t,n)=>{let r=T(n%13,13,.63),i=[r[0]-.74*t[0],r[1]-.74*t[1],r[2]-.74*t[2]];L(t,n%7==0?C:S,2.7,.84,i);for(let i=1;i<=4;i++){let a=e[(n+34)%2354],o=T((n+34)%13,13,.63),s=i/5,c=t.map((e,t)=>e+(a[t]-e)*s);L(c,S,1,.28,c.map((e,t)=>r[t]*(1-s)+o[t]*s-.74*e))}})}else if(a===`vest`){for(let e=0;e<154;e++){let t=e/153,n=.82-1.61*t,r=.48+.16*Math.exp(-((t-.17)**2)*39)-.086*g(h*t)+.038*t;for(let i=0;i<200;i++){let a=x*i/200,o=r*_(a),s=.31*g(a)*(1+.08*g(8*t));if(t<.25&&(v(o)<.24*y(1-(t/.25)**2)||v(o)>.41+t*.6)||t<.35&&v(_(a))>.87&&t>.115)continue;let c=e%30<2||i%25==0;L([o,n,s],c?C:S,c?2.65:1.36,c?.95:.48,[0,0,0],1,t)}}for(let e=0;e<800;e++)L([e/800*1.5-.75,0,.4],w,2.8,.96,[0,0,0],2,e/800)}else if(a===`glasses`){let e=e=>Math.sign(e)*b(v(e),.67);for(let t of[-1,1]){for(let n=0;n<5200;n++){let r=I()*x,i=1+.08*(I()-.5),a=t*(.405+.349*e(_(r))*i),o=.238*e(g(r))*i+.04;if(L([a,o,.29+.05*_(r)+(I()-.5)*.045],n%9?w:C,1.6,.86,[0,.09,.22]),n%2==0){let e=y(I());L([t*.405+(a-t*.405)*e,o*e,.32+.04*_(r)],S,n%25?1.5:3.2,.38,[0,-.19,.45])}}for(let e=0;e<3200;e++){let e=I(),n=t*(.76+.04*g(x*e)),r=.32-e*1.42,i=.21-.19*b(e,5)+(I()-.5)*(.054+(e<.43?.06:0));L([n+(I()-.5)*.033,i,r],e<.42?C:w,1.66,.76,[.08*t,.19,-.16]),e<.34&&L([n+(I()-.5)*.06,i,r],S,1.38,.74,[.1*t,-.45,-.35])}for(let e=0;e<3;e++)R([.24*t,.1-e*.04,.35],[(.41+.06*e)*t,.1-e*.04,.35],S,33,[0,-.19,.45],2.45);for(let e=0;e<16;e++){let n=e*x/16;L([t*(.54+.048*_(n)),.09+.048*g(n),.35],C,4,.94,[0,-.19,.45])}}R([-.09,.102,.27],[.09,.102,.27],w,80,[0,.09,.22],3.6)}else if(a===`horizon`){for(let e=0;e<22;e++)for(let t=0;t<220;t++){let n=t/220*x,r=e/22*x;L([.3*g(n)*_(r),.3*_(n),.3*g(n)*g(r)],w,1.6,.9)}for(let e=0;e<6500;e++)L(T(e,6500,.57),S,1.8,.75);for(let e=0;e<360;e++)L(T(e,360,.85),C,10,.96,[0,0,0],3)}else if(a===`paytm`){for(let e=0;e<82;e++)for(let t=0;t<183;t++){let n=t/182,r=e/81-.5;L([(n-.5)*1.54,.53-.92*n,r],e%4?S:w,e%4?1.85:2.6,.87,[0,0,0],1,n)}for(let e=0;e<250;e++)L([e/250*1.54-.77,-.346,.52],C,2,.92);for(let e=0;e<350;e++)L([-.77,.53,e/350-.5],C,3,.98,[1.54,-.92,0],2)}else for(let e=0;e<7;e++)for(let t=0;t<1600;t++){let n=x*t/1600,r=.28+.029*I()+.095*_(n*2);L([(e-3)*.228,r*g(n)+.09*g(e),r*_(n)],e===6?C:S,1.85,.7,[0,0,0],1,e/7)}let B=new d,V=E?new Float32Array(A.length):A;if(E)for(let e=0;e<A.length;e++)V[e]=E[e%E.length];for(let[e,t]of Object.entries({position:A,offset:j,color:M,traits:N,fromPos:V}))B.setAttribute(e,new n(t,e===`traits`?4:3));let H=D(),U={clock:{value:0},drive:{value:0},size:{value:1},phase:{value:1},atlas:{value:H}},W=new m({transparent:!0,depthWrite:!1,blending:2,uniforms:U,defines:{KIND:O.indexOf(a)},vertexShader:`
      attribute vec3 offset,color,fromPos;
      attribute vec4 traits;
      uniform float clock,drive,size,phase;
      varying vec4 tint;
      varying float glyph;
      void main(){
        float k=traits.z;float t=traits.w;float op=traits.y;
        vec3 p=position+offset*drive;
        vec3 c=color;float radius=traits.x;
        glyph=-1.;
        #if KIND==0 || KIND==1 || KIND==5 || KIND==6
          float pulse=fract(t-clock*.26);
          float amp=exp(-pulse*pulse*440.);
          if(k>.5){radius+=amp*2.8;op+=amp*.52;}
          #if KIND==0
            if(k>.5){
              float jump=mod(float(gl_VertexID),27.);
              p+=vec3(.18*sin(t*26.),cos(t*23.)*.09,.25*t)*(1.-drive);
              if(jump<13.)op*=drive;
              op*=.75+.25*drive;
              c=mix(vec3(1.,.45,.21),c,drive);
            }
          #elif KIND==1
            radius+=3.*exp(-100.*pow(abs(t-drive),2.));op*=.24+.76*step(t,drive);
          #endif
        #elif KIND==4
          if(k>.5){
            float q=fract(t+clock*.16);
            float az=position.x*6.283;
            float r=1.18-q*1.13;
            if(position.y<drive){
              r=.566+abs(.5-q)*1.12;
              az+=max(0.,q-.5)*.82;
            }else c=vec3(.3,1.,.85);
            float phi=acos(position.z*2.-1.);
            p=r*vec3(cos(az)*sin(phi),cos(phi),sin(az)*sin(phi));
            op*=smoothstep(0.,.12,q)*(1.-smoothstep(.84,1.,q));
          }
        #elif KIND==7
          float focus=exp(-135.*pow(abs(drive-t),2.));
          p.z+=focus*.22;
          c=mix(c,vec3(1.,.82,.49),focus);
          radius+=focus;
        #elif KIND==9
          if(k<1.5){
            float jitter=sin(float(gl_VertexID)*433.23+clock*14.);
            p+=vec3(jitter,sin(jitter*4.),cos(jitter*3.))*drive*drive*.16;
            if(drive>.50001)c=mix(c,vec3(.94,.54,.24),.8);
          }else{
            float d=fract(t-clock*.4)-.5;
            p.y+=.19*exp(-d*d*820.)-.09*exp(-pow(abs(d-.052),2.)*1100.);
            if(drive>.50001)op=0.;
          }
        #elif KIND==11
          p*=.84+drive*.34;
          if(k>2.)glyph=2.+mod(float(gl_VertexID),14.);
        #elif KIND==12
          if(k==1.){
            p.y+=sin(position.z*3.14159)*.18*(drive-.25)*2.+.09*cos(5.*t+drive*3.);
            if(t>drive)op*=.48;
            if(t>.95238)c=vec3(1.,.52,.21);
            if(mod(float(gl_VertexID),17.)<1.)radius+=.9;
          }else if(k==2.){
            p.y+=sin(position.z*3.14159)*.18*(drive-.25)*2.+.09*cos(8.*drive);
            c=vec3(1.,.85,.57);
            radius=4.;
          }
        #elif KIND==13
          if(t>drive)op*=.12;
          p.y+=.12*sin(clock*2.+t*15.);
        #endif
        p=mix(fromPos,p,phase);
        vec4 v=modelViewMatrix*vec4(p,1.);
        float depth=clamp((v.z+5.)*.43+.75,.27,1.);
        #if KIND==2 || KIND==3 || KIND==4 || KIND==8 || KIND==9
          radius*=1.33;
        #endif
        tint=vec4(c,op*depth);
        gl_Position=projectionMatrix*v;
        gl_PointSize=max(1.,radius*size*5./-v.z);
      }`,fragmentShader:`
      varying vec4 tint;varying float glyph;uniform sampler2D atlas;
      void main(){
        float d=length(gl_PointCoord-.5);
        float alpha=1.-smoothstep(.1,.5,d);
        if(glyph>0.)alpha=texture2D(atlas,vec2((glyph+gl_PointCoord.x)/16.,1.-gl_PointCoord.y)).r;
        gl_FragColor=vec4(tint.rgb,tint.a*alpha);
      }`});k.add(new t(B,W));let G=+!E;return{group:k,positions:new Float32Array(A),update(e){G=e.reduced?1:Math.min(1,G+e.dt*1.65),U.phase.value=G*G*(3-2*G),U.clock.value=e.time,U.drive.value=e.value,U.size.value=Math.max(.82,e.pixels/251);let[t,n,r]={ps11:[.54,-.44,.08],lab:[.25,-.5,.04],radar:[.41,-.29,.02],glasses:[.32,-.46,-.08],paytm:[.53,-.27,.05],boat:[.38,-.54,.1],vest:[.06,-.33,0],swachh:[.42,.62,.08]}[a]||[.13,-.24,.12];k.rotation.set(t,n+(a===`horizon`?e.value*2.2:0)+.12*g(e.time*.37),r)},dispose(){B.dispose(),W.dispose(),H.dispose(),z.forEach(e=>e.dispose())}}}export{k as createMechanism};