(()=>{var _r=.0020833333333333333,Bl=.19,jf=.016,qf=.022,Yf=.78,Zf=.2,Jf=.95,Kf=.06,fi=[{x:0,y:0,corner:!0},{x:2.54/2,y:0,corner:!1},{x:2.54,y:0,corner:!0},{x:2.54,y:1.27,corner:!0},{x:2.54/2,y:1.27,corner:!1},{x:0,y:1.27,corner:!0}],$f=.0625,Qf=.066,mi=.08,ba=.0635,fs=[];function yr(r,e,t,n,i,s){fs.push({ax:r,ay:e,bx:t,by:n,nx:i,ny:s})}yr(mi,0,2.54/2-ba,0,0,1);yr(2.54/2+ba,0,2.54-mi,0,0,1);yr(mi,1.27,2.54/2-ba,1.27,0,-1);yr(2.54/2+ba,1.27,2.54-mi,1.27,0,-1);yr(0,mi,0,1.27-mi,1,0);yr(2.54,mi,2.54,1.27-mi,-1,0);function fu(r){return{id:r,x:0,y:0,vx:0,vy:0,wx:0,wy:0,wz:0,onTable:!0}}function Mn(r){r.vx=0,r.vy=0,r.wx=0,r.wy=0,r.wz=0}function mu(){return{firstHit:null,pocketed:[],anyRail:!1,railAfterHit:!1,sounds:[]}}function gu(r,e,t,n,i=0,s=0){let a=Math.hypot(e,t)||1,o=e/a,c=t/a,l=i,h=s,u=Math.hypot(l,h);u>1&&(l/=u,h/=u),Mn(r),r.vx=o*n,r.vy=c*n;let d=l*.5*.028575,p=h*.5*.028575,m=5*n/(2*.028575*.028575);r.wx=m*p*-c,r.wy=m*p*o,r.wz=-m*d}function em(r,e){let t=r.vx-.028575*r.wy,n=r.vy+.028575*r.wx,i=Math.hypot(t,n),s=Math.hypot(r.vx,r.vy),a=3.5*Bl*9.81*e;if(i>a){let o=-t/i,c=-n/i,l=Bl*9.81*e;r.vx+=o*l,r.vy+=c*l;let h=5*Bl*9.81*e/(2*.028575);r.wx+=c*h,r.wy+=-o*h}else{if(s>0){let o=jf*9.81*e,l=Math.max(0,s-o)/s;r.vx*=l,r.vy*=l}r.wx=-r.vy/.028575,r.wy=r.vx/.028575,Math.hypot(r.vx,r.vy)<.008&&(r.vx=0,r.vy=0,r.wx=0,r.wy=0)}if(r.wz!==0){let o=5*qf*9.81*e/.05715;Math.abs(r.wz)<=o?r.wz=0:r.wz-=Math.sign(r.wz)*o}}function tm(r,e,t){let n=e.x-r.x,i=e.y-r.y,s=n*n+i*i,a=4*.028575*.028575;if(s>=a)return;let o=Math.sqrt(s),c,l;o<1e-9?(c=1,l=0,o=0):(c=n/o,l=i/o);let h=2*.028575-o;r.x-=c*h*.5,r.y-=l*h*.5,e.x+=c*h*.5,e.y+=l*h*.5;let u=r.vx-e.vx,d=r.vy-e.vy,p=u*c+d*l;if(p<=0)return;let m=(1+Jf)*.5*p;r.vx-=m*c,r.vy-=m*l,e.vx+=m*c,e.vy+=m*l;let v=-l,f=c,x=-(u*v+d*f+.028575*(r.wz+e.wz))/7,_=Kf*m;x>_?x=_:x<-_&&(x=-_),r.vx+=x*v,r.vy+=x*f,e.vx-=x*v,e.vy-=x*f;let M=5*x/(2*.028575);r.wz+=M,e.wz+=M,t&&(t.firstHit===null&&(r.id===0?t.firstHit=e.id:e.id===0&&(t.firstHit=r.id)),t.sounds.push({type:"ball",power:p+.05}))}function nm(r,e,t){let n=e.bx-e.ax,i=e.by-e.ay,s=n*n+i*i,a=((r.x-e.ax)*n+(r.y-e.ay)*i)/s;a<0?a=0:a>1&&(a=1);let o=e.ax+n*a,c=e.ay+i*a,l=r.x-o,h=r.y-c,u=Math.hypot(l,h);if(u>=.028575)return;let d,p;u<1e-9?(d=e.nx,p=e.ny):(d=l/u,p=h/u),r.x=o+d*.028575,r.y=c+p*.028575;let m=r.vx*d+r.vy*p;if(m>=0)return;let v=-p,f=d,x=r.vx*v+r.vy*f-.028575*r.wz,_=(1+Yf)*-m,M=-(2/7)*x,E=Zf*_;M>E?M=E:M<-E&&(M=-E),r.vx+=_*d+M*v,r.vy+=_*p+M*f,r.wz+=-(5*M)/(2*.028575),t&&(t.anyRail=!0,t.firstHit!==null&&(t.railAfterHit=!0),t.sounds.push({type:"rail",power:-m+.04}))}function vu(r,e,t){let n=r.length;for(let i=0;i<n;i++){let s=r[i];s.onTable&&(s.vx!==0||s.vy!==0||s.wx!==0||s.wy!==0||s.wz!==0)&&(em(s,e),s.x+=s.vx*e,s.y+=s.vy*e)}for(let i=0;i<n;i++){let s=r[i];if(s.onTable)for(let a=i+1;a<n;a++){let o=r[a];o.onTable&&tm(s,o,t)}}for(let i=0;i<n;i++){let s=r[i];if(s.onTable){for(let a=0;a<fi.length;a++){let o=fi[a],c=s.x-o.x,l=s.y-o.y,h=o.corner?$f:Qf;if(c*c+l*l<h*h){s.onTable=!1,Mn(s),t.pocketed.push(s.id),t.sounds.push({type:"pocket",power:.5,pocket:a});break}}if(s.onTable)for(let a=0;a<fs.length;a++)nm(s,fs[a],t)}}}function xu(r){for(let e of r)if(e.onTable&&(e.vx!==0||e.vy!==0))return!0;return!1}function Hl(r,e,t,n){let i=r[e],s=1/0,a=null;for(let u of r){if(!u.onTable||u.id===e)continue;let d=u.x-i.x,p=u.y-i.y,m=d*t+p*n;if(m<=0)continue;let v=d*d+p*p-m*m,f=4*.028575*.028575;if(v>f)continue;let g=m-Math.sqrt(f-v);g<0||g<s&&(s=g,a=u)}let o=1/0,c=0,l=0;if(t>1e-9){let u=(2.511425-i.x)/t;u<o&&(o=u,c=-1,l=0)}if(t<-1e-9){let u=(.028575-i.x)/t;u<o&&(o=u,c=1,l=0)}if(n>1e-9){let u=(1.241425-i.y)/n;u<o&&(o=u,c=0,l=-1)}if(n<-1e-9){let u=(.028575-i.y)/n;u<o&&(o=u,c=0,l=1)}if(a&&s<o){let u=i.x+t*s,d=i.y+n*s,p=a.x-u,m=a.y-d,v=Math.hypot(p,m)||1;p/=v,m/=v;let f=t*p+n*m,g=t-p*f,x=n-m*f,_=Math.hypot(g,x);return{type:"ball",t:s,gx:u,gy:d,nx:p,ny:m,hitId:a.id,objectDir:{x:p,y:m},cueDir:_>.02?{x:g/_,y:x/_}:null}}let h=t*c+n*l;return{type:"rail",t:o,gx:i.x+t*o,gy:i.y+n*o,nx:c,ny:l,objectDir:null,cueDir:{x:t-2*h*c,y:n-2*h*l}}}var br=[{id:"casa",name:"Taco da Casa",desc:"Equilibrado, direto do balcão.",maxSpeed:6.3,spin:.85},{id:"jatoba",name:"Taco de Jatobá",desc:"Firme e potente, madeira nobre.",maxSpeed:7.1,spin:1},{id:"efeito",name:"Taco de Efeito",desc:"Muito efeito, um pouco menos de força.",maxSpeed:5.9,spin:1.25}];function kl(r){return br.find(e=>e.id===r)||br[0]}var yu={facil:"Zé Novato",medio:"Beto Botequeiro",dificil:"Mestre Sinuca"};function Sa(r,e){let t=Math.max(.02,Math.min(1,r));return e.maxSpeed*(.08+.92*Math.pow(t,1.15))}function Mr(r){return r===0||r===8?null:r<8?"solid":"stripe"}function zl(r){return r==="solid"?"Lisas":r==="stripe"?"Listradas":"—"}var rm=[1,9,2,10,8,3,4,14,5,12,13,7,15,11,6];function Mu(){return{x:2.54*.75,y:1.27/2}}function Gl(){let r=[];for(let s=0;s<=15;s++)r.push(fu(s));let e=Mu(),t=4e-4,n=(2*.028575+t)*Math.sqrt(3)/2,i=0;for(let s=0;s<5;s++){let a=e.x+s*n;for(let o=0;o<=s;o++){let c=e.y+(o-s/2)*(2*.028575+t),l=r[rm[i++]];l.x=a,l.y=c}}return r[0].x=.42,r[0].y=1.27/2,r}function Sr(r){let e={mode:r.mode,players:[{name:r.names?.[0]||"Jogador 1",group:null,cpu:!!r.cpu?.[0],level:r.level||null},{name:r.names?.[1]||"Jogador 2",group:null,cpu:!!r.cpu?.[1],level:r.level||null}],balls:Gl(),turn:0,openTable:!0,breakDone:!1,ballInHand:!0,behindHead:!0,scores:[0,0],shots:0,pocketedCount:0,gameOver:null,_pre:null};return e.mode==="practice"&&(e.players[1].name=""),e}function sm(r,e,t,n){let i=(a,o)=>a>.028575+.006&&a<2.54-.028575-.006&&o>.028575+.006&&o<1.27-.028575-.006&&r.balls.every(c=>c.id===n||!c.onTable||Math.hypot(c.x-a,c.y-o)>=2*.028575+.0015),s=2*.028575+.002;for(let a=0;a<80;a++){let o=e+a*s;if(o>2.54-.028575)break;if(i(o,t))return{x:o,y:t}}for(let a=1;a<80;a++){let o=e-a*s;if(o<.028575)break;if(i(o,t))return{x:o,y:t}}for(let a=t+s;a<1.27-.028575;a+=s)for(let o=.028575+.01;o<2.54-.028575;o+=s)if(i(o,a))return{x:o,y:a};for(let a=t-s;a>.028575;a-=s)for(let o=.028575+.01;o<2.54-.028575;o+=s)if(i(o,a))return{x:o,y:a};return{x:e,y:t}}function am(r,e){let t=r.balls[8],n=Mu(),i=sm(r,n.x,n.y,8);t.x=i.x,t.y=i.y,t.onTable=!0,Mn(t),e&&e.events.push("Bola 8 volta para a mesa")}function Nn(r,e,t){let n=.028575+.004;if(e<n||e>2.54-n||t<n||t>1.27-n||!r.breakDone&&r.behindHead&&e>2.54/4-.028575)return!1;for(let i of r.balls)if(!(i.id===0||!i.onTable)&&Math.hypot(i.x-e,i.y-t)<2*.028575+.002)return!1;return!0}function Ta(r){let e=[];if(!r.breakDone&&r.behindHead)for(let t=2.54/4-.028575-.01;t>=.028575+.05;t-=.06)for(let n of[1.27/2,1.27/2-.2,1.27/2+.2,1.27/2-.4,1.27/2+.4])e.push([t,n]);else{e.push([.42,1.27/2],[2.54/2,1.27/2],[2.54*.25,1.27/2],[2.54*.6,1.27/2]);for(let t=.2;t<2.54-.2;t+=.12)for(let n=.15;n<1.27-.1;n+=.12)e.push([t,n])}for(let[t,n]of e)if(Nn(r,t,n))return{x:t,y:n};return{x:.3,y:1.27/2}}function bu(r){let t=(r.players[r.turn]||r.players[0]).group,n=0;if(t)for(let i of r.balls)i.id!==0&&i.id!==8&&i.onTable&&Mr(i.id)===t&&n++;r._pre={group:t,cleared:t!==null&&n===0,open:r.openTable,wasBreak:!r.breakDone,turn:r.turn},r.shots++,r.ballInHand=!1,r.behindHead=!1}function _u(r,e,t,n){let i=1-e;r.players[e].group=t,r.players[i].group=t==="solid"?"stripe":"solid",r.openTable=!1,n.events.push(`${r.players[e].name}: ${zl(t)}`)}function Vl(r,e){let t={foul:!1,reasons:[],events:[],winner:null,continueTurn:!1,respottedEight:!1},n=r.turn,i=1-n,s=r._pre||{group:null,cleared:!1,open:r.openTable,wasBreak:!r.breakDone,turn:n};r._pre=null;let a=e.pocketed.filter(h=>h!==0),o=e.pocketed.includes(0),c=a.includes(8),l=()=>t;if(r.mode==="practice")return r.pocketedCount+=a.length,o&&(r.ballInHand=!0,r.behindHead=!1,t.events.push("Branca na caçapa")),r.balls.every(h=>h.id===0||!h.onTable)&&(r.gameOver={winner:0,reason:"Mesa limpa!"},t.winner=0),r.turn=0,l();if(r.mode==="points")return e.firstHit===null&&(t.foul=!0,t.reasons.push("Não acertou nenhuma bola")),o&&(t.foul=!0,t.reasons.push("Branca na caçapa")),!t.foul&&a.length>0&&(r.scores[n]+=a.length,t.events.push(`+${a.length} ponto${a.length>1?"s":""} para ${r.players[n].name}`)),r.balls.some(u=>u.id!==0&&u.onTable)?(r.turn=i,t.foul&&(r.ballInHand=!0,r.behindHead=!1)):(r.scores[0]===r.scores[1]?r.gameOver={winner:null,reason:"Empate!"}:r.gameOver={winner:r.scores[0]>r.scores[1]?0:1,reason:"Fim das bolas"},t.winner=r.gameOver.winner),l();if(s.wasBreak){r.breakDone=!0,r.openTable=!0,e.firstHit===null&&(t.foul=!0,t.reasons.push("Não acertou a mesa")),c&&(am(r,t),t.respottedEight=!0),o&&(t.foul=!0,t.reasons.push("Branca na caçapa"));let h=a.filter(u=>u!==8);return t.foul?(r.turn=i,r.ballInHand=!0,r.behindHead=!1):h.length>0?(t.continueTurn=!0,r.turn=n):r.turn=i,l()}if(e.firstHit===null?(t.foul=!0,t.reasons.push("Não acertou nenhuma bola")):s.group===null?e.firstHit===8&&(t.foul=!0,t.reasons.push("Mesa aberta: não pode começar pela 8")):s.cleared?e.firstHit!==8&&(t.foul=!0,t.reasons.push("Só falta a 8: tem que acertar a preta")):Mr(e.firstHit)!==s.group&&(t.foul=!0,t.reasons.push("Acertou bola do adversário primeiro")),e.firstHit!==null&&a.length===0&&!e.railAfterHit&&(t.foul=!0,t.reasons.push("Nenhuma bola encostou na tabela")),o&&(t.foul=!0,t.reasons.push("Branca na caçapa")),c)return!t.foul&&s.group!==null&&s.cleared?r.gameOver={winner:n,reason:"Bola 8 encaçapada!"}:r.gameOver={winner:i,reason:t.foul?"Bola 8 em falta!":"Bola 8 antes da hora!"},t.winner=r.gameOver.winner,r.turn=t.winner,l();if(t.foul)return r.turn=i,r.ballInHand=!0,r.behindHead=!1,l();if(s.group===null){let h=a.filter(d=>Mr(d)==="solid").length,u=a.filter(d=>Mr(d)==="stripe").length;h>0&&u===0?(_u(r,n,"solid",t),t.continueTurn=!0,r.turn=n):u>0&&h===0?(_u(r,n,"stripe",t),t.continueTurn=!0,r.turn=n):h>0&&u>0?(t.continueTurn=!0,r.turn=n,t.events.push("Mesa segue aberta — continue jogando")):r.turn=i}else{let h=a.filter(u=>Mr(u)===s.group).length;t.continueTurn=h>0,r.turn=h>0?n:i}return l()}function ms(r){if(r.mode==="practice"||r.mode==="points")return r.balls.filter(n=>n.id!==0&&n.onTable).map(n=>n.id);let e=r.players[r.turn].group;if(e===null)return r.balls.filter(n=>n.onTable&&n.id!==0&&n.id!==8).map(n=>n.id);let t=r.balls.filter(n=>n.onTable&&Mr(n.id)===e).map(n=>n.id);return t.length>0?t:r.balls[8].onTable?[8]:[]}function Su(r){return{mode:r.mode,turn:r.turn,openTable:r.openTable,breakDone:r.breakDone,ballInHand:r.ballInHand,behindHead:r.behindHead,scores:[r.scores[0],r.scores[1]],shots:r.shots,pocketedCount:r.pocketedCount,gameOver:r.gameOver,groups:[r.players[0].group,r.players[1].group],balls:r.balls.map(e=>[e.x,e.y,e.onTable?1:0])}}function Tu(r,e){r.turn=e.turn,r.openTable=e.openTable,r.breakDone=e.breakDone,r.ballInHand=e.ballInHand,r.behindHead=e.behindHead,r.scores=[e.scores[0],e.scores[1]],r.shots=e.shots,r.pocketedCount=e.pocketedCount,r.gameOver=e.gameOver||null,r.players[0].group=e.groups[0],r.players[1].group=e.groups[1];for(let t=0;t<r.balls.length;t++){let n=r.balls[t],i=e.balls[t];n.x=i[0],n.y=i[1],n.onTable=!!i[2],Mn(n)}r._pre=null}var Eu={facil:{aimErr:.024,powErr:.16,worse:.55,think:1200},medio:{aimErr:.011,powErr:.08,worse:.2,think:1e3},dificil:{aimErr:.0035,powErr:.03,worse:0,think:800}};function wa(r){return Eu[r]||Eu.medio}function Ea(){let r=0,e=0;for(;r===0;)r=Math.random();for(;e===0;)e=Math.random();return Math.sqrt(-2*Math.log(r))*Math.cos(2*Math.PI*e)}function Wl(r,e,t,n,i,s){let a=i-t,o=s-n,c=a*a+o*o||1e-12,l=((r-t)*a+(e-n)*o)/c;return l=Math.max(0,Math.min(1,l)),Math.hypot(r-(t+a*l),e-(n+o*l))}function Au(r,e,t,n={}){let i=r.balls,s=new Set(ms(r)),a=[];for(let o of i)if(!(!s.has(o.id)||!o.onTable))for(let c of fi){let l=c.x-o.x,h=c.y-o.y,u=Math.hypot(l,h);if(u<.05)continue;l/=u,h/=u;let d=o.x-l*2*.028575,p=o.y-h*2*.028575;if(d<.028575+.004||d>2.54-.028575-.004||p<.028575+.004||p>1.27-.028575-.004)continue;let m=d-e,v=p-t,f=Math.hypot(m,v);if(f<2*.028575)continue;m/=f,v/=f;let g=m*l+v*h;if(g<.3)continue;let x=!1;for(let P of i)if(!(!P.onTable||P.id===0||P.id===o.id)){if(Wl(P.x,P.y,e,t,d,p)<2*.028575*.98){x=!0;break}if(Math.hypot(P.x-d,P.y-p)<2*.028575*.98){x=!0;break}}if(x)continue;for(let P of i)if(!(!P.onTable||P.id===o.id||P.id===0)&&Wl(P.x,P.y,o.x,o.y,c.x,c.y)<2*.028575*.96){x=!0;break}if(x)continue;let _=Math.pow(g,1.6)*1.25/(.55+.5*f+.55*u),E=(.5+.62*Math.sqrt(u))/Math.max(.32,g),T=Math.sqrt(E*E+.36*f)*1.08;a.push({id:o.id,gx:d,gy:p,ax:m,ay:v,ux:l,uy:h,cut:g,d1:f,d2:u,v0:T,score:_})}return a.sort((o,c)=>c.score-o.score),a}function Ru(r,e,t,n=Math.random){let i=wa(t),s=r.balls[0],a=s.x,o=s.y;if(r.mode!=="practice"&&!r.breakDone){let d=r.balls[1],p=d.x-a,m=d.y-o,v=Math.hypot(p,m)||1;p/=v,m/=v;let f=(n()-.5)*.02,g=Math.cos(f),x=Math.sin(f);return{dirX:p*g-m*x,dirY:p*x+m*g,power:.88+n()*.1,spinX:0,spinY:0}}let c=Au(r,a,o);if(c.length>0){let d=c[0];if(n()<i.worse&&c.length>1){let M=c.slice(0,Math.min(4,c.length));d=M[1+Math.floor(n()*(M.length-1))]}let p=Ea()*i.aimErr*(.7+.45*d.d1),m=Math.cos(p),v=Math.sin(p),f=d.ax*m-d.ay*v,g=d.ax*v+d.ay*m,x=d.v0*(1+Ea()*i.powErr),_=wu(x,e);return _=Math.max(.12,Math.min(.95,_)),{dirX:f,dirY:g,power:_,spinX:0,spinY:0,pot:d.id}}let l=ms(r),h=null,u=-1/0;for(let d of l){let p=r.balls[d],m=p.x-a,v=p.y-o,f=Math.hypot(m,v)||1,g=!1;for(let _ of r.balls)if(!(!_.onTable||_.id===0||_.id===d)&&Wl(_.x,_.y,a,o,p.x,p.y)<2*.028575*.98){g=!0;break}let x=(g?-10:0)-f;x>u&&(u=x,h={b:p,d:f})}if(h){let d=h.b.x-a,p=h.b.y-o,m=Math.hypot(d,p)||1;d/=m,p/=m;let v=Ea()*i.aimErr*.8,f=Math.cos(v),g=Math.sin(v),x=Math.sqrt(.9+.42*h.d),_=Math.max(.18,Math.min(.8,wu(x,e)*(1+Ea()*i.powErr*.6)));return{dirX:d*f-p*g,dirY:d*g+p*f,power:_,spinX:0,spinY:0}}return{dirX:1,dirY:0,power:.3,spinX:0,spinY:0}}function wu(r,e){let t=s=>Sa(s,e),n=.02,i=1;for(let s=0;s<24;s++){let a=(n+i)/2;t(a)<r?n=a:i=a}return(n+i)/2}function Cu(r,e,t){let n=wa(t);if(r.mode!=="practice"&&!r.breakDone)return{x:.5,y:1.27/2+(Math.random()-.5)*.25};let i={x:.42,y:1.27/2,score:-1/0},s=[];for(let o=.22;o<=2.54-.22;o+=.24)s.push(o);let a=[];for(let o=.16;o<=1.27-.16;o+=.19)a.push(o);for(let o of s)for(let c of a){if(!Nn(r,o,c))continue;let l=Au(r,o,c),h=l.length?l[0].score:0;h>i.score&&(i={x:o,y:c,score:h})}if(i.score<=0){for(let o of s)for(let c of a)if(Nn(r,o,c))return{x:o,y:c}}if(i.score>0&&Math.random()<n.worse*.5){let o={x:i.x+(Math.random()-.5)*.35,y:i.y+(Math.random()-.5)*.3};if(Nn(r,o.x,o.y))return o}return{x:i.x,y:i.y}}var gi=(r,e,t)=>`<div class="seg">${e.map(([n,i])=>`<button class="${n===t?"on":""}" data-act="${r}:${n}">${i}</button>`).join("")}</div>`,cm=[["normal","Normal"],["reduzida","Reduzida"],["dificil","Difícil"]],hm=[["mesa","Mesa"],["topo","Topo"],["jogador","Jogador"],["passeio","Andar"]],Iu=[["eightball","8-ball"],["points","Pontos"],["practice","Prática"]],um=[["facil","Novato"],["medio","Botequeiro"],["dificil","Mestre"]],Pu={casa:{f:89,s:68},jatoba:{f:100,s:80},efeito:{f:83,s:100}},bn=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function dm(){return`
  <div class="logo">
    <div class="logo-top">SINUCA DO ZÉ</div>
    <div class="logo-sub">bar · bola · malandragem</div>
  </div>
  <div class="btns">
    <button class="btn big" data-act="practice">Praticar sozinho</button>
    <button class="btn big" data-act="local">2 jogadores</button>
    <button class="btn big" data-act="cpu">Vs CPU</button>
    <button class="btn big accent" data-act="lan">Multiplayer LAN</button>
    <div class="row">
      <button class="btn" data-act="settings">Ajustes</button>
      <button class="btn" data-act="help">Como jogar</button>
    </div>
  </div>`}function pm(){return`
  <h2>Pausa</h2>
  <div class="btns">
    <button class="btn big accent" data-act="resume">Continuar</button>
    <button class="btn big" data-act="cues">Escolher taco</button>
    <button class="btn big" data-act="settings">Ajustes</button>
    <button class="btn big" data-act="help">Como jogar</button>
    <button class="btn danger" data-act="quit">Sair da partida</button>
  </div>`}function fm(r){let e=r.cfg;return`
  <h2>Ajustes</h2>
  <h3>Assistência de mira</h3>
  ${gi("cfg:assist",cm,e.assist)}
  <h3>Câmera padrão</h3>
  ${gi("cfg:cam",hm,e.cam)}
  <h3>Som</h3>
  ${gi("cfg:sound",[["on","Ligado"],["off","Desligado"]],e.sound?"on":"off")}
  <h3>Vibração</h3>
  ${gi("cfg:vibrate",[["on","Ligada"],["off","Desligada"]],e.vibrate?"on":"off")}
  <h3>Seu nome (LAN)</h3>
  <div class="field"><input id="set-name" maxlength="12" value="${bn(e.name||"Você")}" placeholder="Seu nome"></div>
  <h3>Cidade (semente)</h3>
  <div class="field"><input id="set-seed" type="number" inputmode="numeric" min="1" max="999999" value="${e.seed|0||7}"></div>
  <button class="btn" data-act="regen">Gerar outra cidade</button>
  <button class="btn big accent" data-act="back">Voltar</button>`}function mm(){return`
  <h2>Como jogar</h2>
  <div class="help">
    <p><b>Mirar:</b> toque na mesa — a branca aponta para o ponto tocado. Arraste para ajustar.</p>
    <p><b>Puxar o taco:</b> toque na bola branca ou no taco e arraste para trás; solte para bater. Quanto mais puxa, mais forte.</p>
    <p><b>Força:</b> arraste a barra vertical à direita (de baixo para cima) ou use o puxador do taco.</p>
    <p><b>Efeito:</b> arraste o ponto dentro da bola no canto inferior esquerdo. "centro" zera.</p>
    <p><b>Ajuste fino:</b> setas ◀ ▶ giram a mira em passos curtos.</p>
    <p><b>Tacar:</b> botão TACAR.</p>
    <p><b>Bola na mão:</b> toque ou arraste a branca para um lugar livre; depois PRONTO.</p>
    <p><b>Câmera:</b> botão no topo alterna Mesa / Topo / Jogador / Andar (1ª pessoa). No modo Andar, arraste a metade esquerda para andar e a direita para olhar; o botão MESA volta a jogar.</p>
    <p><b>Mira:</b> Normal (trajetória + bola fantasma + setas de saída), Reduzida (só até o impacto), Difícil (sem ajuda).</p>
    <p><b>Modos:</b> Prática livre; Pontos (1 ponto por bola, falta passa a vez); 8-ball (regras WPA simplificadas, bola na mão após falta, 8 só no fim).</p>
    <p><b>Tacos:</b> Casa (equilibrado), Jatobá (força), Efeito (mais efeito).</p>
    <p><b>LAN:</b> os dois celulares na mesma rede Wi-Fi. Um cria a sala; o outro digita o IP mostrado (porta 40777). Se a rede isolar aparelhos, use um roteador ou hotspot.</p>
  </div>
  <button class="btn big accent" data-act="back">Voltar</button>`}function gm(r){return`<h2>Escolher taco</h2>${(r.cues||[]).map(t=>`
    <button class="cue-card ${t.id===r.cfg.cue?"on":""}" data-act="cue:${t.id}">
      <b>${bn(t.name)}</b><span>${bn(t.desc)}</span>
      <i>Força ${Pu[t.id]?.f||0}% · Efeito ${Pu[t.id]?.s||0}%</i>
    </button>`).join("")}<button class="btn big accent" data-act="back">Voltar</button>`}function vm(r){return`
  <h2>2 jogadores</h2>
  <div class="field"><span>Jogador 1</span><input id="name0" maxlength="10" value="${bn(r.tempNames[0])}"></div>
  <div class="field"><span>Jogador 2</span><input id="name1" maxlength="10" value="${bn(r.tempNames[1])}"></div>
  <h3>Modo</h3>
  ${gi("pick:mode",Iu,r.pick.mode)}
  <div style="height:12px"></div>
  <button class="btn big accent" data-act="go-local">Começar</button>
  <button class="btn" data-act="back">Voltar</button>`}function xm(r){return`
  <h2>Vs CPU</h2>
  <h3>Nível</h3>
  ${gi("cfg:cpu",um,r.cfg.cpu)}
  <h3>Modo</h3>
  ${gi("pick:mode",Iu,r.pick.mode)}
  <div style="height:12px"></div>
  <button class="btn big accent" data-act="go-cpu">Começar</button>
  <button class="btn" data-act="back">Voltar</button>`}function _m(r){let e=r.lanUi,t=e.port||40777,n="";if(e.phase==="hosting"){let a=e.ips&&e.ips.length?e.ips.join("  ·  "):"sem IP de rede — conecte o Wi-Fi";n=`
      <div class="lanbox">
        <b>Sala aberta</b>
        <span>IP: <b>${bn(a)}</b></span>
        <span>Porta: ${t}</span>
        <small>Aguardando o outro celular entrar na mesma rede…</small>
      </div>
      <button class="btn" data-act="lan-stop">Cancelar sala</button>`}else e.phase==="peer"?n=`
      <div class="lanbox">
        <b>Oponente conectado</b>
        <small>Começando a partida…</small>
      </div>
      <button class="btn" data-act="lan-stop">Cancelar</button>`:e.phase==="joining"||e.phase==="connecting-wait"?n=`
      <div class="lanbox">
        <b>Conectando…</b>
        <span>${bn(e.ip||"")} : ${t}</span>
        <small>${e.phase==="connecting-wait"?"Conectado. Combinando a partida…":"Chamando o anfitrião…"}</small>
      </div>
      <button class="btn" data-act="lan-stop">Cancelar</button>`:n=`
      <h3>Modo da sala</h3>
      ${gi("pick:mode",[["eightball","8-ball"],["points","Pontos"]],r.pick.mode)}
      <div style="height:12px"></div>
      <button class="btn big accent" data-act="lan-host">Criar sala</button>
      <h3>Entrar em uma sala</h3>
      <div class="lanrow">
        <input id="lan-ip" inputmode="decimal" autocomplete="off" placeholder="IP do anfitrião (ex.: 192.168.0.12)" value="${bn(e.ip||"")}">
        <button class="btn" data-act="lan-join">Entrar</button>
      </div>`;let i=e.error?`<p class="err">${bn(e.error)}</p>`:"",s=r.lanSupported?"":'<p class="err">Multiplayer LAN só funciona no app Android (não no navegador).</p>';return`<h2>Multiplayer LAN</h2>
    <p>Mesma rede Wi-Fi, dois celulares, sem internet. Porta ${t}.</p>
    ${s}${i}${n}
    <div style="height:10px"></div>
    <button class="btn" data-act="back">Voltar</button>`}function ym(r){let e=r.result;if(!e)return'<h2>Fim de jogo</h2><button class="btn big accent" data-act="rematch">Revanche</button><button class="btn" data-act="quit">Menu principal</button>';let t=e.winner===null||e.winner===void 0?"Empate!":`${bn(e.names[e.winner]||"Jogador "+(e.winner+1))} venceu!`,n=e.winner===null||e.winner===void 0?"Ninguém levou a melhor.":e.winner===0?"Boa tacada.":"Bola certa na caçapa.",i=e.mode==="points"?`<div class="result-line">Placar: <b>${e.scores[0]}</b> × <b>${e.scores[1]}</b></div>`:"";return`
  <h2>${t}</h2>
  <p>${bn(e.reason||n)}</p>
  ${i}
  <div class="btns">
    <button class="btn big accent" data-act="rematch">Revanche</button>
    <button class="btn big" data-act="quit">Menu principal</button>
  </div>`}var Lu={menu:dm,pause:pm,settings:fm,help:mm,cues:gm,local:vm,cpu:xm,lan:_m,result:ym};var fd=0,Dc=1,md=2;var Uc=1,jo=2,Gn=3,Qr=0,an=1,pt=2,Vn=0,ra=1,hi=2,Nc=3,Fc=4,gd=5,es=100,vd=101,xd=102,_d=103,yd=104,Md=200,bd=201,Sd=202,Td=203,Ed=204,wd=205,Ad=206,Rd=207,Cd=208,Pd=209,Id=210,Ld=211,Dd=212,Ud=213,Nd=214,qo=0,Yo=1,Zo=2,sa=3,Jo=4,Ko=5,$o=6,Qo=7,Fd=0,Od=1,Bd=2,An=0,Hd=1,kd=2,zd=3,Gd=4,Vd=5,Wd=6,Xd=7;var Oc=300,ts=301,rr=302,ns=303,el=304,aa=306,Ei=1e3,wi=1001,ao=1002,nn=1003,jd=1004;var oa=1005;var Lt=1006,tl=1007;var sr=1008;var qt=1009,Bc=1010,Hc=1011,is=1012,nl=1013,ar=1014,Rn=1015,Cn=1016,il=1017,rl=1018,rs=1020,kc=35902,zc=35899,qd=1021,Yd=1022,zt=1023,la=1026,ca=1027,sl=1028,al=1029,Zd=1030,Gc=1031;var Vc=1033,ol=33776,ll=33777,cl=33778,hl=33779,Wc=35840,Xc=35841,jc=35842,qc=35843,Yc=36196,Zc=37492,Jc=37496,Kc=37808,$c=37809,Qc=37810,eh=37811,th=37812,nh=37813,ih=37814,rh=37815,sh=37816,ah=37817,oh=37818,lh=37819,ch=37820,hh=37821,uh=36492,dh=36494,ph=36495,fh=36283,mh=36284,gh=36285,vh=36286;var Cs=2300,oo=2301,ro=2302,Mc=2400,bc=2401,Sc=2402;var Jd=3201;var Kd=0,$d=1,or="",gt="srgb",ri="srgb-linear",Ps="linear",st="srgb";var Zi=7680;var Qd=512,ep=513,tp=514,xh=515,np=516,ip=517,rp=518,sp=519,lo=35044;var _h="300 es",si=2e3,Is=2001;var ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var so=Math.PI/180,Ls=180/Math.PI;function ni(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Bt[255&r]+Bt[r>>8&255]+Bt[r>>16&255]+Bt[r>>24&255]+"-"+Bt[255&e]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[63&t|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[255&n]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function ze(r,e,t){return Math.max(e,Math.min(t,r))}function Mm(r,e){return(r%e+e)%e}function Xl(r,e,t){return(1-t)*r+t*e}function Bn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function at(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ae=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],m=s[a+2],v=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||c!==d||l!==p||h!==m){let f=1-o,g=c*d+l*p+h*m+u*v,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let E=Math.sqrt(_),T=Math.atan2(E,g*x);f=Math.sin(f*T)/E,o=Math.sin(o*T)/E}let M=o*x;if(c=c*f+d*M,l=l*f+p*M,h=h*f+m*M,u=u*f+v*M,f===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),p=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new R,Du=new jt,Be=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],v=i[0],f=i[3],g=i[6],x=i[1],_=i[4],M=i[7],E=i[2],T=i[5],P=i[8];return s[0]=a*v+o*x+c*E,s[3]=a*f+o*_+c*T,s[6]=a*g+o*M+c*P,s[1]=l*v+h*x+u*E,s[4]=l*f+h*_+u*T,s[7]=l*g+h*M+u*P,s[2]=d*v+p*x+m*E,s[5]=d*f+p*_+m*T,s[8]=d*g+p*M+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,m=t*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*c)*v,e[5]=(i*s-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ql.makeScale(e,t)),this}rotate(e){return this.premultiply(ql.makeRotation(-e)),this}translate(e,t){return this.premultiply(ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ql=new Be;function yh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ds(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ap(){let r=Ds("canvas");return r.style.display="block",r}var Uu={};function zr(r){r in Uu||(Uu[r]=!0,console.warn(r))}function op(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var Nu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){let r={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===st&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(i.r=kr(i.r),i.g=kr(i.g),i.b=kr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Ps:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ri]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),r}var Ke=bm();function ii(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function kr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Tr,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=Ds("canvas")),Tr.width=e.width,Tr.height=e.height;let i=Tr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*ii(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ii(t[n]/255)):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,Gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Yl(i[a].image)):s.push(Yl(i[a]))}else s=Yl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Yl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?co.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,Zl=new R,Xt=class r extends ai{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ni(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=Oc,Xt.DEFAULT_ANISOTROPY=1;var Ze=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],f=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(p+1)/2,E=(g+1)/2,T=(h+d)/4,P=(u+v)/4,U=(m+f)/4;return _>M&&_>E?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=T/n,s=P/n):M>E?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=T/i,s=U/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=P/s,i=U/s),this.set(n,i,s,t),this}let x=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Xt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Us=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),Ra.subVectors(this.max,gs),Er.subVectors(e.a,gs),wr.subVectors(e.b,gs),Ar.subVectors(e.c,gs),vi.subVectors(wr,Er),xi.subVectors(Ar,wr),Xi.subVectors(Er,Ar);let t=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-Xi.z,Xi.y,vi.z,0,-vi.x,xi.z,0,-xi.x,Xi.z,0,-Xi.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-Xi.y,Xi.x,0];return!!Jl(t,Er,wr,Ar,Ra)&&(t=[1,0,0,0,1,0,0,0,1],!!Jl(t,Er,wr,Ar,Ra)&&(Ca.crossVectors(vi,xi),t=[Ca.x,Ca.y,Ca.z],Jl(t,Er,wr,Ar,Ra)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Sn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new R,new R,new R,new R,new R,new R,new R,new R],Sn=new R,Aa=new Jt,Er=new R,wr=new R,Ar=new R,vi=new R,xi=new R,Xi=new R,gs=new R,Ra=new R,Ca=new R,ji=new R;function Jl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ji.fromArray(r,s);let o=i.x*Math.abs(ji.x)+i.y*Math.abs(ji.y)+i.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Em=new Jt,vs=new R,Kl=new R,Kt=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Em.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Kl)),this.expandByPoint(vs.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kn=new R,$l=new R,Pa=new R,_i=new R,Ql=new R,Ia=new R,ec=new R,Ai=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$l.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),_i.copy(this.origin).sub($l);let s=.5*e.distanceTo(t),a=-this.direction.dot(Pa),o=_i.dot(this.direction),c=-_i.dot(Pa),l=_i.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($l).addScaledVector(Pa,d),p}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,i,s){Ql.subVectors(t,e),Ia.subVectors(n,e),ec.crossVectors(Ql,Ia);let a,o=this.direction.dot(ec);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}_i.subVectors(this.origin,e);let c=a*this.direction.dot(Ia.crossVectors(_i,Ia));if(c<0)return null;let l=a*this.direction.dot(Ql.cross(_i));if(l<0||c+l>o)return null;let h=-a*_i.dot(ec);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class r{constructor(e,t,n,i,s,a,o,c,l,h,u,d,p,m,v,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,p,m,v,f)}set(e,t,n,i,s,a,o,c,l,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Rr.setFromMatrixColumn(e,0).length(),s=1/Rr.setFromMatrixColumn(e,1).length(),a=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wm,e,Am)}lookAt(e,t,n){let i=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),yi.crossVectors(n,Qt),yi.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),yi.crossVectors(n,Qt)),yi.normalize(),La.crossVectors(Qt,yi),i[0]=yi.x,i[4]=La.x,i[8]=Qt.x,i[1]=yi.y,i[5]=La.y,i[9]=Qt.y,i[2]=yi.z,i[6]=La.z,i[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],v=n[6],f=n[10],g=n[14],x=n[3],_=n[7],M=n[11],E=n[15],T=i[0],P=i[4],U=i[8],D=i[12],V=i[1],W=i[5],O=i[9],$=i[13],F=i[2],B=i[6],k=i[10],X=i[14],G=i[3],ee=i[7],j=i[11],J=i[15];return s[0]=a*T+o*V+c*F+l*G,s[4]=a*P+o*W+c*B+l*ee,s[8]=a*U+o*O+c*k+l*j,s[12]=a*D+o*$+c*X+l*J,s[1]=h*T+u*V+d*F+p*G,s[5]=h*P+u*W+d*B+p*ee,s[9]=h*U+u*O+d*k+p*j,s[13]=h*D+u*$+d*X+p*J,s[2]=m*T+v*V+f*F+g*G,s[6]=m*P+v*W+f*B+g*ee,s[10]=m*U+v*O+f*k+g*j,s[14]=m*D+v*$+f*X+g*J,s[3]=x*T+_*V+M*F+E*G,s[7]=x*P+_*W+M*B+E*ee,s[11]=x*U+_*O+M*k+E*j,s[15]=x*D+_*$+M*X+E*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],x=u*f*l-v*d*l+v*c*p-o*f*p-u*c*g+o*d*g,_=m*d*l-h*f*l-m*c*p+a*f*p+h*c*g-a*d*g,M=h*v*l-m*u*l+m*o*p-a*v*p-h*o*g+a*u*g,E=m*u*c-h*v*c-m*o*d+a*v*d+h*o*f-a*u*f,T=t*x+n*_+i*M+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=x*P,e[1]=(v*d*s-u*f*s-v*i*p+n*f*p+u*i*g-n*d*g)*P,e[2]=(o*f*s-v*c*s+v*i*l-n*f*l-o*i*g+n*c*g)*P,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*p-n*c*p)*P,e[4]=_*P,e[5]=(h*f*s-m*d*s+m*i*p-t*f*p-h*i*g+t*d*g)*P,e[6]=(m*c*s-a*f*s-m*i*l+t*f*l+a*i*g-t*c*g)*P,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*p+t*c*p)*P,e[8]=M*P,e[9]=(m*u*s-h*v*s-m*n*p+t*v*p+h*n*g-t*u*g)*P,e[10]=(a*v*s-m*o*s+m*n*l-t*v*l-a*n*g+t*o*g)*P,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*P,e[12]=E*P,e[13]=(h*v*i-m*u*i+m*n*d-t*v*d-h*n*f+t*u*f)*P,e[14]=(m*o*i-a*v*i-m*n*c+t*v*c+a*n*f-t*o*f)*P,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,m=s*u,v=a*h,f=a*u,g=o*u,x=c*l,_=c*h,M=c*u,E=n.x,T=n.y,P=n.z;return i[0]=(1-(v+g))*E,i[1]=(p+M)*E,i[2]=(m-_)*E,i[3]=0,i[4]=(p-M)*T,i[5]=(1-(d+g))*T,i[6]=(f+x)*T,i[7]=0,i[8]=(m+_)*P,i[9]=(f-x)*P,i[10]=(1-(d+v))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Rr.set(i[0],i[1],i[2]).length(),a=Rr.set(i[4],i[5],i[6]).length(),o=Rr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Tn.copy(this);let c=1/s,l=1/a,h=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=l,Tn.elements[5]*=l,Tn.elements[6]*=l,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,t.setFromRotationMatrix(Tn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),m,v;if(c)m=s/(a-s),v=a*s/(a-s);else if(o===si)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==Is)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),v=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),m,v;if(c)m=1/(a-s),v=a/(a-s);else if(o===si)m=-2/(a-s),v=-(a+s)/(a-s);else{if(o!==Is)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),v=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rr=new R,Tn=new Ae,wm=new R(0,0,0),Am=new R(1,1,1),yi=new R,La=new R,Qt=new R,Ou=new Ae,Bu=new jt,wn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Rm=0,Hu=new R,Cr=new jt,$n=new Ae,Da=new R,xs=new R,Cm=new R,Pm=new jt,ku=new R(1,0,0),zu=new R(0,1,0),Gu=new R(0,0,1),Vu={type:"added"},Im={type:"removed"},Pr={type:"childadded",child:null},tc={type:"childremoved",child:null},_t=class r extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new wn,n=new jt,i=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Be}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ku,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ku,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(xs,Da,this.up):$n.lookAt(Da,xs,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),Cr.setFromRotationMatrix($n),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Im),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,Cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_t.DEFAULT_UP=new R(0,1,0),_t.DEFAULT_MATRIX_AUTO_UPDATE=!0,_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new R,Qn=new R,nc=new R,ei=new R,Ir=new R,Lr=new R,Wu=new R,ic=new R,rc=new R,sc=new R,ac=new Ze,oc=new Ze,lc=new Ze,Hn=class r{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){En.subVectors(i,t),Qn.subVectors(n,t),nc.subVectors(e,t);let a=En.dot(En),o=En.dot(Qn),c=En.dot(nc),l=Qn.dot(Qn),h=Qn.dot(nc),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ei)!==null&&ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(e,t),oc.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ac,s.x),a.addScaledVector(oc,s.y),a.addScaledVector(lc,s.z),a}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),Qn.subVectors(e,t),En.cross(Qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),.5*En.cross(Qn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ir.subVectors(i,n),Lr.subVectors(s,n),ic.subVectors(e,n);let c=Ir.dot(ic),l=Lr.dot(ic);if(c<=0&&l<=0)return t.copy(n);rc.subVectors(e,i);let h=Ir.dot(rc),u=Lr.dot(rc);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ir,a);sc.subVectors(e,s);let p=Ir.dot(sc),m=Lr.dot(sc);if(m>=0&&p<=m)return t.copy(s);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Lr,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Wu.subVectors(s,i),o=(u-h)/(u-h+(p-m)),t.copy(i).addScaledVector(Wu,o);let g=1/(f+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(Ir,a).addScaledVector(Lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function cc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Mm(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=cc(a,s,e+1/3),this.g=cc(a,s,e),this.b=cc(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Ke.workingToColorSpace(Ht.copy(this),e),65536*Math.round(ze(255*Ht.r,0,255))+256*Math.round(ze(255*Ht.g,0,255))+Math.round(ze(255*Ht.b,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,i=Ht.g,s=Ht.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=gt){Ke.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,i=Ht.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Ua);let n=Xl(Mi.h,Ua.h,t),i=Xl(Mi.s,Ua.s,t),s=Xl(Mi.l,Ua.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Re;Re.NAMES=lp;var Lm=0,zn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ti=Dm();function Dm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Um(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=ze(r,-65504,65504),ti.floatView[0]=r;let e=ti.uint32View[0],t=e>>23&511;return ti.baseTable[t]+((8388607&e)>>ti.shiftTable[t])}function Nm(r){let e=r>>10;return ti.uint32View[0]=ti.mantissaTable[ti.offsetTable[e]+(1023&r)]+ti.exponentTable[e],ti.floatView[0]}var Ns=class{static toHalfFloat(e){return Um(e)}static fromHalfFloat(e){return Nm(e)}},wt=new R,Na=new ae,Fm=0,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lo,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lo&&(e.usage=this.usage),e}};var Ji=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ki=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Om=0,un=new Ae,hc=new _t,Dr=new R,en=new Jt,_s=new Jt,It=new R,nt=class r extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yh(e)?Ki:Ji)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];en.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(en.min,_s.min),en.expandByPoint(It),It.addVectors(en.max,_s.max),en.expandByPoint(It)):(en.expandByPoint(_s.min),en.expandByPoint(_s.max))}en.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)It.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(It));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)It.fromBufferAttribute(o,l),c&&(Dr.fromBufferAttribute(e,l),It.add(Dr)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new R,c[U]=new R;let l=new R,h=new R,u=new R,d=new ae,p=new ae,m=new ae,v=new R,f=new R;function g(U,D,V){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,V),d.fromBufferAttribute(s,U),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,V),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let W=1/(p.x*m.y-m.x*p.y);isFinite(W)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(W),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(W),o[U].add(v),o[D].add(v),o[V].add(v),c[U].add(f),c[D].add(f),c[V].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let U=0,D=x.length;U<D;++U){let V=x[U],W=V.start;for(let O=W,$=W+V.count;O<$;O+=3)g(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new R,M=new R,E=new R,T=new R;function P(U){E.fromBufferAttribute(i,U),T.copy(E);let D=o[U];_.copy(D),_.sub(E.multiplyScalar(E.dot(D))).normalize(),M.crossVectors(T,D);let V=M.dot(c[U])<0?-1:1;a.setXYZW(U,_.x,_.y,_.z,V)}for(let U=0,D=x.length;U<D;++U){let V=x[U],W=V.start;for(let O=W,$=W+V.count;O<$;O+=3)P(e.getX(O+0)),P(e.getX(O+1)),P(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new R,s=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let v=0,f=c.length;v<f;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xu=new Ae,qi=new Ai,Fa=new Kt,ju=new R,Oa=new R,Ba=new R,Ha=new R,uc=new R,ka=new R,qu=new R,za=new R,fe=class extends _t{constructor(e=new nt,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ka.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(uc.fromBufferAttribute(u,e),a?ka.addScaledVector(uc,h):ka.addScaledVector(uc.sub(t),h))}t.add(ka)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),qi.copy(e.ray).recast(e.near),Fa.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Fa,ju)===null||qi.origin.distanceToSquared(ju)>(e.far-e.near)**2))return;Xu.copy(s).invert(),qi.copy(e.ray).applyMatrix4(Xu),n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,qi)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=a[f.materialIndex];for(let x=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));x<_;x+=3)i=Ga(this,g,e,n,l,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)i=Ga(this,a,e,n,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=a[f.materialIndex];for(let x=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));x<_;x+=3)i=Ga(this,g,e,n,l,h,u,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);m<v;m+=3)i=Ga(this,a,e,n,l,h,u,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function Ga(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Oa),r.getVertexPosition(c,Ba),r.getVertexPosition(l,Ha);let h=(function(u,d,p,m,v,f,g,x){let _;if(_=d.side===1?m.intersectTriangle(g,f,v,!0,x):m.intersectTriangle(v,f,g,d.side===0,x),_===null)return null;za.copy(x),za.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(za);return M<p.near||M>p.far?null:{distance:M,point:za.clone(),object:u}})(r,e,t,n,Oa,Ba,Ha,qu);if(h){let u=new R;Hn.getBarycoord(qu,Oa,Ba,Ha,u),i&&(h.uv=Hn.getInterpolatedAttribute(i,o,c,l,u,new ae)),s&&(h.uv1=Hn.getInterpolatedAttribute(s,o,c,l,u,new ae)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new R,materialIndex:0};Hn.getNormal(Oa,Ba,Ha,d.normal),h.face=d,h.barycoord=u}return h}var lt=class r extends nt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function m(v,f,g,x,_,M,E,T,P,U,D){let V=M/P,W=E/U,O=M/2,$=E/2,F=T/2,B=P+1,k=U+1,X=0,G=0,ee=new R;for(let j=0;j<k;j++){let J=j*W-$;for(let se=0;se<B;se++){let Z=se*V-O;ee[v]=Z*x,ee[f]=J*_,ee[g]=F,l.push(ee.x,ee.y,ee.z),ee[v]=0,ee[f]=0,ee[g]=T>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(se/P),u.push(1-j/U),X+=1}}for(let j=0;j<U;j++)for(let J=0;J<P;J++){let se=d+J+B*j,Z=d+J+B*(j+1),re=d+(J+1)+B*(j+1),ne=d+(J+1)+B*j;c.push(se,Z,ne),c.push(Z,re,ne),G+=6}o.addGroup(p,G,D),p+=G,d+=X}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(r){let e={};for(let t=0;t<r.length;t++){let n=lr(r[t]);for(let i in n)e[i]=n[i]}return e}function Mh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var cp={clone:lr,merge:Gt},Nt=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wr=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new R,Yu=new ae,Zu=new ae,At=class extends Wr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ls*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*so*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ls*Math.atan(Math.tan(.5*so*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Zu),t.subVectors(Zu,Yu)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*so*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,po=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new At(Ur,1,e,t);i.layers=this.layers,this.add(i);let s=new At(Ur,1,e,t);s.layers=this.layers,this.add(s);let a=new At(Ur,1,e,t);a.layers=this.layers,this.add(a);let o=new At(Ur,1,e,t);o.layers=this.layers,this.add(o);let c=new At(Ur,1,e,t);c.layers=this.layers,this.add(c);let l=new At(Ur,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Is)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fs=class extends Xt{constructor(e=[],t=301,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Fs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new lt(5,5,5),s=new Nt({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new fe(i,s),o=t.minFilter;return t.minFilter===sr&&(t.minFilter=Lt),new po(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},xt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Os=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ri=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lo,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wt=new R,Bs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},oi=class extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nr,ys=new R,Fr=new R,Or=new R,Br=new ae,Ms=new ae,hp=new Ae,Va=new R,bs=new R,Wa=new R,Ju=new ae,dc=new ae,Ku=new ae,Ci=class extends _t{constructor(e=new oi){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mo(t,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new Bs(n,3,0,!1)),Nr.setAttribute("uv",new Bs(n,2,3,!1))}this.geometry=Nr,this.material=e,this.center=new ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Or.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Xa(Va.set(-.5,-.5,0),Or,a,Fr,i,s),Xa(bs.set(.5,-.5,0),Or,a,Fr,i,s),Xa(Wa.set(.5,.5,0),Or,a,Fr,i,s),Ju.set(0,0),dc.set(1,0),Ku.set(1,1);let o=e.ray.intersectTriangle(Va,bs,Wa,!1,ys);if(o===null&&(Xa(bs.set(-.5,.5,0),Or,a,Fr,i,s),dc.set(0,1),o=e.ray.intersectTriangle(Va,Wa,bs,!1,ys),o===null))return;let c=e.ray.origin.distanceTo(ys);c<e.near||c>e.far||t.push({distance:c,point:ys.clone(),uv:Hn.getInterpolation(ys,Va,bs,Wa,Ju,dc,Ku,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Xa(r,e,t,n,i,s){Br.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ms.x=s*Br.x-i*Br.y,Ms.y=i*Br.x+s*Br.y):Ms.copy(Br),r.copy(e),r.x+=Ms.x,r.y+=Ms.y,r.applyMatrix4(hp)}var ja=new R,$u=new R,jr=class extends _t{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ja.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(ja);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ja.setFromMatrixPosition(e.matrixWorld),$u.setFromMatrixPosition(this.matrixWorld);let n=ja.distanceTo($u)/e.zoom,i,s;for(t[0].object.visible=!0,i=1,s=t.length;i<s;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),!(n>=a))break;t[i-1].object.visible=!1,t[i].object.visible=!0}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Yv=new R,Zv=new Ze,Jv=new Ze,Kv=new R,$v=new Ae,Qv=new R,ex=new Kt,tx=new Ae,nx=new Ai;var qr=class extends Xt{constructor(e=null,t=1,n=1,i,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ix=new Ae,rx=new Ae;var Hs=class extends ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new Ae,Qu=new Ae,qa=[],ed=new Jt,Hm=new Ae,Ss=new fe,Ts=new Kt,li=class extends fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),ed.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Ts.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),e.ray.intersectsSphere(Ts)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Hr),Qu.multiplyMatrices(n,Hr),Ss.matrixWorld=Qu,Ss.raycast(e,qa);for(let a=0,o=qa.length;a<o;a++){let c=qa[a];c.instanceId=s,c.object=this,t.push(c)}qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(i*this.count),i,this.count,sl,Rn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pc=new R,km=new R,zm=new Be,dn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=pc.subVectors(n,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zm.getNormalMatrix(e),i=this.coplanarPoint(pc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Kt,Gm=new ae(.5,.5),Ya=new R,Pi=class{constructor(e=new dn,t=new dn,n=new dn,i=new dn,s=new dn,a=new dn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],v=s[9],f=s[10],g=s[11],x=s[12],_=s[13],M=s[14],E=s[15];if(i[0].setComponents(l-a,p-h,g-m,E-x).normalize(),i[1].setComponents(l+a,p+h,g+m,E+x).normalize(),i[2].setComponents(l+o,p+u,g+v,E+_).normalize(),i[3].setComponents(l-o,p-u,g-v,E-_).normalize(),n)i[4].setComponents(c,d,f,M).normalize(),i[5].setComponents(l-c,p-d,g-f,E-M).normalize();else if(i[4].setComponents(l-c,p-d,g-f,E-M).normalize(),t===si)i[5].setComponents(l+c,p+d,g+f,E+M).normalize();else{if(t!==Is)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(c,d,f,M).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=Gm.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ya.x=i.normal.x>0?e.max.x:e.min.x,Ya.y=i.normal.y>0?e.max.y:e.min.y,Ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fn=new Ae,On=new Pi,go=class r{constructor(){this.coordinateSystem=si}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Fn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),On.setFromProjectionMatrix(Fn,i.coordinateSystem,i.reversedDepth),On.containsPoint(e))return!0}return!1}clone(){return new r}};var Tc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},sx=new Ae,ax=new Re(1,1,1),ox=new Pi,lx=new go,cx=new Jt,hx=new Kt,ux=new R,dx=new R,px=new R,fx=new Tc,mx=new fe;var gx=new R,vx=new R,xx=new Ae,_x=new Ai,yx=new Kt,Mx=new R,bx=new R;var Sx=new R,Tx=new R;var Ii=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},td=new Ae,Ec=new Ai,Za=new Kt,Ja=new R,$i=class extends _t{constructor(e=new nt,t=new Ii){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(i),Za.radius+=s,e.ray.intersectsSphere(Za)===!1)return;td.copy(i).invert(),Ec.copy(e.ray).applyMatrix4(td);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);Ja.fromBufferAttribute(h,p),nd(Ja,p,c,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Ja.fromBufferAttribute(h,u),nd(Ja,u,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function nd(r,e,t,n,i,s,a){let o=Ec.distanceSqToPoint(r);if(o<t){let c=new R;Ec.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var pn=class extends Xt{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends Xt{constructor(e,t,n=1014,i,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==la&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ks=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yr=class r extends nt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*n+s,v=i+1,f=new R,g=new R;for(let x=0;x<=m;x++){let _=0,M=0,E=0,T=0;if(x<=n){let D=x/n,V=D*Math.PI/2;M=-h-e*Math.cos(V),E=e*Math.sin(V),T=-e*Math.cos(V),_=D*u}else if(x<=n+s){let D=(x-n)/s;M=D*t-h,E=e,T=0,_=u+D*d}else{let D=(x-n-s)/n,V=D*Math.PI/2;M=h+e*Math.sin(V),E=e*Math.cos(V),T=e*Math.sin(V),_=u+d+D*u}let P=Math.max(0,Math.min(1,_/p)),U=0;x===0?U=.5/i:x===m&&(U=-.5/i);for(let D=0;D<=i;D++){let V=D/i,W=V*Math.PI*2,O=Math.sin(W),$=Math.cos(W);g.x=-E*$,g.y=M,g.z=E*O,o.push(g.x,g.y,g.z),f.set(-E*$,T,E*O),f.normalize(),c.push(f.x,f.y,f.z),l.push(V+U,P)}if(x>0){let D=(x-1)*v;for(let V=0;V<i;V++){let W=D+V,O=D+V+1,$=x*v+V,F=x*v+V+1;a.push(W,O,$),a.push(O,F,$)}}}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Li=class r extends nt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new R,h=new ae;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rt=class r extends nt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,v=[],f=n/2,g=0;function x(_){let M=m,E=new ae,T=new R,P=0,U=_===!0?e:t,D=_===!0?1:-1;for(let W=1;W<=i;W++)u.push(0,f*D,0),d.push(0,D,0),p.push(.5,.5),m++;let V=m;for(let W=0;W<=i;W++){let O=W/i*c+o,$=Math.cos(O),F=Math.sin(O);T.x=U*F,T.y=f*D,T.z=U*$,u.push(T.x,T.y,T.z),d.push(0,D,0),E.x=.5*$+.5,E.y=.5*F*D+.5,p.push(E.x,E.y),m++}for(let W=0;W<i;W++){let O=M+W,$=V+W;_===!0?h.push($,$+1,O):h.push($+1,$,O),P+=3}l.addGroup(g,P,_===!0?1:2),g+=P}(function(){let _=new R,M=new R,E=0,T=(t-e)/n;for(let P=0;P<=s;P++){let U=[],D=P/s,V=D*(t-e)+e;for(let W=0;W<=i;W++){let O=W/i,$=O*c+o,F=Math.sin($),B=Math.cos($);M.x=V*F,M.y=-D*n+f,M.z=V*B,u.push(M.x,M.y,M.z),_.set(F,T,B).normalize(),d.push(_.x,_.y,_.z),p.push(O,1-D),U.push(m++)}v.push(U)}for(let P=0;P<i;P++)for(let U=0;U<s;U++){let D=v[U][P],V=v[U+1][P],W=v[U+1][P+1],O=v[U][P+1];(e>0||U!==0)&&(h.push(D,V,O),E+=3),(t>0||U!==s-1)&&(h.push(V,W,O),E+=3)}l.addGroup(g,E,0),g+=E})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Di=class r extends rt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ui=class r extends nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,m,v,f){let g=f+1,x=[];for(let _=0;_<=g;_++){x[_]=[];let M=p.clone().lerp(v,_/g),E=m.clone().lerp(v,_/g),T=g-_;for(let P=0;P<=T;P++)x[_][P]=P===0&&_===g?M:M.clone().lerp(E,P/T)}for(let _=0;_<g;_++)for(let M=0;M<2*(g-_)-1;M++){let E=Math.floor(M/2);M%2==0?(c(x[_][E+1]),c(x[_+1][E]),c(x[_][E])):(c(x[_][E+1]),c(x[_+1][E+1]),c(x[_+1][E]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,m){let v=3*p;m.x=e[v+0],m.y=e[v+1],m.z=e[v+2]}function h(p,m,v,f){f<0&&p.x===1&&(a[m]=p.x-1),v.x===0&&v.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new R,v=new R,f=new R;for(let g=0;g<t.length;g+=3)l(t[g+0],m),l(t[g+1],v),l(t[g+2],f),o(m,v,f,p)})(i),(function(p){let m=new R;for(let v=0;v<s.length;v+=3)m.x=s[v+0],m.y=s[v+1],m.z=s[v+2],m.normalize().multiplyScalar(p),s[v+0]=m.x,s[v+1]=m.y,s[v+2]=m.z})(n),(function(){let p=new R;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let v=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(v,1-f)}(function(){let m=new R,v=new R,f=new R,g=new R,x=new ae,_=new ae,M=new ae;for(let E=0,T=0;E<s.length;E+=9,T+=6){m.set(s[E+0],s[E+1],s[E+2]),v.set(s[E+3],s[E+4],s[E+5]),f.set(s[E+6],s[E+7],s[E+8]),x.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),g.copy(m).add(v).add(f).divideScalar(3);let P=u(g);h(x,T+0,m,P),h(_,T+2,v,P),h(M,T+4,f,P)}})(),(function(){for(let m=0;m<a.length;m+=6){let v=a[m+0],f=a[m+2],g=a[m+4],x=Math.max(v,f,g),_=Math.min(v,f,g);x>.9&&_<.1&&(v<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},vo=class r extends Ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ka=new R,$a=new R,fc=new R,Qa=new Hn,xo=class extends nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(so*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:f,c:g}=Qa;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Qa.getNormal(fc),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let _=(x+1)%3,M=u[x],E=u[_],T=Qa[h[x]],P=Qa[h[_]],U=`${M}_${E}`,D=`${E}_${M}`;D in d&&d[D]?(fc.dot(d[D].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(P.x,P.y,P.z)),d[D]=null):U in d||(d[U]={index0:l[x],index1:l[_],normal:fc.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];Ka.fromBufferAttribute(o,v),$a.fromBufferAttribute(o,f),p.push(Ka.x,Ka.y,Ka.z),p.push($a.x,$a.y,$a.z)}this.setAttribute("position",new Pe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new ae:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,i=[],s=[],a=[],o=new R,c=new Ae;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new R)}s[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ze(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(ze(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends sn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ae){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_o=class extends Zr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var eo=new R,mc=new bh,gc=new bh,vc=new bh,yo=class extends sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(eo.subVectors(i[0],i[1]).add(i[0]),o=eo);let u=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(eo.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=eo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),mc.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,v,f),gc.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,v,f),vc.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,v,f)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),gc.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),vc.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(mc.calc(h),gc.calc(h),vc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function id(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function As(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Rs(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var zs=class extends sn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Rs(e,i.x,s.x,a.x,o.x),Rs(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends sn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Rs(e,i.x,s.x,a.x,o.x),Rs(e,i.y,s.y,a.y,o.y),Rs(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends sn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends sn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends sn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(As(e,i.x,s.x,a.x),As(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends sn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(As(e,i.x,s.x,a.x),As(e,i.y,s.y,a.y),As(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(id(o,c.x,l.x,h.x,u.x),id(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},So=Object.freeze({__proto__:null,ArcCurve:_o,CatmullRomCurve3:yo,CubicBezierCurve:zs,CubicBezierCurve3:Mo,EllipseCurve:Zr,LineCurve:Gs,LineCurve3:bo,QuadraticBezierCurve:Vs,QuadraticBezierCurve3:Ws,SplineCurve:Xs}),To=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new So[i.type]().fromJSON(i))}return this}},js=class extends To{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gs(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Vs(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new zs(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Zr(e,t,n,i,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qs=class extends js{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new js().fromJSON(i))}return this}};function Vm(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=rd(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,d,p){let m=[];for(let v=0,f=u.length;v<f;v++){let g=rd(h,u[v]*p,v<f-1?u[v+1]*p:h.length,p,!1);g===g.next&&(g.steiner=!0),m.push(Km(g))}m.sort(Ym);for(let v=0;v<m.length;v++)d=Zm(m[v],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],m=r[d+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ys(s,a,t,o,c,l,0),a}function rd(r,e,t,n,i){let s;if(i===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=sd(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=sd(a/n|0,r[a],r[a+1],s);return s&&Jr(s,s.next)&&(Js(s),s=s.next),s}function er(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Jr(n,n.next)&&vt(n.prev,n,n.next)!==0)n=n.next;else{if(Js(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ys(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=wc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,v=1;do{let f,g=p;p=null;let x=null;for(m=0;g;){m++;let _=g,M=0;for(let T=0;T<v&&(M++,_=_.nextZ,_);T++);let E=v;for(;M>0||E>0&&_;)M!==0&&(E===0||!_||g.z<=_.z)?(f=g,g=g.nextZ,M--):(f=_,_=_.nextZ,E--),x?x.nextZ=f:p=f,f.prevZ=x,x=f;g=_}x.nextZ=null,v*=2}while(m>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?Xm(r,n,i,s):Wm(r))e.push(c.i,r.i,l.i),Js(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Ys(r=jm(er(r),e),e,t,n,i,s,2):a===2&&qm(r,e,t,n,i,s):Ys(er(r),e,t,n,i,s,1);break}}}function Wm(r){let e=r.prev,t=r,n=r.next;if(vt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,s,a),u=Math.min(o,c,l),d=Math.max(i,s,a),p=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&ws(i,o,s,c,a,l,m.x,m.y)&&vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xm(r,e,t,n){let i=r.prev,s=r,a=r.next;if(vt(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,c,l),m=Math.min(h,u,d),v=Math.max(o,c,l),f=Math.max(h,u,d),g=wc(p,m,e,t,n),x=wc(v,f,e,t,n),_=r.prevZ,M=r.nextZ;for(;_&&_.z>=g&&M&&M.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=m&&_.y<=f&&_!==i&&_!==a&&ws(o,h,c,u,l,d,_.x,_.y)&&vt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==i&&M!==a&&ws(o,h,c,u,l,d,M.x,M.y)&&vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=v&&_.y>=m&&_.y<=f&&_!==i&&_!==a&&ws(o,h,c,u,l,d,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==i&&M!==a&&ws(o,h,c,u,l,d,M.x,M.y)&&vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function jm(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Jr(n,i)&&dp(n,t,t.next,i)&&Zs(n,i)&&Zs(i,n)&&(e.push(n.i,t.i,i.i),Js(t),Js(t.next),t=r=i),t=t.next}while(t!==r);return er(t)}function qm(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$m(a,o)){let c=pp(a,o);return a=er(a,a.next),c=er(c,c.next),Ys(a,e,t,n,i,s,0),void Ys(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Ym(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Zm(r,e){let t=(function(i,s){let a=s,o=i.x,c=i.y,l,h=-1/0;if(Jr(i,a))return a;do{if(Jr(i,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let v=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(v<=o&&v>h&&(h=v,l=a.x<a.next.x?a:a.next,v===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,m=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&up(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let v=Math.abs(c-a.y)/(o-a.x);Zs(a,i)&&(v<m||v===m&&(a.x>l.x||a.x===l.x&&Jm(l,a)))&&(l=a,m=v)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let n=pp(t,r);return er(n,n.next),er(t,t.next)}function Jm(r,e){return vt(r.prev,r,e.prev)<0&&vt(e.next,r,r.next)<0}function wc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Km(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function up(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function ws(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&up(r,e,t,n,i,s,a,o)}function $m(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&dp(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Zs(r,e)&&Zs(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(vt(r.prev,r,e.prev)||vt(r,e.prev,e))||Jr(r,e)&&vt(r.prev,r,r.next)>0&&vt(e.prev,e,e.next)>0)}function vt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Jr(r,e){return r.x===e.x&&r.y===e.y}function dp(r,e,t,n){let i=no(vt(r,e,t)),s=no(vt(r,e,n)),a=no(vt(t,n,r)),o=no(vt(t,n,e));return i!==s&&a!==o||!(i!==0||!to(r,t,e))||!(s!==0||!to(r,n,e))||!(a!==0||!to(t,r,n))||!(o!==0||!to(t,e,n))}function to(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function no(r){return r>0?1:r<0?-1:0}function Zs(r,e){return vt(r.prev,r,r.next)<0?vt(r,e,r.next)>=0&&vt(r,r.prev,e)>=0:vt(r,e,r.prev)<0||vt(r,r.next,e)<0}function pp(r,e){let t=Ac(r.i,r.x,r.y),n=Ac(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function sd(r,e,t,n){let i=Ac(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Js(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ac(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Rc=class{static triangulate(e,t,n=2){return Vm(e,t,n)}},kn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];ad(e),od(n,e);let a=e.length;t.forEach(ad);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,od(n,t[c]);let o=Rc.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function ad(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function od(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Eo=class r extends nt{constructor(e=new qs([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Qm,_,M,E,T,P,U=!1;g&&(_=g.getSpacedPoints(h),U=!0,d=!1,M=g.computeFrenetFrames(h,!1),E=new R,T=new R,P=new R),d||(f=0,p=0,m=0,v=0);let D=o.extractPoints(l),V=D.shape,W=D.holes;if(!kn.isClockWise(V)){V=V.reverse();for(let L=0,b=W.length;L<b;L++){let A=W[L];kn.isClockWise(A)&&(W[L]=A.reverse())}}function O(L){let b=10000000000000001e-36,A=L[0];for(let N=1;N<=L.length;N++){let I=N%L.length,te=L[I],q=te.x-A.x,Y=te.y-A.y,he=q*q+Y*Y,me=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(A.x),Math.abs(A.y));he<=b*me*me?(L.splice(I,1),N--):A=te}}O(V),W.forEach(O);let $=W.length,F=V;for(let L=0;L<$;L++){let b=W[L];V=V.concat(b)}function B(L,b,A){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(b,A)}let k=V.length;function X(L,b,A){let N,I,te,q=L.x-b.x,Y=L.y-b.y,he=A.x-L.x,me=A.y-L.y,ce=q*q+Y*Y,xe=q*me-Y*he;if(Math.abs(xe)>Number.EPSILON){let Me=Math.sqrt(ce),Te=Math.sqrt(he*he+me*me),Ue=b.x-Y/Me,$e=b.y+q/Me,Qe=((A.x-me/Te-Ue)*me-(A.y+he/Te-$e)*he)/(q*me-Y*he);N=Ue+q*Qe-L.x,I=$e+Y*Qe-L.y;let ge=N*N+I*I;if(ge<=2)return new ae(N,I);te=Math.sqrt(ge/2)}else{let Me=!1;q>Number.EPSILON?he>Number.EPSILON&&(Me=!0):q<-Number.EPSILON?he<-Number.EPSILON&&(Me=!0):Math.sign(Y)===Math.sign(me)&&(Me=!0),Me?(N=-Y,I=q,te=Math.sqrt(ce)):(N=q,I=Y,te=Math.sqrt(ce/2))}return new ae(N/te,I/te)}let G=[];for(let L=0,b=F.length,A=b-1,N=L+1;L<b;L++,A++,N++)A===b&&(A=0),N===b&&(N=0),G[L]=X(F[L],F[A],F[N]);let ee=[],j,J,se=G.concat();for(let L=0,b=$;L<b;L++){let A=W[L];j=[];for(let N=0,I=A.length,te=I-1,q=N+1;N<I;N++,te++,q++)te===I&&(te=0),q===I&&(q=0),j[N]=X(A[N],A[te],A[q]);ee.push(j),se=se.concat(j)}if(f===0)J=kn.triangulateShape(F,W);else{let L=[],b=[];for(let A=0;A<f;A++){let N=A/f,I=p*Math.cos(N*Math.PI/2),te=m*Math.sin(N*Math.PI/2)+v;for(let q=0,Y=F.length;q<Y;q++){let he=B(F[q],G[q],te);de(he.x,he.y,-I),N===0&&L.push(he)}for(let q=0,Y=$;q<Y;q++){let he=W[q];j=ee[q];let me=[];for(let ce=0,xe=he.length;ce<xe;ce++){let Me=B(he[ce],j[ce],te);de(Me.x,Me.y,-I),N===0&&me.push(Me)}N===0&&b.push(me)}}J=kn.triangulateShape(L,b)}let Z=J.length,re=m+v;for(let L=0;L<k;L++){let b=d?B(V[L],se[L],re):V[L];U?(T.copy(M.normals[0]).multiplyScalar(b.x),E.copy(M.binormals[0]).multiplyScalar(b.y),P.copy(_[0]).add(T).add(E),de(P.x,P.y,P.z)):de(b.x,b.y,0)}for(let L=1;L<=h;L++)for(let b=0;b<k;b++){let A=d?B(V[b],se[b],re):V[b];U?(T.copy(M.normals[L]).multiplyScalar(A.x),E.copy(M.binormals[L]).multiplyScalar(A.y),P.copy(_[L]).add(T).add(E),de(P.x,P.y,P.z)):de(A.x,A.y,u/h*L)}for(let L=f-1;L>=0;L--){let b=L/f,A=p*Math.cos(b*Math.PI/2),N=m*Math.sin(b*Math.PI/2)+v;for(let I=0,te=F.length;I<te;I++){let q=B(F[I],G[I],N);de(q.x,q.y,u+A)}for(let I=0,te=W.length;I<te;I++){let q=W[I];j=ee[I];for(let Y=0,he=q.length;Y<he;Y++){let me=B(q[Y],j[Y],N);U?de(me.x,me.y+_[h-1].y,_[h-1].x+A):de(me.x,me.y,u+A)}}}function ne(L,b){let A=L.length;for(;--A>=0;){let N=A,I=A-1;I<0&&(I=L.length-1);for(let te=0,q=h+2*f;te<q;te++){let Y=k*te,he=k*(te+1);w(b+N+Y,b+I+Y,b+I+he,b+N+he)}}}function de(L,b,A){c.push(L),c.push(b),c.push(A)}function _e(L,b,A){S(L),S(b),S(A);let N=i.length/3,I=x.generateTopUV(n,i,N-3,N-2,N-1);z(I[0]),z(I[1]),z(I[2])}function w(L,b,A,N){S(L),S(b),S(N),S(b),S(A),S(N);let I=i.length/3,te=x.generateSideWallUV(n,i,I-6,I-3,I-2,I-1);z(te[0]),z(te[1]),z(te[3]),z(te[1]),z(te[2]),z(te[3])}function S(L){i.push(c[3*L+0]),i.push(c[3*L+1]),i.push(c[3*L+2])}function z(L){s.push(L.x),s.push(L.y)}(function(){let L=i.length/3;if(d){let b=0,A=k*b;for(let N=0;N<Z;N++){let I=J[N];_e(I[2]+A,I[1]+A,I[0]+A)}b=h+2*f,A=k*b;for(let N=0;N<Z;N++){let I=J[N];_e(I[0]+A,I[1]+A,I[2]+A)}}else{for(let b=0;b<Z;b++){let A=J[b];_e(A[2],A[1],A[0])}for(let b=0;b<Z;b++){let A=J[b];_e(A[0]+k*h,A[1]+k*h,A[2]+k*h)}}n.addGroup(L,i.length/3-L,0)})(),(function(){let L=i.length/3,b=0;ne(F,b),b+=F.length;for(let A=0,N=W.length;A<N;A++){let I=W[A];ne(I,b),b+=I.length}n.addGroup(L,i.length/3-L,1)})()}this.setAttribute("position",new Pe(i,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new So[i.type]().fromJSON(i)),new r(n,e.options)}},Qm={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new ae(s,a),new ae(o,c),new ae(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],m=e[3*i+2],v=e[3*s],f=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new ae(a,1-c),new ae(l,1-u),new ae(d,1-m),new ae(v,1-g)]:[new ae(o,1-c),new ae(h,1-u),new ae(p,1-m),new ae(f,1-g)]}},wo=class r extends Ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ao=class r extends nt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ze(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new R,d=new ae,p=new R,m=new R,v=new R,f=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(m)}for(let x=0;x<=t;x++){let _=n+x*h*i,M=Math.sin(_),E=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*M,u.y=e[T].y,u.z=e[T].x*E,a.push(u.x,u.y,u.z),d.x=x/t,d.y=T/(e.length-1),o.push(d.x,d.y);let P=c[3*T+0]*M,U=c[3*T+1],D=c[3*T+0]*E;l.push(P,U,D)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let M=_+x*e.length,E=M,T=M+e.length,P=M+e.length+1,U=M+1;s.push(E,T,U),s.push(P,U,T)}this.setIndex(s),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ro=class r extends Ui{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dt=class r extends nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let x=g*d-a;for(let _=0;_<l;_++){let M=_*u-s;m.push(M,-x,0),v.push(0,0,1),f.push(_/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let _=x+l*g,M=x+l*(g+1),E=x+1+l*(g+1),T=x+1+l*g;p.push(_,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Kr=class r extends nt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new R,m=new ae;for(let v=0;v<=i;v++){for(let f=0;f<=n;f++){let g=s+f/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<i;v++){let f=v*(n+1);for(let g=0;g<n;g++){let x=g+f,_=x,M=x+n+1,E=x+n+2,T=x+1;o.push(_,M,T),o.push(M,E,T)}}this.setIndex(o),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Co=class r extends nt{constructor(e=new qs([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;kn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let x=m[f];kn.isClockWise(x)===!0&&(m[f]=x.reverse())}let v=kn.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let x=m[f];p=p.concat(x)}for(let f=0,g=p.length;f<g;f++){let x=p[f];i.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let f=0,g=v.length;f<g;f++){let x=v[f],_=x[0]+u,M=x[1]+u,E=x[2]+u;n.push(_,M,E),c+=3}}this.setIndex(n),this.setAttribute("position",new Pe(i,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},kt=class r extends nt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new R,d=new R,p=[],m=[],v=[],f=[];for(let g=0;g<=n;g++){let x=[],_=g/n,M=0;g===0&&a===0?M=.5/t:g===n&&c===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let T=E/t;u.x=-e*Math.cos(i+T*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+T*s)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(T+M,1-_),x.push(l++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let _=h[g][x+1],M=h[g][x],E=h[g+1][x],T=h[g+1][x+1];(g!==0||a>0)&&p.push(_,M,T),(g!==n-1||c<Math.PI)&&p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Po=class r extends Ui{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$r=class r extends nt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let v=m/i*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let v=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,g=(i+1)*(p-1)+m,x=(i+1)*p+m;a.push(v,f,x),a.push(f,g,x)}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Io=class r extends nt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],u=new R,d=new R,p=new R,m=new R,v=new R,f=new R,g=new R;for(let _=0;_<=n;++_){let M=_/n*s*Math.PI*2;x(M,s,a,e,p),x(M+.01,s,a,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let E=0;E<=i;++E){let T=E/i*Math.PI*2,P=-t*Math.cos(T),U=t*Math.sin(T);u.x=p.x+(P*g.x+U*v.x),u.y=p.y+(P*g.y+U*v.y),u.z=p.z+(P*g.z+U*v.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(_/n),h.push(E/i)}}for(let _=1;_<=n;_++)for(let M=1;M<=i;M++){let E=(i+1)*(_-1)+(M-1),T=(i+1)*_+(M-1),P=(i+1)*_+M,U=(i+1)*(_-1)+M;o.push(E,T,U),o.push(T,P,U)}function x(_,M,E,T,P){let U=Math.cos(_),D=Math.sin(_),V=E/M*_,W=Math.cos(V);P.x=T*(2+W)*.5*U,P.y=T*(2+W)*D*.5,P.z=T*Math.sin(V)*.5}this.setIndex(o),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Lo=class r extends nt{constructor(e=new Ws(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new ae,h=new R,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=a.normals[f],x=a.binormals[f];for(let _=0;_<=i;_++){let M=_/i*Math.PI*2,E=Math.sin(M),T=-Math.cos(M);c.x=T*g.x+E*x.x,c.y=T*g.y+E*x.y,c.z=T*g.z+E*x.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=i;g++)l.x=f/t,l.y=g/i,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=i;g++){let x=(i+1)*(f-1)+(g-1),_=(i+1)*f+(g-1),M=(i+1)*f+g,E=(i+1)*(f-1)+g;m.push(x,_,E),m.push(_,M,E)}})()})(),this.setIndex(m),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new So[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Do=class extends nt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new R,s=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),ld(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),ld(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ld(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Ex=Object.freeze({__proto__:null,BoxGeometry:lt,CapsuleGeometry:Yr,CircleGeometry:Li,ConeGeometry:Di,CylinderGeometry:rt,DodecahedronGeometry:vo,EdgesGeometry:xo,ExtrudeGeometry:Eo,IcosahedronGeometry:wo,LatheGeometry:Ao,OctahedronGeometry:Ro,PlaneGeometry:dt,PolyhedronGeometry:Ui,RingGeometry:Kr,ShapeGeometry:Co,SphereGeometry:kt,TetrahedronGeometry:Po,TorusGeometry:$r,TorusKnotGeometry:Io,TubeGeometry:Lo,WireframeGeometry:Do});var He=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ks=class extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uo=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},No=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function e0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var tr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fo=class extends tr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case bc:s=e,o=2*t-n;break;case Sc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bc:a=e,c=2*n-t;break;case Sc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,x=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,_=(-1-p)*f+(1.5+p)*v+.5*m,M=p*f-p*v;for(let E=0;E!==o;++E)s[E]=g*a[h+E]+x*a[l+E]+_*a[c+E]+M*a[u+E];return s}},Oo=class extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Bo=class extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&e0(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ro,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};tn.prototype.ValueTypeName="",tn.prototype.TimeBufferType=Float32Array,tn.prototype.ValueBufferType=Float32Array,tn.prototype.DefaultInterpolation=oo;var Si=class extends tn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool",Si.prototype.ValueBufferType=Array,Si.prototype.DefaultInterpolation=Cs,Si.prototype.InterpolantFactoryMethodLinear=void 0,Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};Ho.prototype.ValueTypeName="color";var ko=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};ko.prototype.ValueTypeName="number";var zo=class extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)jt.slerpFlat(s,0,a,l-o,a,l,c);return s}},$s=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion",$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends tn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string",Ti.prototype.ValueBufferType=Array,Ti.prototype.DefaultInterpolation=Cs,Ti.prototype.InterpolantFactoryMethodLinear=void 0,Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};Go.prototype.ValueTypeName="vector";var Vo=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fp=new Vo,Wo=class{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qs=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xc=new Ae,cd=new R,hd=new R,ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(cd),hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hd),t.updateMatrixWorld(),xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cc=class extends ea{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Ls*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ta=class extends nr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Cc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ud=new Ae,Es=new R,_c=new R,Pc=class extends ea{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Es.setFromMatrixPosition(e.matrixWorld),n.position.copy(Es),_c.copy(n.position),_c.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_c),n.updateMatrixWorld(),i.makeTranslation(-Es.x,-Es.y,-Es.z),ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud,n.coordinateSystem,n.reversedDepth)}},ci=class extends nr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Pc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ir=class extends Wr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends ea{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wx=new Ae,Ax=new Ae,Rx=new Ae;var Xo=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cx=new R,Px=new jt,Ix=new R,Lx=new R,Dx=new R;var Ux=new R,Nx=new jt,Fx=new R,Ox=new R;var Sh="\\[\\]\\.:\\/",t0=new RegExp("["+Sh+"]","g"),yc="[^"+Sh+"]",n0="[^"+Sh.replace("\\.","")+"]",i0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",yc)+/(WCOD+)?/.source.replace("WCOD",n0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc)+"$"),r0=["material","materials","bones","map"],ct=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t0,"")}static parseTrackName(e){let t=i0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);r0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=class{constructor(r,e,t){let n=t||ct.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray],ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);var dd=new Ae,ia=class{constructor(e,t,n=0,i=1/0){this.ray=new Ai(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dd),this}intersectObject(e,t=!0,n=[]){return Lc(e,this,n,t),n.sort(pd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Lc(e[i],this,n,t);return n.sort(pd),n}};function pd(r,e){return r.distance-e.distance}function Lc(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Lc(s[a],e,t,!0)}}var Hx=new ae;var kx=new R,zx=new R,Gx=new R,Vx=new R,Wx=new R,Xx=new R,jx=new R;var qx=new R;var Yx=new R,Zx=new Ae,Jx=new Ae;var Kx=new R,$x=new Re,Qx=new Re;var e_=new R,t_=new R,n_=new R;var i_=new R,r_=new Wr;var s_=new Jt;var a_=new R;function Th(r,e,t,n){let i=(function(s){switch(s){case qt:case Bc:return{byteLength:1,components:1};case is:case Hc:case Cn:return{byteLength:2,components:1};case il:case rl:return{byteLength:2,components:4};case ar:case nl:case Rn:return{byteLength:4,components:1};case kc:case zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case sl:case al:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case zt:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function a0(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},pe={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Wn={basic:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Gt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Gt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Gt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Gt([pe.points,pe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Gt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Gt([pe.common,pe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Gt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Gt([pe.sprite,pe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Gt([pe.common,pe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Gt([pe.lights,pe.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Wn.physical={uniforms:Gt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var ul={r:0,b:0,g:0},cr=new wn,o0=new Ae;function l0(r,e,t,n,i,s,a){let o=new Re(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(ul,Mh(r)),n.buffers.color.setClear(ul.r,ul.g,ul.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,x=m(f);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,g){let x=m(g);x&&(x.isCubeTexture||x.mapping===aa)?(l===void 0&&(l=new fe(new lt(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:lr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),cr.copy(g.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o0.makeRotationFromEuler(cr)),l.material.toneMapped=Ke.getTransfer(x.colorSpace)!==st,u===x&&d===x.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new fe(new dt(2,2),new Nt({name:"BackgroundMaterial",uniforms:lr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(x.colorSpace)!==st,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function c0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(g){return r.bindVertexArray(g)}function c(g){return r.deleteVertexArray(g)}function l(g){let x=[],_=[],M=[];for(let E=0;E<t;E++)x[E]=0,_[E]=0,M[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,_=g.length;x<_;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let _=s.newAttributes,M=s.enabledAttributes,E=s.attributeDivisors;_[g]=1,M[g]===0&&(r.enableVertexAttribArray(g),M[g]=1),E[g]!==x&&(r.vertexAttribDivisor(g,x),E[g]=x)}function p(){let g=s.newAttributes,x=s.enabledAttributes;for(let _=0,M=x.length;_<M;_++)x[_]!==g[_]&&(r.disableVertexAttribArray(_),x[_]=0)}function m(g,x,_,M,E,T,P){P===!0?r.vertexAttribIPointer(g,x,_,E,T):r.vertexAttribPointer(g,x,_,M,E,T)}function v(){f(),a=!0,s!==i&&(s=i,o(s.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,x,_,M,E){let T=!1,P=(function(U,D,V){let W=V.wireframe===!0,O=n[U.id];O===void 0&&(O={},n[U.id]=O);let $=O[D.id];$===void 0&&($={},O[D.id]=$);let F=$[W];return F===void 0&&(F=l(r.createVertexArray()),$[W]=F),F})(M,_,x);s!==P&&(s=P,o(s.object)),T=(function(U,D,V,W){let O=s.attributes,$=D.attributes,F=0,B=V.getAttributes();for(let k in B)if(B[k].location>=0){let X=O[k],G=$[k];if(G===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(G=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(G=U.instanceColor)),X===void 0||X.attribute!==G||G&&X.data!==G.data)return!0;F++}return s.attributesNum!==F||s.index!==W})(g,M,_,E),T&&(function(U,D,V,W){let O={},$=D.attributes,F=0,B=V.getAttributes();for(let k in B)if(B[k].location>=0){let X=$[k];X===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(X=U.instanceColor));let G={};G.attribute=X,X&&X.data&&(G.data=X.data),O[k]=G,F++}s.attributes=O,s.attributesNum=F,s.index=W})(g,M,_,E),E!==null&&e.update(E,r.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,(function(U,D,V,W){h();let O=W.attributes,$=V.getAttributes(),F=D.defaultAttributeValues;for(let B in $){let k=$[B];if(k.location>=0){let X=O[B];if(X===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),X!==void 0){let G=X.normalized,ee=X.itemSize,j=e.get(X);if(j===void 0)continue;let J=j.buffer,se=j.type,Z=j.bytesPerElement,re=se===r.INT||se===r.UNSIGNED_INT||X.gpuType===nl;if(X.isInterleavedBufferAttribute){let ne=X.data,de=ne.stride,_e=X.offset;if(ne.isInstancedInterleavedBuffer){for(let w=0;w<k.locationSize;w++)d(k.location+w,ne.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let w=0;w<k.locationSize;w++)u(k.location+w);r.bindBuffer(r.ARRAY_BUFFER,J);for(let w=0;w<k.locationSize;w++)m(k.location+w,ee/k.locationSize,se,G,de*Z,(_e+ee/k.locationSize*w)*Z,re)}else{if(X.isInstancedBufferAttribute){for(let ne=0;ne<k.locationSize;ne++)d(k.location+ne,X.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ne=0;ne<k.locationSize;ne++)u(k.location+ne);r.bindBuffer(r.ARRAY_BUFFER,J);for(let ne=0;ne<k.locationSize;ne++)m(k.location+ne,ee/k.locationSize,se,G,ee*Z,ee/k.locationSize*ne*Z,re)}}else if(F!==void 0){let G=F[B];if(G!==void 0)switch(G.length){case 2:r.vertexAttrib2fv(k.location,G);break;case 3:r.vertexAttrib3fv(k.location,G);break;case 4:r.vertexAttrib4fv(k.location,G);break;default:r.vertexAttrib1fv(k.location,G)}}}}p()})(g,x,_,M),E!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in n){let x=n[g];for(let _ in x){let M=x[_];for(let E in M)c(M[E].object),delete M[E];delete x[_]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let x=n[g.id];for(let _ in x){let M=x[_];for(let E in M)c(M[E].object),delete M[E];delete x[_]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let x in n){let _=n[x];if(_[g.id]===void 0)continue;let M=_[g.id];for(let E in M)c(M[E].object),delete M[E];delete _[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function h0(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)i(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function u0(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===zt||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==qt&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Rn&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function d0(r){let e=this,t=null,n=0,i=!1,s=!1,a=new dn,o=new Be,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=c.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,_=d;x!==m;++x,_+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(v,_),v[_+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!v)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,x=4*g,_=f.clippingState||null;c.value=_,_=l(p,u,x,d);for(let M=0;M!==x;++M)_[M]=t[M];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function p0(r){let e=new WeakMap;function t(i,s){return s===ns?i.mapping=ts:s===el&&(i.mapping=rr),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===ns||s===el){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new fo(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var mp=[.125,.215,.35,.446,.526,.582],ha=20,Eh=new ir,gp=new Re,wh=null,Ah=0,Rh=0,Ch=!1,ur=(1+Math.sqrt(5))/2,ss=1/ur,vp=[new R(-ur,ss,0),new R(ur,ss,0),new R(-ss,0,ur),new R(ss,0,ur),new R(0,ur,-ss),new R(0,ur,ss),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],f0=new R,os=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=f0}=s;wh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wh,Ah,Rh),this._renderer.xr.enabled=Ch,e.scissorTest=!1,dl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Cn,format:zt,colorSpace:ri,depthBuffer:!1},i=xp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+mp.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>a-4?m=mp[d-a+4-1]:d===0&&(m=0),l.push(m);let v=1/(p-2),f=-v,g=1+v,x=[f,f,g,f,g,g,f,f,g,g,f,g],_=6,M=6,E=3,T=2,P=1,U=new Float32Array(E*M*_),D=new Float32Array(T*M*_),V=new Float32Array(P*M*_);for(let O=0;O<_;O++){let $=O%3*2/3-1,F=O>2?0:-1,B=[$,F,0,$+2/3,F,0,$+2/3,F+1,0,$,F,0,$+2/3,F+1,0,$,F+1,0];U.set(B,E*M*O),D.set(x,T*M*O);let k=[O,O,O,O,O,O];V.set(k,P*M*O)}let W=new nt;W.setAttribute("position",new ot(U,E)),W.setAttribute("uv",new ot(D,T)),W.setAttribute("faceIndex",new ot(V,P)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(ha),h=new R(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:ha,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new fe(this._lodPlanes[0],e);this._renderer.compile(t,Eh)}_sceneToCubeUV(e,t,n,i,s){let a=new At(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(gp),l.toneMapping=An,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new tt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),p=new fe(new lt,d),m=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,m=!0):(d.color.copy(gp),m=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):g===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let x=this._cubeSize;dl(i,g*x,f>2?x:0,x,x),l.setRenderTarget(i),m&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ts||e.mapping===rr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_p());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;dl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Eh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=vp[(i-s-1)%vp.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new fe(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,v=isFinite(s)?1+Math.floor(3*m):ha;v>ha&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let M=0;M<ha;++M){let E=M/m,T=Math.exp(-E*E/2);f.push(T),M===0?g+=T:M<v&&(g+=2*T)}for(let M=0;M<f.length;M++)f[M]=f[M]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let _=this._sizeLods[i];dl(t,3*_*(i>x-4?i-x+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(h,Eh)}};function xp(r,e,t){let n=new rn(r,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function _p(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function yp(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Hh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function m0(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===ns||s===el,o=s===ts||s===rr;if(a||o){let c=e.get(i),l=c!==void 0?c.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new os(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),c.texture;if(c!==void 0)return c.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new os(r)),c=a?t.fromEquirectangular(i):t.fromCubemap(i),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),i.addEventListener("dispose",n),c.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function g0(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function v0(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let x=v[f+0],_=v[f+1],M=v[f+2];l.push(x,_,_,M,M,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let x=f+0,_=f+1,M=f+2;l.push(x,_,_,M,M,x)}}}let p=new(yh(l)?Ki:Ji)(l,1);p.version=d;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function x0(r,e,t){let n,i,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(n,c,i,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(n,c,i,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,i,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,i,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function _0(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function y0(r,e,t){let n=new WeakMap,i=new Ze;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let U=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let _=a.attributes.position.count*x,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*M*4*h),T=new Us(E,_,M,h);T.type=Rn,T.needsUpdate=!0;let P=4*x;for(let D=0;D<h;D++){let V=v[D],W=f[D],O=g[D],$=_*M*4*D;for(let F=0;F<V.count;F++){let B=F*P;d===!0&&(i.fromBufferAttribute(V,F),E[$+B+0]=i.x,E[$+B+1]=i.y,E[$+B+2]=i.z,E[$+B+3]=0),p===!0&&(i.fromBufferAttribute(W,F),E[$+B+4]=i.x,E[$+B+5]=i.y,E[$+B+6]=i.z,E[$+B+7]=0),m===!0&&(i.fromBufferAttribute(O,F),E[$+B+8]=i.x,E[$+B+9]=i.y,E[$+B+10]=i.z,E[$+B+11]=O.itemSize===4?i.w:1)}}u={count:h,texture:T,size:new ae(_,M)},n.set(a,u),a.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function M0(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Hp=new Xt,Mp=new Qi(1,1),kp=new Us,zp=new uo,Gp=new Fs,bp=[],Sp=[],Tp=new Float32Array(16),Ep=new Float32Array(9),wp=new Float32Array(4);function ls(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=bp[i];if(s===void 0&&(s=new Float32Array(i),bp[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Rt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Ct(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ml(r,e){let t=Sp[e];t===void 0&&(t=new Int32Array(e),Sp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function b0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function S0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;r.uniform2fv(this.addr,e),Ct(t,e)}}function T0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;r.uniform3fv(this.addr,e),Ct(t,e)}}function E0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;r.uniform4fv(this.addr,e),Ct(t,e)}}function w0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;wp.set(n),r.uniformMatrix2fv(this.addr,!1,wp),Ct(t,n)}}function A0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Ep.set(n),r.uniformMatrix3fv(this.addr,!1,Ep),Ct(t,n)}}function R0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Tp.set(n),r.uniformMatrix4fv(this.addr,!1,Tp),Ct(t,n)}}function C0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function P0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;r.uniform2iv(this.addr,e),Ct(t,e)}}function I0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;r.uniform3iv(this.addr,e),Ct(t,e)}}function L0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;r.uniform4iv(this.addr,e),Ct(t,e)}}function D0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function U0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;r.uniform2uiv(this.addr,e),Ct(t,e)}}function N0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;r.uniform3uiv(this.addr,e),Ct(t,e)}}function F0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;r.uniform4uiv(this.addr,e),Ct(t,e)}}function O0(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Mp.compareFunction=xh,s=Mp):s=Hp,t.setTexture2D(e||s,i)}function B0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||zp,i)}function H0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gp,i)}function k0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||kp,i)}function z0(r,e){r.uniform1fv(this.addr,e)}function G0(r,e){let t=ls(e,this.size,2);r.uniform2fv(this.addr,t)}function V0(r,e){let t=ls(e,this.size,3);r.uniform3fv(this.addr,t)}function W0(r,e){let t=ls(e,this.size,4);r.uniform4fv(this.addr,t)}function X0(r,e){let t=ls(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function j0(r,e){let t=ls(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function q0(r,e){let t=ls(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Y0(r,e){r.uniform1iv(this.addr,e)}function Z0(r,e){r.uniform2iv(this.addr,e)}function J0(r,e){r.uniform3iv(this.addr,e)}function K0(r,e){r.uniform4iv(this.addr,e)}function $0(r,e){r.uniform1uiv(this.addr,e)}function Q0(r,e){r.uniform2uiv(this.addr,e)}function eg(r,e){r.uniform3uiv(this.addr,e)}function tg(r,e){r.uniform4uiv(this.addr,e)}function ng(r,e,t){let n=this.cache,i=e.length,s=ml(t,i);Rt(n,s)||(r.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Hp,s[a])}function ig(r,e,t){let n=this.cache,i=e.length,s=ml(t,i);Rt(n,s)||(r.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||zp,s[a])}function rg(r,e,t){let n=this.cache,i=e.length,s=ml(t,i);Rt(n,s)||(r.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Gp,s[a])}function sg(r,e,t){let n=this.cache,i=e.length,s=ml(t,i);Rt(n,s)||(r.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||kp,s[a])}var Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return b0;case 35664:return S0;case 35665:return T0;case 35666:return E0;case 35674:return w0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return P0;case 35668:case 35672:return I0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return U0;case 36295:return N0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return k0}})(t.type)}},Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return z0;case 35664:return G0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return j0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return K0;case 5125:return $0;case 36294:return Q0;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return sg}})(t.type)}},Dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function Ap(r,e){r.seq.push(e),r.map[e.id]=e}function ag(r,e,t){let n=r.name,i=n.length;for(Ph.lastIndex=0;;){let s=Ph.exec(n),a=Ph.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){Ap(t,l===void 0?new Ih(o,r,e):new Lh(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Dh(o),Ap(t,h)),t=h}}}var as=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);ag(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Rp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var og=0,Cp=new Be;function Pp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function lg(r,e){let t=(function(n){Ke._getMatrix(Cp,Ke.workingColorSpace,n);let i=`mat3( ${Cp.elements.map(s=>s.toFixed(4))} )`;switch(Ke.getTransfer(n)){case Ps:return[i,"LinearTransferOETF"];case st:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cg(r,e){let t;switch(e){case Hd:t="Linear";break;case kd:t="Reinhard";break;case zd:t="Cineon";break;case Gd:t="ACESFilmic";break;case Wd:t="AgX";break;case Xd:t="Neutral";break;case Vd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new R;function hg(){return Ke.getLuminanceCoefficients(pl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${pl.x.toFixed(4)}, ${pl.y.toFixed(4)}, ${pl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ua(r){return r!==""}function Ip(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(r){return r.replace(ug,pg)}var dg=new Map;function pg(r,e){let t=Fe[e];if(t===void 0){let n=dg.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Uh(t)}var fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(r){return r.replace(fg,mg)}function mg(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Up(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gg(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(W){let O="SHADOWMAP_TYPE_BASIC";return W.shadowMapType===Uc?O="SHADOWMAP_TYPE_PCF":W.shadowMapType===jo?O="SHADOWMAP_TYPE_PCF_SOFT":W.shadowMapType===Gn&&(O="SHADOWMAP_TYPE_VSM"),O})(t),l=(function(W){let O="ENVMAP_TYPE_CUBE";if(W.envMap)switch(W.envMapMode){case ts:case rr:O="ENVMAP_TYPE_CUBE";break;case aa:O="ENVMAP_TYPE_CUBE_UV"}return O})(t),h=(function(W){let O="ENVMAP_MODE_REFLECTION";return W.envMap&&W.envMapMode===rr&&(O="ENVMAP_MODE_REFRACTION"),O})(t),u=(function(W){let O="ENVMAP_BLENDING_NONE";if(W.envMap)switch(W.combine){case Fd:O="ENVMAP_BLENDING_MULTIPLY";break;case Od:O="ENVMAP_BLENDING_MIX";break;case Bd:O="ENVMAP_BLENDING_ADD"}return O})(t),d=(function(W){let O=W.envMapCubeUVHeight;if(O===null)return null;let $=Math.log2(O)-2,F=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:F,maxMip:$}})(t),p=(function(W){return[W.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",W.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)})(t),m=(function(W){let O=[];for(let $ in W){let F=W[$];F!==!1&&O.push("#define "+$+" "+F)}return O.join(`
`)})(s),v=i.createProgram(),f,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ua).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ua).join(`
`),g.length>0&&(g+=`
`)):(f=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),g=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?Fe.tonemapping_pars_fragment:"",t.toneMapping!==An?cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,lg("linearToOutputTexel",t.outputColorSpace),hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),a=Uh(a),a=Ip(a,t),a=Lp(a,t),o=Uh(o),o=Ip(o,t),o=Lp(o,t),a=Dp(a),o=Dp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+f+a,M=x+g+o,E=Rp(i,i.VERTEX_SHADER,_),T=Rp(i,i.FRAGMENT_SHADER,M);function P(W){if(r.debug.checkShaderErrors){let O=i.getProgramInfoLog(v)||"",$=i.getShaderInfoLog(E)||"",F=i.getShaderInfoLog(T)||"",B=O.trim(),k=$.trim(),X=F.trim(),G=!0,ee=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,E,T);else{let j=Pp(i,E,"vertex"),J=Pp(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+B+`
`+j+`
`+J)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):k!==""&&X!==""||(ee=!1);ee&&(W.diagnostics={runnable:G,programLog:B,vertexShader:{log:k,prefix:f},fragmentShader:{log:X,prefix:g}})}i.deleteShader(E),i.deleteShader(T),U=new as(i,v),D=(function(O,$){let F={},B=O.getProgramParameter($,O.ACTIVE_ATTRIBUTES);for(let k=0;k<B;k++){let X=O.getActiveAttrib($,k),G=X.name,ee=1;X.type===O.FLOAT_MAT2&&(ee=2),X.type===O.FLOAT_MAT3&&(ee=3),X.type===O.FLOAT_MAT4&&(ee=4),F[G]={type:X.type,location:O.getAttribLocation($,G),locationSize:ee}}return F})(i,v)}let U,D;i.attachShader(v,E),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),this.getUniforms=function(){return U===void 0&&P(this),U},this.getAttributes=function(){return D===void 0&&P(this),D};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=i.getProgramParameter(v,37297)),V},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=og++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}var vg=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fh(e),t.set(e,n)),n}},Fh=class{constructor(e){this.id=vg++,this.code=e,this.usedTimes=0}};function xg(r,e,t,n,i,s,a){let o=new Vr,c=new Nh,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,x,_,M){let E=_.fog,T=M.geometry,P=f.isMeshStandardMaterial?_.environment:null,U=(f.isMeshStandardMaterial?t:e).get(f.envMap||P),D=U&&U.mapping===aa?U.image.height:null,V=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let W=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,O=W!==void 0?W.length:0,$,F,B,k,X=0;if(T.morphAttributes.position!==void 0&&(X=1),T.morphAttributes.normal!==void 0&&(X=2),T.morphAttributes.color!==void 0&&(X=3),V){let Ot=Wn[V];$=Ot.vertexShader,F=Ot.fragmentShader}else $=f.vertexShader,F=f.fragmentShader,c.update(f),B=c.getVertexShaderID(f),k=c.getFragmentShaderID(f);let G=r.getRenderTarget(),ee=r.state.buffers.depth.getReversed(),j=M.isInstancedMesh===!0,J=M.isBatchedMesh===!0,se=!!f.map,Z=!!f.matcap,re=!!U,ne=!!f.aoMap,de=!!f.lightMap,_e=!!f.bumpMap,w=!!f.normalMap,S=!!f.displacementMap,z=!!f.emissiveMap,L=!!f.metalnessMap,b=!!f.roughnessMap,A=f.anisotropy>0,N=f.clearcoat>0,I=f.dispersion>0,te=f.iridescence>0,q=f.sheen>0,Y=f.transmission>0,he=A&&!!f.anisotropyMap,me=N&&!!f.clearcoatMap,ce=N&&!!f.clearcoatNormalMap,xe=N&&!!f.clearcoatRoughnessMap,Me=te&&!!f.iridescenceMap,Te=te&&!!f.iridescenceThicknessMap,Ue=q&&!!f.sheenColorMap,$e=q&&!!f.sheenRoughnessMap,Qe=!!f.specularMap,ge=!!f.specularColorMap,Ce=!!f.specularIntensityMap,We=Y&&!!f.transmissionMap,Ft=Y&&!!f.thicknessMap,be=!!f.gradientMap,et=!!f.alphaMap,je=f.alphaTest>0,vn=!!f.alphaHash,Yn=!!f.extensions,H=An;f.toneMapped&&(G!==null&&G.isXRRenderTarget!==!0||(H=r.toneMapping));let Pt={shaderID:V,shaderType:f.type,shaderName:f.name,vertexShader:$,fragmentShader:F,defines:f.defines,customVertexShaderID:B,customFragmentShaderID:k,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:J,batchingColor:J&&M._colorsTexture!==null,instancing:j,instancingColor:j&&M.instanceColor!==null,instancingMorph:j&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?r.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ri,alphaToCoverage:!!f.alphaToCoverage,map:se,matcap:Z,envMap:re,envMapMode:re&&U.mapping,envMapCubeUVHeight:D,aoMap:ne,lightMap:de,bumpMap:_e,normalMap:w,displacementMap:d&&S,emissiveMap:z,normalMapObjectSpace:w&&f.normalMapType===$d,normalMapTangentSpace:w&&f.normalMapType===Kd,metalnessMap:L,roughnessMap:b,anisotropy:A,anisotropyMap:he,clearcoat:N,clearcoatMap:me,clearcoatNormalMap:ce,clearcoatRoughnessMap:xe,dispersion:I,iridescence:te,iridescenceMap:Me,iridescenceThicknessMap:Te,sheen:q,sheenColorMap:Ue,sheenRoughnessMap:$e,specularMap:Qe,specularColorMap:ge,specularIntensityMap:Ce,transmission:Y,transmissionMap:We,thicknessMap:Ft,gradientMap:be,opaque:f.transparent===!1&&f.blending===ra&&f.alphaToCoverage===!1,alphaMap:et,alphaTest:je,alphaHash:vn,combine:f.combine,mapUv:se&&v(f.map.channel),aoMapUv:ne&&v(f.aoMap.channel),lightMapUv:de&&v(f.lightMap.channel),bumpMapUv:_e&&v(f.bumpMap.channel),normalMapUv:w&&v(f.normalMap.channel),displacementMapUv:S&&v(f.displacementMap.channel),emissiveMapUv:z&&v(f.emissiveMap.channel),metalnessMapUv:L&&v(f.metalnessMap.channel),roughnessMapUv:b&&v(f.roughnessMap.channel),anisotropyMapUv:he&&v(f.anisotropyMap.channel),clearcoatMapUv:me&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:$e&&v(f.sheenRoughnessMap.channel),specularMapUv:Qe&&v(f.specularMap.channel),specularColorMapUv:ge&&v(f.specularColorMap.channel),specularIntensityMapUv:Ce&&v(f.specularIntensityMap.channel),transmissionMapUv:We&&v(f.transmissionMap.channel),thicknessMapUv:Ft&&v(f.thicknessMap.channel),alphaMapUv:et&&v(f.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(w||A),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!T.attributes.uv&&(se||et),fog:!!E,useFog:f.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:M.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:X,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:H,decodeVideoTexture:se&&f.map.isVideoTexture===!0&&Ke.getTransfer(f.map.colorSpace)===st,decodeVideoTextureEmissive:z&&f.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(f.emissiveMap.colorSpace)===st,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===pt,flipSided:f.side===an,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Yn&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yn&&f.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)g.push(x),g.push(f.defines[x]);return f.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(g,f),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,f),g.push(r.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],x;if(g){let _=Wn[g];x=cp.clone(_.uniforms)}else x=f.uniforms;return x},acquireProgram:function(f,g){let x;for(let _=0,M=h.length;_<M;_++){let E=h[_];if(E.cacheKey===g){x=E,++x.usedTimes;break}}return x===void 0&&(x=new gg(r,g,f,s),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes===0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function _g(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function yg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Np(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Fp(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||yg),n.length>1&&n.sort(o||Np),i.length>1&&i.sort(o||Np)}}}function Mg(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Fp,r.set(e,[i])):t>=n.length?(i=new Fp,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function bg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Re};break;case"SpotLight":t={position:new R,direction:new R,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new R,halfWidth:new R,halfHeight:new R}}return r[e.id]=t,t}}}var Sg=0;function Tg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Eg(r){let e=new bg,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new R);let i=new R,s=new Ae,a=new Ae;return{setup:function(o){let c=0,l=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,x=0,_=0,M=0,E=0;o.sort(Tg);for(let P=0,U=o.length;P<U;P++){let D=o[P],V=D.color,W=D.intensity,O=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=V.r*W,l+=V.g*W,h+=V.b*W;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],W);E++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,k=t.get(D);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=$,n.directionalShadowMatrix[u]=D.shadow.matrix,f++}n.directional[u]=F,u++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(V).multiplyScalar(W),F.distance=O,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[p]=F;let B=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,B.updateMatrices(D),D.castShadow&&M++),n.spotLightMatrix[p]=B.matrix,D.castShadow){let k=t.get(D);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.spotShadow[p]=k,n.spotShadowMap[p]=$,x++}p++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(V).multiplyScalar(W),F.halfWidth.set(.5*D.width,0,0),F.halfHeight.set(0,.5*D.height,0),n.rectArea[m]=F,m++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let B=D.shadow,k=t.get(D);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,n.pointShadow[d]=k,n.pointShadowMap[d]=$,n.pointShadowMatrix[d]=D.shadow.matrix,g++}n.point[d]=F,d++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(W),F.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[v]=F,v++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let T=n.hash;T.directionalLength===u&&T.pointLength===d&&T.spotLength===p&&T.rectAreaLength===m&&T.hemiLength===v&&T.numDirectionalShadows===f&&T.numPointShadows===g&&T.numSpotShadows===x&&T.numSpotMaps===_&&T.numLightProbes===E||(n.directional.length=u,n.spot.length=p,n.rectArea.length=m,n.point.length=d,n.hemi.length=v,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+_-M,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,T.directionalLength=u,T.pointLength=d,T.spotLength=p,T.rectAreaLength=m,T.hemiLength=v,T.numDirectionalShadows=f,T.numPointShadows=g,T.numSpotShadows=x,T.numSpotMaps=_,T.numLightProbes=E,n.version=Sg++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let x=n.directional[l];x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),l++}else if(g.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),p++}}},state:n}}function Op(r){let e=new Eg(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function wg(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Op(r),e.set(t,[s])):n>=i.length?(s=new Op(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function Ag(r,e,t){let n=new Pi,i=new ae,s=new ae,a=new Ze,o=new Uo({depthPacking:Jd}),c=new No,l={},h=t.maxTextureSize,u={[Qr]:an,[an]:Qr,[pt]:pt},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new nt;m.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fe(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let g=this.type;function x(T,P){let U=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new rn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(P,null,U,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(P,null,U,p,v,null)}function _(T,P,U,D){let V=null,W=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(W!==void 0)V=W;else if(V=U.isPointLight===!0?c:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let O=V.uuid,$=P.uuid,F=l[O];F===void 0&&(F={},l[O]=F);let B=F[$];B===void 0&&(B=V.clone(),F[$]=B,P.addEventListener("dispose",E)),V=B}return V.visible=P.visible,V.wireframe=P.wireframe,V.side=D===Gn?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],V.alphaMap=P.alphaMap,V.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,V.map=P.map,V.clipShadows=P.clipShadows,V.clippingPlanes=P.clippingPlanes,V.clipIntersection=P.clipIntersection,V.displacementMap=P.displacementMap,V.displacementScale=P.displacementScale,V.displacementBias=P.displacementBias,V.wireframeLinewidth=P.wireframeLinewidth,V.linewidth=P.linewidth,U.isPointLight===!0&&V.isMeshDistanceMaterial===!0&&(r.properties.get(V).light=U),V}function M(T,P,U,D,V){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&V===Gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let O=e.update(T),$=T.material;if(Array.isArray($)){let F=O.groups;for(let B=0,k=F.length;B<k;B++){let X=F[B],G=$[X.materialIndex];if(G&&G.visible){let ee=_(T,G,D,V);T.onBeforeShadow(r,T,P,U,O,ee,X),r.renderBufferDirect(U,null,O,ee,T,X),T.onAfterShadow(r,T,P,U,O,ee,X)}}}else if($.visible){let F=_(T,$,D,V);T.onBeforeShadow(r,T,P,U,O,F,null),r.renderBufferDirect(U,null,O,F,T,null),T.onAfterShadow(r,T,P,U,O,F,null)}}let W=T.children;for(let O=0,$=W.length;O<$;O++)M(W[O],P,U,D,V)}function E(T){T.target.removeEventListener("dispose",E);for(let P in l){let U=l[P],D=T.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}this.render=function(T,P,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;let D=r.getRenderTarget(),V=r.getActiveCubeFace(),W=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Vn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let $=g!==Gn&&this.type===Gn,F=g===Gn&&this.type!==Gn;for(let B=0,k=T.length;B<k;B++){let X=T[B],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ee=G.getFrameExtents();if(i.multiply(ee),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ee.x),i.x=s.x*ee.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ee.y),i.y=s.y*ee.y,G.mapSize.y=s.y)),G.map===null||$===!0||F===!0){let J=this.type!==Gn?{minFilter:nn,magFilter:nn}:{};G.map!==null&&G.map.dispose(),G.map=new rn(i.x,i.y,J),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();let j=G.getViewportCount();for(let J=0;J<j;J++){let se=G.getViewport(J);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),O.viewport(a),G.updateMatrices(X,J),n=G.getFrustum(),M(P,U,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===Gn&&x(G,U),G.needsUpdate=!1}g=this.type,f.needsUpdate=!1,r.setRenderTarget(D,V,W)}}var Rg={[qo]:Yo,[Zo]:$o,[Jo]:Qo,[sa]:Ko,[Yo]:qo,[$o]:Zo,[Qo]:Jo,[Ko]:sa};function Cg(r,e){let t=new function(){let b=!1,A=new Ze,N=null,I=new Ze(0,0,0,0);return{setMask:function(te){N===te||b||(r.colorMask(te,te,te,te),N=te)},setLocked:function(te){b=te},setClear:function(te,q,Y,he,me){me===!0&&(te*=he,q*=he,Y*=he),A.set(te,q,Y,he),I.equals(A)===!1&&(r.clearColor(te,q,Y,he),I.copy(A))},reset:function(){b=!1,N=null,I.set(-1,0,0,0)}}},n=new function(){let b=!1,A=!1,N=null,I=null,te=null;return{setReversed:function(q){if(A!==q){let Y=e.get("EXT_clip_control");q?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),A=q;let he=te;te=null,this.setClear(he)}},getReversed:function(){return A},setTest:function(q){q?re(r.DEPTH_TEST):ne(r.DEPTH_TEST)},setMask:function(q){N===q||b||(r.depthMask(q),N=q)},setFunc:function(q){if(A&&(q=Rg[q]),I!==q){switch(q){case qo:r.depthFunc(r.NEVER);break;case Yo:r.depthFunc(r.ALWAYS);break;case Zo:r.depthFunc(r.LESS);break;case sa:r.depthFunc(r.LEQUAL);break;case Jo:r.depthFunc(r.EQUAL);break;case Ko:r.depthFunc(r.GEQUAL);break;case $o:r.depthFunc(r.GREATER);break;case Qo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}I=q}},setLocked:function(q){b=q},setClear:function(q){te!==q&&(A&&(q=1-q),r.clearDepth(q),te=q)},reset:function(){b=!1,N=null,I=null,te=null,A=!1}}},i=new function(){let b=!1,A=null,N=null,I=null,te=null,q=null,Y=null,he=null,me=null;return{setTest:function(ce){b||(ce?re(r.STENCIL_TEST):ne(r.STENCIL_TEST))},setMask:function(ce){A===ce||b||(r.stencilMask(ce),A=ce)},setFunc:function(ce,xe,Me){N===ce&&I===xe&&te===Me||(r.stencilFunc(ce,xe,Me),N=ce,I=xe,te=Me)},setOp:function(ce,xe,Me){q===ce&&Y===xe&&he===Me||(r.stencilOp(ce,xe,Me),q=ce,Y=xe,he=Me)},setLocked:function(ce){b=ce},setClear:function(ce){me!==ce&&(r.clearStencil(ce),me=ce)},reset:function(){b=!1,A=null,N=null,I=null,te=null,q=null,Y=null,he=null,me=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,x=null,_=null,M=new Re(0,0,0),E=0,T=!1,P=null,U=null,D=null,V=null,W=null,O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,F=0,B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),$=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),$=F>=2);let k=null,X={},G=r.getParameter(r.SCISSOR_BOX),ee=r.getParameter(r.VIEWPORT),j=new Ze().fromArray(G),J=new Ze().fromArray(ee);function se(b,A,N,I){let te=new Uint8Array(4),q=r.createTexture();r.bindTexture(b,q),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Y=0;Y<N;Y++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(A,0,r.RGBA,1,1,I,0,r.RGBA,r.UNSIGNED_BYTE,te):r.texImage2D(A+Y,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,te);return q}let Z={};function re(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function ne(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}Z[r.TEXTURE_2D]=se(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),re(r.DEPTH_TEST),n.setFunc(sa),S(!1),z(Dc),re(r.CULL_FACE),w(Vn);let de={[es]:r.FUNC_ADD,[vd]:r.FUNC_SUBTRACT,[xd]:r.FUNC_REVERSE_SUBTRACT};de[_d]=r.MIN,de[yd]=r.MAX;let _e={[Md]:r.ZERO,[bd]:r.ONE,[Sd]:r.SRC_COLOR,[Ed]:r.SRC_ALPHA,[Id]:r.SRC_ALPHA_SATURATE,[Cd]:r.DST_COLOR,[Ad]:r.DST_ALPHA,[Td]:r.ONE_MINUS_SRC_COLOR,[wd]:r.ONE_MINUS_SRC_ALPHA,[Pd]:r.ONE_MINUS_DST_COLOR,[Rd]:r.ONE_MINUS_DST_ALPHA,[Ld]:r.CONSTANT_COLOR,[Dd]:r.ONE_MINUS_CONSTANT_COLOR,[Ud]:r.CONSTANT_ALPHA,[Nd]:r.ONE_MINUS_CONSTANT_ALPHA};function w(b,A,N,I,te,q,Y,he,me,ce){if(b!==Vn){if(d===!1&&(re(r.BLEND),d=!0),b===gd)te=te||A,q=q||N,Y=Y||I,A===m&&te===g||(r.blendEquationSeparate(de[A],de[te]),m=A,g=te),N===v&&I===f&&q===x&&Y===_||(r.blendFuncSeparate(_e[N],_e[I],_e[q],_e[Y]),v=N,f=I,x=q,_=Y),he.equals(M)!==!1&&me===E||(r.blendColor(he.r,he.g,he.b,me),M.copy(he),E=me),p=b,T=!1;else if(b!==p||ce!==T){if(m===es&&g===es||(r.blendEquation(r.FUNC_ADD),m=es,g=es),ce)switch(b){case ra:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hi:r.blendFunc(r.ONE,r.ONE);break;case Nc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case ra:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}v=null,f=null,x=null,_=null,M.set(0,0,0),E=0,p=b,T=ce}}else d===!0&&(ne(r.BLEND),d=!1)}function S(b){P!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),P=b)}function z(b){b!==fd?(re(r.CULL_FACE),b!==U&&(b===Dc?r.cullFace(r.BACK):b===md?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ne(r.CULL_FACE),U=b}function L(b,A,N){b?(re(r.POLYGON_OFFSET_FILL),V===A&&W===N||(r.polygonOffset(A,N),V=A,W=N)):ne(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:re,disable:ne,bindFramebuffer:function(b,A){return c[b]!==A&&(r.bindFramebuffer(b,A),c[b]=A,b===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=A),b===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(b,A){let N=h,I=!1;if(b){N=l.get(A),N===void 0&&(N=[],l.set(A,N));let te=b.textures;if(N.length!==te.length||N[0]!==r.COLOR_ATTACHMENT0){for(let q=0,Y=te.length;q<Y;q++)N[q]=r.COLOR_ATTACHMENT0+q;N.length=te.length,I=!0}}else N[0]!==r.BACK&&(N[0]=r.BACK,I=!0);I&&r.drawBuffers(N)},useProgram:function(b){return u!==b&&(r.useProgram(b),u=b,!0)},setBlending:w,setMaterial:function(b,A){b.side===pt?ne(r.CULL_FACE):re(r.CULL_FACE);let N=b.side===an;A&&(N=!N),S(N),b.blending===ra&&b.transparent===!1?w(Vn):w(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),t.setMask(b.colorWrite);let I=b.stencilWrite;i.setTest(I),I&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),L(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):ne(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:z,setLineWidth:function(b){b!==D&&($&&r.lineWidth(b),D=b)},setPolygonOffset:L,setScissorTest:function(b){b?re(r.SCISSOR_TEST):ne(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+O-1),k!==b&&(r.activeTexture(b),k=b)},bindTexture:function(b,A,N){N===void 0&&(N=k===null?r.TEXTURE0+O-1:k);let I=X[N];I===void 0&&(I={type:void 0,texture:void 0},X[N]=I),I.type===b&&I.texture===A||(k!==N&&(r.activeTexture(N),k=N),r.bindTexture(b,A||Z[b]),I.type=b,I.texture=A)},unbindTexture:function(){let b=X[k];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,A){let N=a.get(A);N===void 0&&(N=new WeakMap,a.set(A,N));let I=N.get(b);I===void 0&&(I=r.getUniformBlockIndex(A,b.name),N.set(b,I))},uniformBlockBinding:function(b,A){let N=a.get(A).get(b);s.get(A)!==N&&(r.uniformBlockBinding(A,N,b.__bindingPointIndex),s.set(A,N))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){j.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),j.copy(b))},viewport:function(b){J.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),J.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},k=null,X={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,x=null,_=null,M=new Re(0,0,0),E=0,T=!1,P=null,U=null,D=null,V=null,W=null,j.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Pg(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,S){return p?new OffscreenCanvas(w,S):Ds("canvas")}function v(w,S,z){let L=1,b=_e(w);if((b.width>z||b.height>z)&&(L=z/Math.max(b.width,b.height)),L<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let A=Math.floor(L*b.width),N=Math.floor(L*b.height);u===void 0&&(u=m(A,N));let I=S?m(A,N):u;return I.width=A,I.height=N,I.getContext("2d").drawImage(w,0,0,A,N),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+A+"x"+N+")."),I}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),w}return w}function f(w){return w.generateMipmaps}function g(w){r.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(w,S,z,L,b=!1){if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let A=S;if(S===r.RED&&(z===r.FLOAT&&(A=r.R32F),z===r.HALF_FLOAT&&(A=r.R16F),z===r.UNSIGNED_BYTE&&(A=r.R8)),S===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(A=r.R8UI),z===r.UNSIGNED_SHORT&&(A=r.R16UI),z===r.UNSIGNED_INT&&(A=r.R32UI),z===r.BYTE&&(A=r.R8I),z===r.SHORT&&(A=r.R16I),z===r.INT&&(A=r.R32I)),S===r.RG&&(z===r.FLOAT&&(A=r.RG32F),z===r.HALF_FLOAT&&(A=r.RG16F),z===r.UNSIGNED_BYTE&&(A=r.RG8)),S===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(A=r.RG8UI),z===r.UNSIGNED_SHORT&&(A=r.RG16UI),z===r.UNSIGNED_INT&&(A=r.RG32UI),z===r.BYTE&&(A=r.RG8I),z===r.SHORT&&(A=r.RG16I),z===r.INT&&(A=r.RG32I)),S===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(A=r.RGB8UI),z===r.UNSIGNED_SHORT&&(A=r.RGB16UI),z===r.UNSIGNED_INT&&(A=r.RGB32UI),z===r.BYTE&&(A=r.RGB8I),z===r.SHORT&&(A=r.RGB16I),z===r.INT&&(A=r.RGB32I)),S===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(A=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(A=r.RGBA16UI),z===r.UNSIGNED_INT&&(A=r.RGBA32UI),z===r.BYTE&&(A=r.RGBA8I),z===r.SHORT&&(A=r.RGBA16I),z===r.INT&&(A=r.RGBA32I)),S===r.RGB&&(z===r.UNSIGNED_INT_5_9_9_9_REV&&(A=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&(A=r.R11F_G11F_B10F)),S===r.RGBA){let N=b?Ps:Ke.getTransfer(L);z===r.FLOAT&&(A=r.RGBA32F),z===r.HALF_FLOAT&&(A=r.RGBA16F),z===r.UNSIGNED_BYTE&&(A=N===st?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(A=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(A=r.RGB5_A1)}return A!==r.R16F&&A!==r.R32F&&A!==r.RG16F&&A!==r.RG32F&&A!==r.RGBA16F&&A!==r.RGBA32F||e.get("EXT_color_buffer_float"),A}function M(w,S){let z;return w?S===null||S===ar||S===rs?z=r.DEPTH24_STENCIL8:S===Rn?z=r.DEPTH32F_STENCIL8:S===is&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ar||S===rs?z=r.DEPTH_COMPONENT24:S===Rn?z=r.DEPTH_COMPONENT32F:S===is&&(z=r.DEPTH_COMPONENT16),z}function E(w,S){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==nn&&w.minFilter!==Lt?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){let S=w.target;S.removeEventListener("dispose",T),(function(z){let L=n.get(z);if(L.__webglInit===void 0)return;let b=z.source,A=d.get(b);if(A){let N=A[L.__cacheKey];N.usedTimes--,N.usedTimes===0&&U(z),Object.keys(A).length===0&&d.delete(b)}n.remove(z)})(S),S.isVideoTexture&&h.delete(S)}function P(w){let S=w.target;S.removeEventListener("dispose",P),(function(z){let L=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(L.__webglFramebuffer[A]))for(let N=0;N<L.__webglFramebuffer[A].length;N++)r.deleteFramebuffer(L.__webglFramebuffer[A][N]);else r.deleteFramebuffer(L.__webglFramebuffer[A]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[A])}else{if(Array.isArray(L.__webglFramebuffer))for(let A=0;A<L.__webglFramebuffer.length;A++)r.deleteFramebuffer(L.__webglFramebuffer[A]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let A=0;A<L.__webglColorRenderbuffer.length;A++)L.__webglColorRenderbuffer[A]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[A]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let b=z.textures;for(let A=0,N=b.length;A<N;A++){let I=n.get(b[A]);I.__webglTexture&&(r.deleteTexture(I.__webglTexture),a.memory.textures--),n.remove(b[A])}n.remove(z)})(S)}function U(w){let S=n.get(w);r.deleteTexture(S.__webglTexture);let z=w.source;delete d.get(z)[S.__cacheKey],a.memory.textures--}let D=0;function V(w,S){let z=n.get(w);if(w.isVideoTexture&&(function(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let L=w.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void X(z,w,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+S)}let W={[Ei]:r.REPEAT,[wi]:r.CLAMP_TO_EDGE,[ao]:r.MIRRORED_REPEAT},O={[nn]:r.NEAREST,[jd]:r.NEAREST_MIPMAP_NEAREST,[oa]:r.NEAREST_MIPMAP_LINEAR,[Lt]:r.LINEAR,[tl]:r.LINEAR_MIPMAP_NEAREST,[sr]:r.LINEAR_MIPMAP_LINEAR},$={[Qd]:r.NEVER,[sp]:r.ALWAYS,[ep]:r.LESS,[xh]:r.LEQUAL,[tp]:r.EQUAL,[rp]:r.GEQUAL,[np]:r.GREATER,[ip]:r.NOTEQUAL};function F(w,S){if(S.type!==Rn||e.has("OES_texture_float_linear")!==!1||S.magFilter!==Lt&&S.magFilter!==tl&&S.magFilter!==oa&&S.magFilter!==sr&&S.minFilter!==Lt&&S.minFilter!==tl&&S.minFilter!==oa&&S.minFilter!==sr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,W[S.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,W[S.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,W[S.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,O[S.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,O[S.minFilter]),S.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,$[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==oa&&S.minFilter!==sr||S.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function B(w,S){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));let L=S.source,b=d.get(L);b===void 0&&(b={},d.set(L,b));let A=(function(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()})(S);if(A!==w.__cacheKey){b[A]===void 0&&(b[A]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),b[A].usedTimes++;let N=b[w.__cacheKey];N!==void 0&&(b[w.__cacheKey].usedTimes--,N.usedTimes===0&&U(S)),w.__cacheKey=A,w.__webglTexture=b[A].texture}return z}function k(w,S,z){return Math.floor(Math.floor(w/z)/S)}function X(w,S,z){let L=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(L=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(L=r.TEXTURE_3D);let b=B(w,S),A=S.source;t.bindTexture(L,w.__webglTexture,r.TEXTURE0+z);let N=n.get(A);if(A.version!==N.__version||b===!0){t.activeTexture(r.TEXTURE0+z);let I=Ke.getPrimaries(Ke.workingColorSpace),te=S.colorSpace===or?null:Ke.getPrimaries(S.colorSpace),q=S.colorSpace===or||I===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let Y=v(S.image,!1,i.maxTextureSize);Y=de(S,Y);let he=s.convert(S.format,S.colorSpace),me=s.convert(S.type),ce,xe=_(S.internalFormat,he,me,S.colorSpace,S.isVideoTexture);F(L,S);let Me=S.mipmaps,Te=S.isVideoTexture!==!0,Ue=N.__version===void 0||b===!0,$e=A.dataReady,Qe=E(S,Y);if(S.isDepthTexture)xe=M(S.format===ca,S.type),Ue&&(Te?t.texStorage2D(r.TEXTURE_2D,1,xe,Y.width,Y.height):t.texImage2D(r.TEXTURE_2D,0,xe,Y.width,Y.height,0,he,me,null));else if(S.isDataTexture)if(Me.length>0){Te&&Ue&&t.texStorage2D(r.TEXTURE_2D,Qe,xe,Me[0].width,Me[0].height);for(let ge=0,Ce=Me.length;ge<Ce;ge++)ce=Me[ge],Te?$e&&t.texSubImage2D(r.TEXTURE_2D,ge,0,0,ce.width,ce.height,he,me,ce.data):t.texImage2D(r.TEXTURE_2D,ge,xe,ce.width,ce.height,0,he,me,ce.data);S.generateMipmaps=!1}else Te?(Ue&&t.texStorage2D(r.TEXTURE_2D,Qe,xe,Y.width,Y.height),$e&&(function(ge,Ce,We,Ft){let be=ge.updateRanges;if(be.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce.width,Ce.height,We,Ft,Ce.data);else{be.sort((H,Pt)=>H.start-Pt.start);let et=0;for(let H=1;H<be.length;H++){let Pt=be[et],Ot=be[H],ft=Pt.start+Pt.count,zi=k(Ot.start,Ce.width,4),Gi=k(Pt.start,Ce.width,4);Ot.start<=ft+1&&zi===Gi&&k(Ot.start+Ot.count-1,Ce.width,4)===zi?Pt.count=Math.max(Pt.count,Ot.start+Ot.count-Pt.start):(++et,be[et]=Ot)}be.length=et+1;let je=r.getParameter(r.UNPACK_ROW_LENGTH),vn=r.getParameter(r.UNPACK_SKIP_PIXELS),Yn=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Ce.width);for(let H=0,Pt=be.length;H<Pt;H++){let Ot=be[H],ft=Math.floor(Ot.start/4),zi=Math.ceil(Ot.count/4),Gi=ft%Ce.width,ds=Math.floor(ft/Ce.width),xa=zi;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Gi),r.pixelStorei(r.UNPACK_SKIP_ROWS,ds),t.texSubImage2D(r.TEXTURE_2D,0,Gi,ds,xa,1,We,Ft,Ce.data)}ge.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,je),r.pixelStorei(r.UNPACK_SKIP_PIXELS,vn),r.pixelStorei(r.UNPACK_SKIP_ROWS,Yn)}})(S,Y,he,me)):t.texImage2D(r.TEXTURE_2D,0,xe,Y.width,Y.height,0,he,me,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Te&&Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Qe,xe,Me[0].width,Me[0].height,Y.depth);for(let ge=0,Ce=Me.length;ge<Ce;ge++)if(ce=Me[ge],S.format!==zt)if(he!==null)if(Te){if($e)if(S.layerUpdates.size>0){let We=Th(ce.width,ce.height,S.format,S.type);for(let Ft of S.layerUpdates){let be=ce.data.subarray(Ft*We/ce.data.BYTES_PER_ELEMENT,(Ft+1)*We/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,Ft,ce.width,ce.height,1,he,be)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,ce.width,ce.height,Y.depth,he,ce.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ge,xe,ce.width,ce.height,Y.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?$e&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,ce.width,ce.height,Y.depth,he,me,ce.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ge,xe,ce.width,ce.height,Y.depth,0,he,me,ce.data)}else{Te&&Ue&&t.texStorage2D(r.TEXTURE_2D,Qe,xe,Me[0].width,Me[0].height);for(let ge=0,Ce=Me.length;ge<Ce;ge++)ce=Me[ge],S.format!==zt?he!==null?Te?$e&&t.compressedTexSubImage2D(r.TEXTURE_2D,ge,0,0,ce.width,ce.height,he,ce.data):t.compressedTexImage2D(r.TEXTURE_2D,ge,xe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?$e&&t.texSubImage2D(r.TEXTURE_2D,ge,0,0,ce.width,ce.height,he,me,ce.data):t.texImage2D(r.TEXTURE_2D,ge,xe,ce.width,ce.height,0,he,me,ce.data)}else if(S.isDataArrayTexture)if(Te){if(Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Qe,xe,Y.width,Y.height,Y.depth),$e)if(S.layerUpdates.size>0){let ge=Th(Y.width,Y.height,S.format,S.type);for(let Ce of S.layerUpdates){let We=Y.data.subarray(Ce*ge/Y.data.BYTES_PER_ELEMENT,(Ce+1)*ge/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ce,Y.width,Y.height,1,he,me,We)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,he,me,Y.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,xe,Y.width,Y.height,Y.depth,0,he,me,Y.data);else if(S.isData3DTexture)Te?(Ue&&t.texStorage3D(r.TEXTURE_3D,Qe,xe,Y.width,Y.height,Y.depth),$e&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,he,me,Y.data)):t.texImage3D(r.TEXTURE_3D,0,xe,Y.width,Y.height,Y.depth,0,he,me,Y.data);else if(S.isFramebufferTexture){if(Ue)if(Te)t.texStorage2D(r.TEXTURE_2D,Qe,xe,Y.width,Y.height);else{let ge=Y.width,Ce=Y.height;for(let We=0;We<Qe;We++)t.texImage2D(r.TEXTURE_2D,We,xe,ge,Ce,0,he,me,null),ge>>=1,Ce>>=1}}else if(Me.length>0){if(Te&&Ue){let ge=_e(Me[0]);t.texStorage2D(r.TEXTURE_2D,Qe,xe,ge.width,ge.height)}for(let ge=0,Ce=Me.length;ge<Ce;ge++)ce=Me[ge],Te?$e&&t.texSubImage2D(r.TEXTURE_2D,ge,0,0,he,me,ce):t.texImage2D(r.TEXTURE_2D,ge,xe,he,me,ce);S.generateMipmaps=!1}else if(Te){if(Ue){let ge=_e(Y);t.texStorage2D(r.TEXTURE_2D,Qe,xe,ge.width,ge.height)}$e&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he,me,Y)}else t.texImage2D(r.TEXTURE_2D,0,xe,he,me,Y);f(S)&&g(L),N.__version=A.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function G(w,S,z,L,b,A){let N=s.convert(z.format,z.colorSpace),I=s.convert(z.type),te=_(z.internalFormat,N,I,z.colorSpace),q=n.get(S),Y=n.get(z);if(Y.__renderTarget=S,!q.__hasExternalTextures){let he=Math.max(1,S.width>>A),me=Math.max(1,S.height>>A);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?t.texImage3D(b,A,te,he,me,S.depth,0,N,I,null):t.texImage2D(b,A,te,he,me,0,N,I,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),ne(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,L,b,Y.__webglTexture,0,re(S)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,L,b,Y.__webglTexture,A),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ee(w,S,z){if(r.bindRenderbuffer(r.RENDERBUFFER,w),S.depthBuffer){let L=S.depthTexture,b=L&&L.isDepthTexture?L.type:null,A=M(S.stencilBuffer,b),N=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=re(S);ne(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,I,A,S.width,S.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,I,A,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,A,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,w)}else{let L=S.textures;for(let b=0;b<L.length;b++){let A=L[b],N=s.convert(A.format,A.colorSpace),I=s.convert(A.type),te=_(A.internalFormat,N,I,A.colorSpace),q=re(S);z&&ne(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,q,te,S.width,S.height):ne(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,q,te,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,te,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function j(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,w),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(S.depthTexture);z.__renderTarget=S,z.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let L=z.__webglTexture,b=re(S);if(S.depthTexture.format===la)ne(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0,b):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0);else{if(S.depthTexture.format!==ca)throw new Error("Unknown depthTexture format");ne(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0,b):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0)}}function J(w){let S=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let L=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),L){let b=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,L.removeEventListener("dispose",b)};L.addEventListener("dispose",b),S.__depthDisposeCallback=b}S.__boundDepthTexture=L}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let L=w.texture.mipmaps;L&&L.length>0?j(S.__webglFramebuffer[0],w):j(S.__webglFramebuffer,w)}else if(z){S.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[L]),S.__webglDepthbuffer[L]===void 0)S.__webglDepthbuffer[L]=r.createRenderbuffer(),ee(S.__webglDepthbuffer[L],w,!1);else{let b=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer[L];r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,A)}}else{let L=w.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ee(S.__webglDepthbuffer,w,!1);else{let b=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,A)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let se=[],Z=[];function re(w){return Math.min(i.maxSamples,w.samples)}function ne(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function de(w,S){let z=w.colorSpace,L=w.format,b=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==ri&&z!==or&&(Ke.getTransfer(z)===st?L===zt&&b===qt||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function _e(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=function(){let w=D;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),D+=1,w},this.resetTextureUnits=function(){D=0},this.setTexture2D=V,this.setTexture2DArray=function(w,S){let z=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version?X(z,w,S):t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(w,S){let z=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version?X(z,w,S):t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(w,S){let z=n.get(w);w.version>0&&z.__version!==w.version?(function(L,b,A){if(b.image.length!==6)return;let N=B(L,b),I=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+A);let te=n.get(I);if(I.version!==te.__version||N===!0){t.activeTexture(r.TEXTURE0+A);let q=Ke.getPrimaries(Ke.workingColorSpace),Y=b.colorSpace===or?null:Ke.getPrimaries(b.colorSpace),he=b.colorSpace===or||q===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let me=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,xe=[];for(let be=0;be<6;be++)xe[be]=me||ce?ce?b.image[be].image:b.image[be]:v(b.image[be],!0,i.maxCubemapSize),xe[be]=de(b,xe[be]);let Me=xe[0],Te=s.convert(b.format,b.colorSpace),Ue=s.convert(b.type),$e=_(b.internalFormat,Te,Ue,b.colorSpace),Qe=b.isVideoTexture!==!0,ge=te.__version===void 0||N===!0,Ce=I.dataReady,We,Ft=E(b,Me);if(F(r.TEXTURE_CUBE_MAP,b),me){Qe&&ge&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ft,$e,Me.width,Me.height);for(let be=0;be<6;be++){We=xe[be].mipmaps;for(let et=0;et<We.length;et++){let je=We[et];b.format!==zt?Te!==null?Qe?Ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,et,0,0,je.width,je.height,Te,je.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,et,$e,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,et,0,0,je.width,je.height,Te,Ue,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,et,$e,je.width,je.height,0,Te,Ue,je.data)}}}else{if(We=b.mipmaps,Qe&&ge){We.length>0&&Ft++;let be=_e(xe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ft,$e,be.width,be.height)}for(let be=0;be<6;be++)if(ce){Qe?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,xe[be].width,xe[be].height,Te,Ue,xe[be].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,$e,xe[be].width,xe[be].height,0,Te,Ue,xe[be].data);for(let et=0;et<We.length;et++){let je=We[et].image[be].image;Qe?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,et+1,0,0,je.width,je.height,Te,Ue,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,et+1,$e,je.width,je.height,0,Te,Ue,je.data)}}else{Qe?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Te,Ue,xe[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,$e,Te,Ue,xe[be]);for(let et=0;et<We.length;et++){let je=We[et];Qe?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,et+1,0,0,Te,Ue,je.image[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,et+1,$e,Te,Ue,je.image[be])}}}f(b)&&g(r.TEXTURE_CUBE_MAP),te.__version=I.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version})(z,w,S):t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(w,S,z){let L=n.get(w);S!==void 0&&G(L.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&J(w)},this.setupRenderTarget=function(w){let S=w.texture,z=n.get(w),L=n.get(S);w.addEventListener("dispose",P);let b=w.textures,A=w.isWebGLCubeRenderTarget===!0,N=b.length>1;if(N||(L.__webglTexture===void 0&&(L.__webglTexture=r.createTexture()),L.__version=S.version,a.memory.textures++),A){z.__webglFramebuffer=[];for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[I]=[];for(let te=0;te<S.mipmaps.length;te++)z.__webglFramebuffer[I][te]=r.createFramebuffer()}else z.__webglFramebuffer[I]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let I=0;I<S.mipmaps.length;I++)z.__webglFramebuffer[I]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(N)for(let I=0,te=b.length;I<te;I++){let q=n.get(b[I]);q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&ne(w)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let I=0;I<b.length;I++){let te=b[I];z.__webglColorRenderbuffer[I]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[I]);let q=s.convert(te.format,te.colorSpace),Y=s.convert(te.type),he=_(te.internalFormat,q,Y,te.colorSpace,w.isXRRenderTarget===!0),me=re(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,me,he,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,z.__webglColorRenderbuffer[I])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),ee(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(A){t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture),F(r.TEXTURE_CUBE_MAP,S);for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)G(z.__webglFramebuffer[I][te],w,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,te);else G(z.__webglFramebuffer[I],w,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);f(S)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(N){for(let I=0,te=b.length;I<te;I++){let q=b[I],Y=n.get(q),he=r.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(he,Y.__webglTexture),F(he,q),G(z.__webglFramebuffer,w,q,r.COLOR_ATTACHMENT0+I,he,0),f(q)&&g(he)}t.unbindTexture()}else{let I=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,L.__webglTexture),F(I,S),S.mipmaps&&S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)G(z.__webglFramebuffer[te],w,S,r.COLOR_ATTACHMENT0,I,te);else G(z.__webglFramebuffer,w,S,r.COLOR_ATTACHMENT0,I,0);f(S)&&g(I),t.unbindTexture()}w.depthBuffer&&J(w)},this.updateRenderTargetMipmap=function(w){let S=w.textures;for(let z=0,L=S.length;z<L;z++){let b=S[z];if(f(b)){let A=x(w),N=n.get(b).__webglTexture;t.bindTexture(A,N),g(A),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(ne(w)===!1){let S=w.textures,z=w.width,L=w.height,b=r.COLOR_BUFFER_BIT,A=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,N=n.get(w),I=S.length>1;if(I)for(let q=0;q<S.length;q++)t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,N.__webglMultisampledFramebuffer);let te=w.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let q=0;q<S.length;q++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),I){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,N.__webglColorRenderbuffer[q]);let Y=n.get(S[q]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Y,0)}r.blitFramebuffer(0,0,z,L,0,0,z,L,b,r.NEAREST),c===!0&&(se.length=0,Z.length=0,se.push(r.COLOR_ATTACHMENT0+q),w.depthBuffer&&w.resolveDepthBuffer===!1&&(se.push(A),Z.push(A),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I)for(let q=0;q<S.length;q++){t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,N.__webglColorRenderbuffer[q]);let Y=n.get(S[q]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.TEXTURE_2D,Y,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let S=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=G,this.useMultisampledRTT=ne}function Ig(r,e){return{convert:function(t,n=or){let i,s=Ke.getTransfer(n);if(t===qt)return r.UNSIGNED_BYTE;if(t===il)return r.UNSIGNED_SHORT_4_4_4_4;if(t===rl)return r.UNSIGNED_SHORT_5_5_5_1;if(t===kc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===zc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Bc)return r.BYTE;if(t===Hc)return r.SHORT;if(t===is)return r.UNSIGNED_SHORT;if(t===nl)return r.INT;if(t===ar)return r.UNSIGNED_INT;if(t===Rn)return r.FLOAT;if(t===Cn)return r.HALF_FLOAT;if(t===qd)return r.ALPHA;if(t===Yd)return r.RGB;if(t===zt)return r.RGBA;if(t===la)return r.DEPTH_COMPONENT;if(t===ca)return r.DEPTH_STENCIL;if(t===sl)return r.RED;if(t===al)return r.RED_INTEGER;if(t===Zd)return r.RG;if(t===Gc)return r.RG_INTEGER;if(t===Vc)return r.RGBA_INTEGER;if(t===ol||t===ll||t===cl||t===hl)if(s===st){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===ol)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ll)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===cl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===hl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===ol)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ll)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===cl)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===hl)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Wc||t===Xc||t===jc||t===qc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Wc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Xc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===jc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===qc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Yc||t===Zc||t===Jc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Yc||t===Zc)return s===st?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Jc)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Kc||t===$c||t===Qc||t===eh||t===th||t===nh||t===ih||t===rh||t===sh||t===ah||t===oh||t===lh||t===ch||t===hh){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Kc)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===$c)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Qc)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===eh)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===th)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===nh)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ih)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===rh)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===sh)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===ah)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===oh)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===lh)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ch)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===hh)return s===st?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===uh||t===dh||t===ph){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===uh)return s===st?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===dh)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ph)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===fh||t===mh||t===gh||t===vh){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===fh)return i.COMPRESSED_RED_RGTC1_EXT;if(t===mh)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===gh)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===vh)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===rs?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ks(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends ai{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,v=typeof XRWebGLBinding<"u",f=new Oh,g={},x=t.getContextAttributes(),_=null,M=null,E=[],T=[],P=new ae,U=null,D=new At;D.viewport=new Ze;let V=new At;V.viewport=new Ze;let W=[D,V],O=new Xo,$=null,F=null;function B(Z){let re=T.indexOf(Z.inputSource);if(re===-1)return;let ne=E[re];ne!==void 0&&(ne.update(Z.inputSource,Z.frame,l||a),ne.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",X);for(let Z=0;Z<E.length;Z++){let re=T[Z];re!==null&&(T[Z]=null,E[Z].disconnect(re))}$=null,F=null,f.reset();for(let Z in g)delete g[Z];e.setRenderTarget(_),p=null,d=null,u=null,i=null,M=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}function X(Z){for(let re=0;re<Z.removed.length;re++){let ne=Z.removed[re],de=T.indexOf(ne);de>=0&&(T[de]=null,E[de].disconnect(ne))}for(let re=0;re<Z.added.length;re++){let ne=Z.added[re],de=T.indexOf(ne);if(de===-1){for(let w=0;w<E.length;w++){if(w>=T.length){T.push(ne),de=w;break}if(T[w]===null){T[w]=ne,de=w;break}}if(de===-1)break}let _e=E[de];_e&&_e.connect(ne)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=E[Z];return re===void 0&&(re=new Xr,E[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=E[Z];return re===void 0&&(re=new Xr,E[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=E[Z];return re===void 0&&(re=new Xr,E[Z]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",k),i.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ne=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?ca:la,ne=x.stencil?rs:ar);let _e={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new rn(d.textureWidth,d.textureHeight,{format:zt,type:qt,depthTexture:new Qi(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new rn(p.framebufferWidth,p.framebufferHeight,{format:zt,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let G=new R,ee=new R;function j(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let re=Z.near,ne=Z.far;f.texture!==null&&(f.depthNear>0&&(re=f.depthNear),f.depthFar>0&&(ne=f.depthFar)),O.near=V.near=D.near=re,O.far=V.far=D.far=ne,$===O.near&&F===O.far||(i.updateRenderState({depthNear:O.near,depthFar:O.far}),$=O.near,F=O.far),O.layers.mask=6|Z.layers.mask,D.layers.mask=3&O.layers.mask,V.layers.mask=5&O.layers.mask;let de=Z.parent,_e=O.cameras;j(O,de);for(let w=0;w<_e.length;w++)j(_e[w],de);_e.length===2?(function(w,S,z){G.setFromMatrixPosition(S.matrixWorld),ee.setFromMatrixPosition(z.matrixWorld);let L=G.distanceTo(ee),b=S.projectionMatrix.elements,A=z.projectionMatrix.elements,N=b[14]/(b[10]-1),I=b[14]/(b[10]+1),te=(b[9]+1)/b[5],q=(b[9]-1)/b[5],Y=(b[8]-1)/b[0],he=(A[8]+1)/A[0],me=N*Y,ce=N*he,xe=L/(-Y+he),Me=xe*-Y;if(S.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Me),w.translateZ(xe),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),b[10]===-1)w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let Te=N+xe,Ue=I+xe,$e=me-Me,Qe=ce+(L-Me),ge=te*I/Ue*Te,Ce=q*I/Ue*Te;w.projectionMatrix.makePerspective($e,Qe,ge,Ce,Te,Ue),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(O,D,V):O.projectionMatrix.copy(D.projectionMatrix),(function(w,S,z){z===null?w.matrix.copy(S.matrixWorld):(w.matrix.copy(z.matrixWorld),w.matrix.invert(),w.matrix.multiply(S.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrixInverse.copy(S.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Ls*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(Z,O,de)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(Z){return g[Z]};let J=null,se=new Bp;se.setAnimationLoop(function(Z,re){if(h=re.getViewerPose(l||a),m=re,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let de=!1;ne.length!==O.cameras.length&&(O.cameras.length=0,de=!0);for(let w=0;w<ne.length;w++){let S=ne[w],z=null;if(p!==null)z=p.getViewport(S);else{let b=u.getViewSubImage(d,S);z=b.viewport,w===0&&(e.setRenderTargetTextures(M,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(M))}let L=W[w];L===void 0&&(L=new At,L.layers.enable(w),L.viewport=new Ze,W[w]=L),L.matrix.fromArray(S.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(S.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(z.x,z.y,z.width,z.height),w===0&&(O.matrix.copy(L.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),de===!0&&O.cameras.push(L)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let w=u.getDepthInformation(ne[0]);w&&w.isValid&&w.texture&&f.init(w,i.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let w=0;w<ne.length;w++){let S=ne[w].camera;if(S){let z=g[S];z||(z=new ks,g[S]=z);let L=u.getCameraImage(S);z.sourceTexture=L}}}}for(let ne=0;ne<E.length;ne++){let de=T[ne],_e=E[ne];de!==null&&_e!==void 0&&_e.update(de,re,l||a)}J&&J(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),m=null}),this.setAnimationLoop=function(Z){J=Z},this.dispose=function(){}}},hr=new wn,Lg=new Ae;function Dg(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===an&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===an&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(i.envMap.value=o,hr.copy(c),hr.x*=-1,hr.y*=-1,hr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),i.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(hr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Mh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===an&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Ug(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(f){let g=f.uniforms,x=0,_=16;for(let E=0,T=g.length;E<T;E++){let P=Array.isArray(g[E])?g[E]:[g[E]];for(let U=0,D=P.length;U<D;U++){let V=P[U],W=Array.isArray(V.value)?V.value:[V.value];for(let O=0,$=W.length;O<$;O++){let F=l(W[O]),B=x%_,k=B%F.boundary,X=B+k;x+=k,X!==0&&_-X<F.storage&&(x+=_-X),V.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=F.storage}}}let M=x%_;M>0&&(x+=_-M),f.__size=x,f.__cache={}})(u),p=(function(f){let g=(function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let x=r.createBuffer(),_=f.__size,M=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,_,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,x),x})(u),i[u.id]=p,u.addEventListener("dispose",h));let m=d.program;n.updateUBOMapping(u,m);let v=e.render.frame;s[u.id]!==v&&((function(f){let g=i[f.id],x=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let M=0,E=x.length;M<E;M++){let T=Array.isArray(x[M])?x[M]:[x[M]];for(let P=0,U=T.length;P<U;P++){let D=T[P];if(c(D,M,P,_)===!0){let V=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],O=0;for(let $=0;$<W.length;$++){let F=W[$],B=l(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,V+O,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,O),O+=B.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var fl=class{constructor(e={}){let{canvas:t=ap(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=gt;let T=0,P=0,U=null,D=-1,V=null,W=new Ze,O=new Ze,$=null,F=new Re(0),B=0,k=t.width,X=t.height,G=1,ee=null,j=null,J=new Ze(0,0,k,X),se=new Ze(0,0,k,X),Z=!1,re=new Pi,ne=!1,de=!1,_e=new Ae,w=new R,S=new Ze,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function b(){return U===null?G:1}let A,N,I,te,q,Y,he,me,ce,xe,Me,Te,Ue,$e,Qe,ge,Ce,We,Ft,be,et,je,vn,Yn,H=n;function Pt(C,K){return t.getContext(C,K)}try{let C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",zi,!1),t.addEventListener("webglcontextrestored",Gi,!1),t.addEventListener("webglcontextcreationerror",ds,!1),H===null){let K="webgl2";if(H=Pt(K,C),H===null)throw Pt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function Ot(){A=new g0(H),A.init(),je=new Ig(H,A),N=new u0(H,A,e,je),I=new Cg(H,A),N.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),te=new _0(H),q=new _g,Y=new Pg(H,A,I,q,N,je,te),he=new p0(M),me=new m0(M),ce=new a0(H),vn=new c0(H,ce),xe=new v0(H,ce,te,vn),Me=new M0(H,xe,ce,te),Ft=new y0(H,N,Y),ge=new d0(q),Te=new xg(M,he,me,A,N,vn,ge),Ue=new Dg(M,q),$e=new Mg,Qe=new wg(A),We=new l0(M,he,me,I,Me,p,c),Ce=new Ag(M,Me,N),Yn=new Ug(H,te,N,I),be=new h0(H,A,te),et=new x0(H,A,te),te.programs=Te.programs,M.capabilities=N,M.extensions=A,M.properties=q,M.renderLists=$e,M.shadowMap=Ce,M.state=I,M.info=te}Ot();let ft=new Bh(M,H);function zi(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Gi(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=te.autoReset,K=Ce.enabled,ie=Ce.autoUpdate,le=Ce.needsUpdate,Q=Ce.type;Ot(),te.autoReset=C,Ce.enabled=K,Ce.autoUpdate=ie,Ce.needsUpdate=le,Ce.type=Q}function ds(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xa(C){let K=C.target;K.removeEventListener("dispose",xa),(function(ie){(function(le){let Q=q.get(le).programs;Q!==void 0&&(Q.forEach(function(ue){Te.releaseProgram(ue)}),le.isShaderMaterial&&Te.releaseShaderCache(le))})(ie),q.remove(ie)})(K)}function Pl(C,K,ie){C.transparent===!0&&C.side===pt&&C.forceSinglePass===!1?(C.side=an,C.needsUpdate=!0,ya(C,K,ie),C.side=Qr,C.needsUpdate=!0,ya(C,K,ie),C.side=pt):ya(C,K,ie)}this.xr=ft,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=A.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=A.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(k,X,!1))},this.getSize=function(C){return C.set(k,X)},this.setSize=function(C,K,ie=!0){ft.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(k=C,X=K,t.width=Math.floor(C*G),t.height=Math.floor(K*G),ie===!0&&(t.style.width=C+"px",t.style.height=K+"px"),this.setViewport(0,0,C,K))},this.getDrawingBufferSize=function(C){return C.set(k*G,X*G).floor()},this.setDrawingBufferSize=function(C,K,ie){k=C,X=K,G=ie,t.width=Math.floor(C*ie),t.height=Math.floor(K*ie),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,K,ie,le){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,K,ie,le),I.viewport(W.copy(J).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(se)},this.setScissor=function(C,K,ie,le){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,K,ie,le),I.scissor(O.copy(se).multiplyScalar(G).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(C){I.setScissorTest(Z=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,ie=!0){let le=0;if(C){let Q=!1;if(U!==null){let ue=U.texture.format;Q=ue===Vc||ue===Gc||ue===al}if(Q){let ue=U.texture.type,ve=ue===qt||ue===ar||ue===is||ue===rs||ue===il||ue===rl,ye=We.getClearColor(),we=We.getClearAlpha(),Ie=ye.r,De=ye.g,Le=ye.b;ve?(m[0]=Ie,m[1]=De,m[2]=Le,m[3]=we,H.clearBufferuiv(H.COLOR,0,m)):(v[0]=Ie,v[1]=De,v[2]=Le,v[3]=we,H.clearBufferiv(H.COLOR,0,v))}else le|=H.COLOR_BUFFER_BIT}K&&(le|=H.DEPTH_BUFFER_BIT),ie&&(le|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",zi,!1),t.removeEventListener("webglcontextrestored",Gi,!1),t.removeEventListener("webglcontextcreationerror",ds,!1),We.dispose(),$e.dispose(),Qe.dispose(),q.dispose(),he.dispose(),me.dispose(),Me.dispose(),vn.dispose(),Yn.dispose(),Te.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",iu),ft.removeEventListener("sessionend",ru),Vi.stop()},this.renderBufferDirect=function(C,K,ie,le,Q,ue){K===null&&(K=z);let ve=Q.isMesh&&Q.matrixWorld.determinant()<0,ye=(function(qe,mt,Ut,Ve,Ne){mt.isScene!==!0&&(mt=z),Y.resetTextureUnits();let xn=mt.fog,Dl=Ve.isMeshStandardMaterial?mt.environment:null,Ma=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ri,di=(Ve.isMeshStandardMaterial?me:he).get(Ve.envMap||Dl),Dn=Ve.vertexColors===!0&&!!Ut.attributes.color&&Ut.attributes.color.itemSize===4,vr=!!Ut.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),Zn=!!Ut.morphAttributes.position,Ul=!!Ut.morphAttributes.normal,xr=!!Ut.morphAttributes.color,hu=An;Ve.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(hu=M.toneMapping));let uu=Ut.morphAttributes.position||Ut.morphAttributes.normal||Ut.morphAttributes.color,Vf=uu!==void 0?uu.length:0,Ye=q.get(Ve),Wf=g.state.lights;if(ne===!0&&(de===!0||qe!==V)){let hn=qe===V&&Ve.id===D;ge.setState(Ve,qe,hn)}let _n=!1;Ve.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Wf.state.version||Ye.outputColorSpace!==Ma||Ne.isBatchedMesh&&Ye.batching===!1?_n=!0:Ne.isBatchedMesh||Ye.batching!==!0?Ne.isBatchedMesh&&Ye.batchingColor===!0&&Ne.colorTexture===null||Ne.isBatchedMesh&&Ye.batchingColor===!1&&Ne.colorTexture!==null||Ne.isInstancedMesh&&Ye.instancing===!1?_n=!0:Ne.isInstancedMesh||Ye.instancing!==!0?Ne.isSkinnedMesh&&Ye.skinning===!1?_n=!0:Ne.isSkinnedMesh||Ye.skinning!==!0?Ne.isInstancedMesh&&Ye.instancingColor===!0&&Ne.instanceColor===null||Ne.isInstancedMesh&&Ye.instancingColor===!1&&Ne.instanceColor!==null||Ne.isInstancedMesh&&Ye.instancingMorph===!0&&Ne.morphTexture===null||Ne.isInstancedMesh&&Ye.instancingMorph===!1&&Ne.morphTexture!==null||Ye.envMap!==di||Ve.fog===!0&&Ye.fog!==xn?_n=!0:Ye.numClippingPlanes===void 0||Ye.numClippingPlanes===ge.numPlanes&&Ye.numIntersection===ge.numIntersection?(Ye.vertexAlphas!==Dn||Ye.vertexTangents!==vr||Ye.morphTargets!==Zn||Ye.morphNormals!==Ul||Ye.morphColors!==xr||Ye.toneMapping!==hu||Ye.morphTargetsCount!==Vf)&&(_n=!0):_n=!0:_n=!0:_n=!0:_n=!0:(_n=!0,Ye.__version=Ve.version);let Wi=Ye.currentProgram;_n===!0&&(Wi=ya(Ve,mt,Ne));let du=!1,ps=!1,Nl=!1,Et=Wi.getUniforms(),pi=Ye.uniforms;if(I.useProgram(Wi.program)&&(du=!0,ps=!0,Nl=!0),Ve.id!==D&&(D=Ve.id,ps=!0),du||V!==qe){I.buffers.depth.getReversed()&&qe.reversedDepth!==!0&&(qe._reversedDepth=!0,qe.updateProjectionMatrix()),Et.setValue(H,"projectionMatrix",qe.projectionMatrix),Et.setValue(H,"viewMatrix",qe.matrixWorldInverse);let hn=Et.map.cameraPosition;hn!==void 0&&hn.setValue(H,w.setFromMatrixPosition(qe.matrixWorld)),N.logarithmicDepthBuffer&&Et.setValue(H,"logDepthBufFC",2/(Math.log(qe.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&Et.setValue(H,"isOrthographic",qe.isOrthographicCamera===!0),V!==qe&&(V=qe,ps=!0,Nl=!0)}if(Ne.isSkinnedMesh){Et.setOptional(H,Ne,"bindMatrix"),Et.setOptional(H,Ne,"bindMatrixInverse");let hn=Ne.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Et.setValue(H,"boneTexture",hn.boneTexture,Y))}Ne.isBatchedMesh&&(Et.setOptional(H,Ne,"batchingTexture"),Et.setValue(H,"batchingTexture",Ne._matricesTexture,Y),Et.setOptional(H,Ne,"batchingIdTexture"),Et.setValue(H,"batchingIdTexture",Ne._indirectTexture,Y),Et.setOptional(H,Ne,"batchingColorTexture"),Ne._colorsTexture!==null&&Et.setValue(H,"batchingColorTexture",Ne._colorsTexture,Y));let Fl=Ut.morphAttributes;Fl.position===void 0&&Fl.normal===void 0&&Fl.color===void 0||Ft.update(Ne,Ut,Wi),(ps||Ye.receiveShadow!==Ne.receiveShadow)&&(Ye.receiveShadow=Ne.receiveShadow,Et.setValue(H,"receiveShadow",Ne.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(pi.envMap.value=di,pi.flipEnvMap.value=di.isCubeTexture&&di.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&mt.environment!==null&&(pi.envMapIntensity.value=mt.environmentIntensity),ps&&(Et.setValue(H,"toneMappingExposure",M.toneMappingExposure),Ye.needsLights&&(yn=Nl,(Un=pi).ambientLightColor.needsUpdate=yn,Un.lightProbe.needsUpdate=yn,Un.directionalLights.needsUpdate=yn,Un.directionalLightShadows.needsUpdate=yn,Un.pointLights.needsUpdate=yn,Un.pointLightShadows.needsUpdate=yn,Un.spotLights.needsUpdate=yn,Un.spotLightShadows.needsUpdate=yn,Un.rectAreaLights.needsUpdate=yn,Un.hemisphereLights.needsUpdate=yn),xn&&Ve.fog===!0&&Ue.refreshFogUniforms(pi,xn),Ue.refreshMaterialUniforms(pi,Ve,G,X,g.state.transmissionRenderTarget[qe.id]),as.upload(H,lu(Ye),pi,Y));var Un,yn;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(as.upload(H,lu(Ye),pi,Y),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&Et.setValue(H,"center",Ne.center),Et.setValue(H,"modelViewMatrix",Ne.modelViewMatrix),Et.setValue(H,"normalMatrix",Ne.normalMatrix),Et.setValue(H,"modelMatrix",Ne.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let hn=Ve.uniformsGroups;for(let Ol=0,Xf=hn.length;Ol<Xf;Ol++){let pu=hn[Ol];Yn.update(pu,Wi),Yn.bind(pu,Wi)}}return Wi})(C,K,ie,le,Q);I.setMaterial(le,ve);let we=ie.index,Ie=1;if(le.wireframe===!0){if(we=xe.getWireframeAttribute(ie),we===void 0)return;Ie=2}let De=ie.drawRange,Le=ie.attributes.position,Ge=De.start*Ie,ht=(De.start+De.count)*Ie;ue!==null&&(Ge=Math.max(Ge,ue.start*Ie),ht=Math.min(ht,(ue.start+ue.count)*Ie)),we!==null?(Ge=Math.max(Ge,0),ht=Math.min(ht,we.count)):Le!=null&&(Ge=Math.max(Ge,0),ht=Math.min(ht,Le.count));let yt=ht-Ge;if(yt<0||yt===1/0)return;let Tt;vn.setup(Q,le,ye,ie,we);let ut=be;if(we!==null&&(Tt=ce.get(we),ut=et,ut.setIndex(Tt)),Q.isMesh)le.wireframe===!0?(I.setLineWidth(le.wireframeLinewidth*b()),ut.setMode(H.LINES)):ut.setMode(H.TRIANGLES);else if(Q.isLine){let qe=le.linewidth;qe===void 0&&(qe=1),I.setLineWidth(qe*b()),Q.isLineSegments?ut.setMode(H.LINES):Q.isLineLoop?ut.setMode(H.LINE_LOOP):ut.setMode(H.LINE_STRIP)}else Q.isPoints?ut.setMode(H.POINTS):Q.isSprite&&ut.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))ut.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let qe=Q._multiDrawStarts,mt=Q._multiDrawCounts,Ut=Q._multiDrawCount,Ve=we?ce.get(we).bytesPerElement:1,Ne=q.get(le).currentProgram.getUniforms();for(let xn=0;xn<Ut;xn++)Ne.setValue(H,"_gl_DrawID",xn),ut.render(qe[xn]/Ve,mt[xn])}else if(Q.isInstancedMesh)ut.renderInstances(Ge,yt,Q.count);else if(ie.isInstancedBufferGeometry){let qe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,mt=Math.min(ie.instanceCount,qe);ut.renderInstances(Ge,yt,mt)}else ut.render(Ge,yt)},this.compile=function(C,K,ie=null){ie===null&&(ie=C),g=Qe.get(ie),g.init(K),_.push(g),ie.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),C!==ie&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),g.setupLights();let le=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ue=Q.material;if(ue)if(Array.isArray(ue))for(let ve=0;ve<ue.length;ve++){let ye=ue[ve];Pl(ye,ie,Q),le.add(ye)}else Pl(ue,ie,Q),le.add(ue)}),g=_.pop(),le},this.compileAsync=function(C,K,ie=null){let le=this.compile(C,K,ie);return new Promise(Q=>{function ue(){le.forEach(function(ve){q.get(ve).currentProgram.isReady()&&le.delete(ve)}),le.size!==0?setTimeout(ue,10):Q(C)}A.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Il=null;function iu(){Vi.stop()}function ru(){Vi.start()}let Vi=new Bp;function Ll(C,K,ie,le){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||re.intersectsSprite(C)){le&&S.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);let ue=Me.update(C),ve=C.material;ve.visible&&f.push(C,ue,ve,ie,S.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||re.intersectsObject(C))){let ue=Me.update(C),ve=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),S.copy(C.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),S.copy(ue.boundingSphere.center)),S.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(ve)){let ye=ue.groups;for(let we=0,Ie=ye.length;we<Ie;we++){let De=ye[we],Le=ve[De.materialIndex];Le&&Le.visible&&f.push(C,ue,Le,ie,S.z,De)}}else ve.visible&&f.push(C,ue,ve,ie,S.z,null)}}let Q=C.children;for(let ue=0,ve=Q.length;ue<ve;ue++)Ll(Q[ue],K,ie,le)}function su(C,K,ie,le){let Q=C.opaque,ue=C.transmissive,ve=C.transparent;g.setupLightsView(ie),ne===!0&&ge.setGlobalState(M.clippingPlanes,ie),le&&I.viewport(W.copy(le)),Q.length>0&&_a(Q,K,ie),ue.length>0&&_a(ue,K,ie),ve.length>0&&_a(ve,K,ie),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function au(C,K,ie,le){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[le.id]===void 0&&(g.state.transmissionRenderTarget[le.id]=new rn(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?Cn:qt,minFilter:sr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let Q=g.state.transmissionRenderTarget[le.id],ue=le.viewport||W;Q.setSize(ue.z*M.transmissionResolutionScale,ue.w*M.transmissionResolutionScale);let ve=M.getRenderTarget(),ye=M.getActiveCubeFace(),we=M.getActiveMipmapLevel();M.setRenderTarget(Q),M.getClearColor(F),B=M.getClearAlpha(),B<1&&M.setClearColor(16777215,.5),M.clear(),L&&We.render(ie);let Ie=M.toneMapping;M.toneMapping=An;let De=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),g.setupLightsView(le),ne===!0&&ge.setGlobalState(M.clippingPlanes,le),_a(C,ie,le),Y.updateMultisampleRenderTarget(Q),Y.updateRenderTargetMipmap(Q),A.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ge=0,ht=K.length;Ge<ht;Ge++){let yt=K[Ge],Tt=yt.object,ut=yt.geometry,qe=yt.material,mt=yt.group;if(qe.side===pt&&Tt.layers.test(le.layers)){let Ut=qe.side;qe.side=an,qe.needsUpdate=!0,ou(Tt,ie,le,ut,qe,mt),qe.side=Ut,qe.needsUpdate=!0,Le=!0}}Le===!0&&(Y.updateMultisampleRenderTarget(Q),Y.updateRenderTargetMipmap(Q))}M.setRenderTarget(ve,ye,we),M.setClearColor(F,B),De!==void 0&&(le.viewport=De),M.toneMapping=Ie}function _a(C,K,ie){let le=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,ue=C.length;Q<ue;Q++){let ve=C[Q],ye=ve.object,we=ve.geometry,Ie=ve.group,De=ve.material;De.allowOverride===!0&&le!==null&&(De=le),ye.layers.test(ie.layers)&&ou(ye,K,ie,we,De,Ie)}}function ou(C,K,ie,le,Q,ue){C.onBeforeRender(M,K,ie,le,Q,ue),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(M,K,ie,le,C,ue),Q.transparent===!0&&Q.side===pt&&Q.forceSinglePass===!1?(Q.side=an,Q.needsUpdate=!0,M.renderBufferDirect(ie,K,le,Q,C,ue),Q.side=Qr,Q.needsUpdate=!0,M.renderBufferDirect(ie,K,le,Q,C,ue),Q.side=pt):M.renderBufferDirect(ie,K,le,Q,C,ue),C.onAfterRender(M,K,ie,le,Q,ue)}function ya(C,K,ie){K.isScene!==!0&&(K=z);let le=q.get(C),Q=g.state.lights,ue=g.state.shadowsArray,ve=Q.state.version,ye=Te.getParameters(C,Q.state,ue,K,ie),we=Te.getProgramCacheKey(ye),Ie=le.programs;le.environment=C.isMeshStandardMaterial?K.environment:null,le.fog=K.fog,le.envMap=(C.isMeshStandardMaterial?me:he).get(C.envMap||le.environment),le.envMapRotation=le.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,Ie===void 0&&(C.addEventListener("dispose",xa),Ie=new Map,le.programs=Ie);let De=Ie.get(we);if(De!==void 0){if(le.currentProgram===De&&le.lightsStateVersion===ve)return cu(C,ye),De}else ye.uniforms=Te.getUniforms(C),C.onBeforeCompile(ye,M),De=Te.acquireProgram(ye,we),Ie.set(we,De),le.uniforms=ye.uniforms;let Le=le.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Le.clippingPlanes=ge.uniform),cu(C,ye),le.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(C),le.lightsStateVersion=ve,le.needsLights&&(Le.ambientLightColor.value=Q.state.ambient,Le.lightProbe.value=Q.state.probe,Le.directionalLights.value=Q.state.directional,Le.directionalLightShadows.value=Q.state.directionalShadow,Le.spotLights.value=Q.state.spot,Le.spotLightShadows.value=Q.state.spotShadow,Le.rectAreaLights.value=Q.state.rectArea,Le.ltc_1.value=Q.state.rectAreaLTC1,Le.ltc_2.value=Q.state.rectAreaLTC2,Le.pointLights.value=Q.state.point,Le.pointLightShadows.value=Q.state.pointShadow,Le.hemisphereLights.value=Q.state.hemi,Le.directionalShadowMap.value=Q.state.directionalShadowMap,Le.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Le.spotShadowMap.value=Q.state.spotShadowMap,Le.spotLightMatrix.value=Q.state.spotLightMatrix,Le.spotLightMap.value=Q.state.spotLightMap,Le.pointShadowMap.value=Q.state.pointShadowMap,Le.pointShadowMatrix.value=Q.state.pointShadowMatrix),le.currentProgram=De,le.uniformsList=null,De}function lu(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=as.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function cu(C,K){let ie=q.get(C);ie.outputColorSpace=K.outputColorSpace,ie.batching=K.batching,ie.batchingColor=K.batchingColor,ie.instancing=K.instancing,ie.instancingColor=K.instancingColor,ie.instancingMorph=K.instancingMorph,ie.skinning=K.skinning,ie.morphTargets=K.morphTargets,ie.morphNormals=K.morphNormals,ie.morphColors=K.morphColors,ie.morphTargetsCount=K.morphTargetsCount,ie.numClippingPlanes=K.numClippingPlanes,ie.numIntersection=K.numClipIntersection,ie.vertexAlphas=K.vertexAlphas,ie.vertexTangents=K.vertexTangents,ie.toneMapping=K.toneMapping}Vi.setAnimationLoop(function(C){Il&&Il(C)}),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(C){Il=C,ft.setAnimationLoop(C),C===null?Vi.stop():Vi.start()},ft.addEventListener("sessionstart",iu),ft.addEventListener("sessionend",ru),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(K),K=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,K,U),g=Qe.get(C,_.length),g.init(K),_.push(g),_e.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),re.setFromProjectionMatrix(_e,si,K.reversedDepth),de=this.localClippingEnabled,ne=ge.init(this.clippingPlanes,de),f=$e.get(C,x.length),f.init(),x.push(f),ft.enabled===!0&&ft.isPresenting===!0){let ue=M.xr.getDepthSensingMesh();ue!==null&&Ll(ue,K,-1/0,M.sortObjects)}Ll(C,K,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(ee,j),L=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,L&&We.addToRenderList(f,C),this.info.render.frame++,ne===!0&&ge.beginShadows();let ie=g.state.shadowsArray;Ce.render(ie,C,K),ne===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=f.opaque,Q=f.transmissive;if(g.setupLights(),K.isArrayCamera){let ue=K.cameras;if(Q.length>0)for(let ve=0,ye=ue.length;ve<ye;ve++)au(le,Q,C,ue[ve]);L&&We.render(C);for(let ve=0,ye=ue.length;ve<ye;ve++){let we=ue[ve];su(f,C,we,we.viewport)}}else Q.length>0&&au(le,Q,C,K),L&&We.render(C),su(f,C,K);U!==null&&P===0&&(Y.updateMultisampleRenderTarget(U),Y.updateRenderTargetMipmap(U)),C.isScene===!0&&C.onAfterRender(M,C,K),vn.resetDefaultState(),D=-1,V=null,_.pop(),_.length>0?(g=_[_.length-1],ne===!0&&ge.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,K,ie){let le=q.get(C);le.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),q.get(C.texture).__webglTexture=K,q.get(C.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ie,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let ie=q.get(C);ie.__webglFramebuffer=K,ie.__useDefaultFramebuffer=K===void 0};let kf=H.createFramebuffer();this.setRenderTarget=function(C,K=0,ie=0){U=C,T=K,P=ie;let le=!0,Q=null,ue=!1,ve=!1;if(C){let ye=q.get(C);if(ye.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(H.FRAMEBUFFER,null),le=!1;else if(ye.__webglFramebuffer===void 0)Y.setupRenderTarget(C);else if(ye.__hasExternalTextures)Y.rebindTextures(C,q.get(C.texture).__webglTexture,q.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let De=C.depthTexture;if(ye.__boundDepthTexture!==De){if(De!==null&&q.has(De)&&(C.width!==De.image.width||C.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(C)}}let we=C.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);let Ie=q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Q=Array.isArray(Ie[K])?Ie[K][ie]:Ie[K],ue=!0):Q=C.samples>0&&Y.useMultisampledRTT(C)===!1?q.get(C).__webglMultisampledFramebuffer:Array.isArray(Ie)?Ie[ie]:Ie,W.copy(C.viewport),O.copy(C.scissor),$=C.scissorTest}else W.copy(J).multiplyScalar(G).floor(),O.copy(se).multiplyScalar(G).floor(),$=Z;if(ie!==0&&(Q=kf),I.bindFramebuffer(H.FRAMEBUFFER,Q)&&le&&I.drawBuffers(C,Q),I.viewport(W),I.scissor(O),I.setScissorTest($),ue){let ye=q.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye.__webglTexture,ie)}else if(ve){let ye=K;for(let we=0;we<C.textures.length;we++){let Ie=q.get(C.textures[we]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+we,Ie.__webglTexture,ie,ye)}}else if(C!==null&&ie!==0){let ye=q.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ye.__webglTexture,ie)}D=-1},this.readRenderTargetPixels=function(C,K,ie,le,Q,ue,ve,ye=0){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){I.bindFramebuffer(H.FRAMEBUFFER,we);try{let Ie=C.textures[ye],De=Ie.format,Le=Ie.type;if(!N.textureFormatReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Le))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");K>=0&&K<=C.width-le&&ie>=0&&ie<=C.height-Q&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ye),H.readPixels(K,ie,le,Q,je.convert(De),je.convert(Le),ue))}finally{let Ie=U!==null?q.get(U).__webglFramebuffer:null;I.bindFramebuffer(H.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(C,K,ie,le,Q,ue,ve,ye=0){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){if(K>=0&&K<=C.width-le&&ie>=0&&ie<=C.height-Q){I.bindFramebuffer(H.FRAMEBUFFER,we);let Ie=C.textures[ye],De=Ie.format,Le=Ie.type;if(!N.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ge),H.bufferData(H.PIXEL_PACK_BUFFER,ue.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ye),H.readPixels(K,ie,le,Q,je.convert(De),je.convert(Le),0);let ht=U!==null?q.get(U).__webglFramebuffer:null;I.bindFramebuffer(H.FRAMEBUFFER,ht);let yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await op(H,yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ge),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ue),H.deleteBuffer(Ge),H.deleteSync(yt),ue}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,K=null,ie=0){let le=Math.pow(2,-ie),Q=Math.floor(C.image.width*le),ue=Math.floor(C.image.height*le),ve=K!==null?K.x:0,ye=K!==null?K.y:0;Y.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,ie,0,0,ve,ye,Q,ue),I.unbindTexture()};let zf=H.createFramebuffer(),Gf=H.createFramebuffer();this.copyTextureToTexture=function(C,K,ie=null,le=null,Q=0,ue=null){let ve,ye,we,Ie,De,Le,Ge,ht,yt;ue===null&&(Q!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=Q,Q=0):ue=0);let Tt=C.isCompressedTexture?C.mipmaps[ue]:C.image;if(ie!==null)ve=ie.max.x-ie.min.x,ye=ie.max.y-ie.min.y,we=ie.isBox3?ie.max.z-ie.min.z:1,Ie=ie.min.x,De=ie.min.y,Le=ie.isBox3?ie.min.z:0;else{let Dn=Math.pow(2,-Q);ve=Math.floor(Tt.width*Dn),ye=Math.floor(Tt.height*Dn),we=C.isDataArrayTexture?Tt.depth:C.isData3DTexture?Math.floor(Tt.depth*Dn):1,Ie=0,De=0,Le=0}le!==null?(Ge=le.x,ht=le.y,yt=le.z):(Ge=0,ht=0,yt=0);let ut=je.convert(K.format),qe=je.convert(K.type),mt;K.isData3DTexture?(Y.setTexture3D(K,0),mt=H.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Y.setTexture2DArray(K,0),mt=H.TEXTURE_2D_ARRAY):(Y.setTexture2D(K,0),mt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,K.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,K.unpackAlignment);let Ut=H.getParameter(H.UNPACK_ROW_LENGTH),Ve=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ne=H.getParameter(H.UNPACK_SKIP_PIXELS),xn=H.getParameter(H.UNPACK_SKIP_ROWS),Dl=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Tt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ie),H.pixelStorei(H.UNPACK_SKIP_ROWS,De),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Le);let Ma=C.isDataArrayTexture||C.isData3DTexture,di=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let Dn=q.get(C),vr=q.get(K),Zn=q.get(Dn.__renderTarget),Ul=q.get(vr.__renderTarget);I.bindFramebuffer(H.READ_FRAMEBUFFER,Zn.__webglFramebuffer),I.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ul.__webglFramebuffer);for(let xr=0;xr<we;xr++)Ma&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,q.get(C).__webglTexture,Q,Le+xr),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,q.get(K).__webglTexture,ue,yt+xr)),H.blitFramebuffer(Ie,De,ve,ye,Ge,ht,ve,ye,H.DEPTH_BUFFER_BIT,H.NEAREST);I.bindFramebuffer(H.READ_FRAMEBUFFER,null),I.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||q.has(C)){let Dn=q.get(C),vr=q.get(K);I.bindFramebuffer(H.READ_FRAMEBUFFER,zf),I.bindFramebuffer(H.DRAW_FRAMEBUFFER,Gf);for(let Zn=0;Zn<we;Zn++)Ma?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dn.__webglTexture,Q,Le+Zn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dn.__webglTexture,Q),di?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vr.__webglTexture,ue,yt+Zn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vr.__webglTexture,ue),Q!==0?H.blitFramebuffer(Ie,De,ve,ye,Ge,ht,ve,ye,H.COLOR_BUFFER_BIT,H.NEAREST):di?H.copyTexSubImage3D(mt,ue,Ge,ht,yt+Zn,Ie,De,ve,ye):H.copyTexSubImage2D(mt,ue,Ge,ht,Ie,De,ve,ye);I.bindFramebuffer(H.READ_FRAMEBUFFER,null),I.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else di?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(mt,ue,Ge,ht,yt,ve,ye,we,ut,qe,Tt.data):K.isCompressedArrayTexture?H.compressedTexSubImage3D(mt,ue,Ge,ht,yt,ve,ye,we,ut,Tt.data):H.texSubImage3D(mt,ue,Ge,ht,yt,ve,ye,we,ut,qe,Tt):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ue,Ge,ht,ve,ye,ut,qe,Tt.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ue,Ge,ht,Tt.width,Tt.height,ut,Tt.data):H.texSubImage2D(H.TEXTURE_2D,ue,Ge,ht,ve,ye,ut,qe,Tt);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ut),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ve),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ne),H.pixelStorei(H.UNPACK_SKIP_ROWS,xn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Dl),ue===0&&K.generateMipmaps&&H.generateMipmap(mt),I.unbindTexture()},this.initRenderTarget=function(C){q.get(C).__webglFramebuffer===void 0&&Y.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Y.setTextureCube(C,0):C.isData3DTexture?Y.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Y.setTexture2DArray(C,0):Y.setTexture2D(C,0),I.unbindTexture()},this.resetState=function(){T=0,P=0,U=null,I.reset(),vn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var pr=Math.PI*2,Vt=r=>r<0?0:r>1?1:r,Je=(r,e,t)=>r+(e-r)*t,$t=(r,e,t)=>{let n=Vt((t-r)/(e-r));return n*n*(3-2*n)};function fn(r){let e=r>>>0||2654435769;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}function dr(r,e,t=0){let n=Math.imul(r,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}var gl=(r,e)=>e>0?(r%e+e)%e:r;function Ni(r,e,t=0,n=0,i=n){let s=Math.floor(r),a=Math.floor(e),o=r-s,c=e-a,l=o*o*(3-2*o),h=c*c*(3-2*c),u=gl(s,n),d=gl(s+1,n),p=gl(a,i),m=gl(a+1,i),v=dr(u,p,t),f=dr(d,p,t),g=dr(u,m,t),x=dr(d,m,t);return Je(Je(v,f,l),Je(g,x,l),h)}function Dt(r,e,t={}){let{octaves:n=4,seed:i=0,periodX:s=0,periodY:a=s,gain:o=.5,lacunarity:c=2}=t,l=1,h=0,u=0,d=r,p=e,m=s,v=a;for(let f=0;f<n;f++)h+=l*Ni(d,p,i+f*131,m,v),u+=l,l*=o,d*=c,p*=c,m=m?m*c:0,v=v?v*c:0;return h/u}function Mt(r,e){let t=document.createElement("canvas");return t.width=r,t.height=e,[t,t.getContext("2d")]}function St(r,e={}){let t=new pn(r);return e.srgb&&(t.colorSpace=gt),t.wrapS=t.wrapT=e.clamp?wi:Ei,t.anisotropy=e.aniso||4,e.repeat&&t.repeat.set(e.repeat[0],e.repeat[1]),t}function Ng(r,e,t){let s=Math.floor(e*8),a=s%2?.5:0,o=Math.floor(r*4+a),c=((r*4+a)%1+1)%1,l=e*8-s,h=1-$t(0,1,Math.min(Math.min(c,1-c)/.045,Math.min(l,1-l)/.09)),u=Dt(r*8,e*8,{octaves:3,seed:t,periodX:8,periodY:8}),d=Ni(r*64,e*64,t+7,64),p=.78+.34*(dr(o,s,t)-.5)+.3*(u-.5)+.12*(d-.5),m=138*p,v=62*p,f=44*p;return m=Je(m,88,h),v=Je(v,82,h),f=Je(f,72,h),[m,v,f,Je(.86+.14*d,.12,h),Je(.8+.1*u,.96,h),0]}function Fg(r,e,t){let n=Dt(r*6,e*6,{octaves:4,seed:t,periodX:6,periodY:6}),i=Dt(r*24,e*24,{octaves:2,seed:t+9,periodX:24,periodY:24}),s=$t(.56,.8,n),a=.82+.26*(n-.5),o=196*a,c=164*a,l=118*a;return o=Je(o,120,s*.45),c=Je(c,98,s*.45),l=Je(l,70,s*.45),[o,c,l,.5+.35*(i-.5),.82+.12*i,0]}function Vp(r,e,t,n){let s=Math.floor(r*4),a=r*4-s,o=1-$t(0,1,Math.min(a,1-a)/.03),c=Ni(r*16,e*3+s*7.3,t,16,3),l=Dt(r*32,e*6,{octaves:2,seed:t+3,periodX:32,periodY:6}),h=.5+.5*Math.sin((r*12+c*2.4+s*1.7)*pr),u=.7+.36*(c-.5)+.18*(l-.5)+.16*(h-.5),d=n?[78,44,24]:[146,98,56],p=d[0]*u,m=d[1]*u,v=d[2]*u;return p=Je(p,26,o*.7),m=Je(m,16,o*.7),v=Je(v,10,o*.7),[p,m,v,Je(.5+.3*(c-.5)+.15*(h-.5),.15,o),(n?.36:.55)+.16*l,0]}function Og(r,e,t){let n=Ni(r*4,e*96,t,4,96),i=Ni(r*12,e*192,t+5,12,192),s=Dt(r*5,e*5,{octaves:3,seed:t+2,periodX:5,periodY:5}),a=.62+.24*(n-.5)+.14*(i-.5)+.2*(s-.5);return[190*a,188*a,180*a,.5+.25*(n-.5),.24+.28*i,.9]}function Bg(r,e,t){let n=Dt(r*26,e*26,{octaves:2,seed:t,periodX:26,periodY:26}),i=Ni(r*96,e*96,t+4,96,96),s=Math.pow(Math.abs(n-.5)*2,.6),a=.7+.4*(s-.5)+.2*(i-.5);return[112*a,52*a,36*a,.45+.5*n+.1*(i-.5),.52+.3*(1-s),0]}function Hg(r,e,t){let s=Math.floor(e*2),a=s%2?.5:0,o=Math.floor(r*2+a),c=((r*2+a)%1+1)%1,l=e*2-s,h=1-$t(0,1,Math.min(Math.min(c,1-c)/.035,Math.min(l,1-l)/.05)),u=Dt(r*10,e*10,{octaves:4,seed:t,periodX:10,periodY:10}),d=$t(.035,0,Math.abs(Dt(r*5,e*5,{octaves:3,seed:t+21,periodX:5,periodY:5})-.5)),p=.72+.3*(dr(o,s,t)-.5)+.34*(u-.5)-.3*d,m=126*p,v=124*p,f=116*p;return m=Je(m,48,h),v=Je(v,46,h),f=Je(f,42,h),[m,v,f,Je(.55+.42*u-.35*d,.1,h),Je(.68+.24*u,.95,h),0]}function kg(r,e,t){let n=Ni(r*128,e*128,t,128,128),i=Dt(r*6,e*6,{octaves:2,seed:t+3,periodX:6,periodY:6}),s=.82+.26*(n-.5)+.2*(i-.5);return[26*s,116*s,72*s,.5+.2*(n-.5),.93+.05*i,0]}var zg={brick:Ng,plaster:Fg,wood:(r,e,t)=>Vp(r,e,t,!1),woodDark:(r,e,t)=>Vp(r,e,t,!0),metal:Og,leather:Bg,stone:Hg,cloth:kg};function Wp(r=1){let a=["brick","plaster","wood","woodDark","metal","leather","stone","cloth"],[o,c]=Mt(512,256),[l,h]=Mt(512,256),[u,d]=Mt(512,256),[p,m]=Mt(512,256),v={},f=new Float32Array(16384);for(let E=0;E<a.length;E++){let T=a[E],P=E%4,U=Math.floor(E/4),D=zg[T],V=new Uint8ClampedArray(16384*4),W=new Uint8ClampedArray(16384*4),O=new Uint8ClampedArray(16384*4),$=new Uint8ClampedArray(16384*4),F=r*131+E*977+5;for(let k=0;k<128;k++)for(let X=0;X<128;X++){let G=(X+.5)/128,ee=(k+.5)/128,j=D(G,ee,F),J=k*128+X;V[J*4]=j[0],V[J*4+1]=j[1],V[J*4+2]=j[2],V[J*4+3]=255,W[J*4]=255,W[J*4+1]=Math.round(Vt(j[4])*255),W[J*4+2]=Math.round(Vt(j[5])*255),W[J*4+3]=255;let se=Vt(j[3]);f[J]=se;let Z=Math.round(se*255);$[J*4]=Z,$[J*4+1]=Z,$[J*4+2]=Z,$[J*4+3]=255}let B=T==="stone"||T==="brick"?3.2:T==="leather"?2.2:1.4;for(let k=0;k<128;k++)for(let X=0;X<128;X++){let G=(X+128-1)%128,ee=(X+1)%128,j=(k+128-1)%128,J=(k+1)%128,se=(f[k*128+ee]-f[k*128+G])*B,Z=(f[J*128+X]-f[j*128+X])*B,re=-se,ne=Z,de=1,_e=Math.hypot(re,ne,de);re/=_e,ne/=_e,de/=_e;let w=(k*128+X)*4;O[w]=Math.round((re*.5+.5)*255),O[w+1]=Math.round((ne*.5+.5)*255),O[w+2]=Math.round((de*.5+.5)*255),O[w+3]=255}c.putImageData(new ImageData(V,128,128),P*128,U*128),h.putImageData(new ImageData(W,128,128),P*128,U*128),d.putImageData(new ImageData(O,128,128),P*128,U*128),m.putImageData(new ImageData($,128,128),P*128,U*128),v[T]={u0:P/4,u1:(P+1)/4,v0:1-(U+1)/2,v1:1-U/2,px0:P*128,py0:U*128,size:128}}let g=St(o,{srgb:!0,aniso:4}),x=St(l,{aniso:4}),_=St(u,{aniso:4}),M=St(p,{aniso:4});return{map:g,ormMap:x,normalMap:_,heightMap:M,tiles:v,width:512,height:256}}function vl(r){return new He({map:r.map,normalMap:r.normalMap,normalScale:new ae(1.1,1.1),roughnessMap:r.ormMap,metalnessMap:r.ormMap,roughness:1,metalness:1,envMapIntensity:.8})}var Xn=class{constructor(){this.p=[],this.n=[],this.u=[],this.idx=[],this.count=0}quad(e,t,n,i,s,a=1.5){let o=Math.hypot(t[0],t[1],t[2]),c=Math.hypot(n[0],n[1],n[2]),l=Math.max(1,Math.round(o/a)),h=Math.max(1,Math.round(c/a)),u=s.u1-s.u0,d=s.v1-s.v0,p=[0,1,1,0],m=[0,0,1,1];for(let v=0;v<h;v++)for(let f=0;f<l;f++){let g=this.count,x=[f/l,(f+1)/l,(f+1)/l,f/l],_=[v/h,v/h,(v+1)/h,(v+1)/h];for(let M=0;M<4;M++)this.p.push(e[0]+t[0]*x[M]+n[0]*_[M],e[1]+t[1]*x[M]+n[1]*_[M],e[2]+t[2]*x[M]+n[2]*_[M]),this.n.push(i[0],i[1],i[2]),this.u.push(s.u0+p[M]*u,s.v0+m[M]*d),this.count++;this.idx.push(g,g+1,g+2,g,g+2,g+3)}}box(e,t,n,i,s,a,o){let c=o.T||1.5,l=o.tile,h=o.top||l,u=o.bottom||(o.skipBottom?null:l),d=i-e/2,p=i+e/2,m=s-t/2,v=s+t/2,f=a-n/2,g=a+n/2;this.quad([d,m,g],[e,0,0],[0,t,0],[0,0,1],l,c),this.quad([p,m,f],[-e,0,0],[0,t,0],[0,0,-1],l,c),this.quad([p,m,g],[0,0,-n],[0,t,0],[1,0,0],l,c),this.quad([d,m,f],[0,0,n],[0,t,0],[-1,0,0],l,c),h&&this.quad([d,v,g],[e,0,0],[0,0,-n],[0,1,0],h,c),u&&this.quad([d,m,f],[e,0,0],[0,0,n],[0,-1,0],u,c)}toGeometry(){let e=new nt;return e.setAttribute("position",new ot(new Float32Array(this.p),3)),e.setAttribute("normal",new ot(new Float32Array(this.n),3)),e.setAttribute("uv",new ot(new Float32Array(this.u),2)),e.setIndex(this.count>65535?new Ki(this.idx,1):new Ji(this.idx,1)),e.computeBoundingSphere(),e}};function Gg(r){let e=r.attributes.position,t=r.attributes.normal,n=r.attributes.uv,i=0;for(let l=0;l<e.count*3;l++){let h=Math.abs(e.array[l]);h>i&&(i=h)}let s=Math.max(i/32767,1e-6),a=new Int16Array(e.count*3);for(let l=0;l<a.length;l++)a[l]=Math.max(-32767,Math.min(32767,Math.round(e.array[l]/s)));let o=new Int8Array(t.count*3);for(let l=0;l<o.length;l++)o[l]=Math.max(-127,Math.min(127,Math.round(t.array[l]*127)));let c=new Uint16Array(n.count*2);for(let l=0;l<c.length;l++)c[l]=Math.max(0,Math.min(65535,Math.round(n.array[l]*65535)));return r.setAttribute("position",new ot(a,3,!1)),r.setAttribute("normal",new ot(o,3,!0)),r.setAttribute("uv",new ot(c,2,!0)),r.computeBoundingSphere(),r.computeBoundingBox(),s}function Fi(r,e,t={}){let n=r.toGeometry(),i=Gg(n),s=new fe(n,e);return s.scale.setScalar(i),s.castShadow=!!t.cast,s.receiveShadow=!!t.receive,s.matrixAutoUpdate=!1,s.updateMatrix(),s.frustumCulled=!0,s}function Xp(r,e,t){r.updateMatrixWorld();let n=new Ae().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).elements,i=[];for(let a of e){let o=1e9,c=-1e9,l=1e9,h=-1e9,u=-1e9,d=!0;for(let p=0;p<8;p++){let m=p&1?a.max.x:a.min.x,v=p&2?a.max.y:a.min.y,f=p&4?a.max.z:a.min.z,g=n[3]*m+n[7]*v+n[11]*f+n[15];if(g<=.05){d=!1;break}let x=(n[0]*m+n[4]*v+n[8]*f+n[12])/g,_=(n[1]*m+n[5]*v+n[9]*f+n[13])/g,M=(n[2]*m+n[6]*v+n[10]*f+n[14])/g;x<o&&(o=x),x>c&&(c=x),_<l&&(l=_),_>h&&(h=_),M>u&&(u=M)}d&&(c<-1||o>1||h<-1||l>1||i.push({minX:o,maxX:c,minY:l,maxY:h,maxZ:u}))}let s=0;for(let a of t){let o=!1,c=a.sphere.center,l=a.sphere.radius,h=n[3]*c.x+n[7]*c.y+n[11]*c.z+n[15];if(h>.05){let u=(n[0]*c.x+n[4]*c.y+n[8]*c.z+n[12])/h,d=(n[1]*c.x+n[5]*c.y+n[9]*c.z+n[13])/h,p=(n[2]*c.x+n[6]*c.y+n[10]*c.z+n[14])/h,m=l*n[0]/h,v=l*n[5]/h;if(u-m>=-1&&u+m<=1&&d-v>=-1&&d+v<=1){for(let f of i)if(u-m>=f.minX&&u+m<=f.maxX&&d-v>=f.minY&&d+v<=f.maxY&&p>f.maxZ+1e-4){o=!0;break}}}a.object.visible===o&&(a.object.visible=!o),o&&s++}return s}function xl(r){let e=new Set;r.traverse(n=>{if(n.geometry&&n.geometry.dispose(),n.material){let i=Array.isArray(n.material)?n.material:[n.material];for(let s of i)e.add(s)}});let t=new Set;for(let n of e){for(let i of Object.keys(n)){let s=n[i];s&&s.isTexture&&!s.userData.keep&&t.add(s)}n.dispose()}for(let n of t)n.dispose()}function jp(){let[r,e]=Mt(64,64),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=St(r,{srgb:!0,clamp:!0});n.userData.keep=!0;let[i,s]=Mt(64,64),a=s.createImageData(64,64);for(let k=0;k<64;k++)for(let X=0;X<64;X++){let G=(X-31.5)/30,ee=(k-31.5)/30,j=Math.hypot(G,ee),J=Dt(X/12,k/12,{octaves:3,seed:91,periodX:5,periodY:5}),se=Vt(1-j)*Vt(J*1.4-.25)*.9,Z=(k*64+X)*4;a.data[Z]=235,a.data[Z+1]=228,a.data[Z+2]=215,a.data[Z+3]=Math.round(se*255)}s.putImageData(a,0,0);let o=St(i,{srgb:!0,clamp:!0});o.userData.keep=!0;let[c,l]=Mt(16,64),h=l.createLinearGradient(0,0,0,64);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.25,"rgba(255,255,255,0.85)"),h.addColorStop(.85,"rgba(255,255,255,0.85)"),h.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=h,l.fillRect(6,0,4,64);let u=St(c,{srgb:!0,clamp:!0});u.userData.keep=!0;let[d,p]=Mt(64,64);p.translate(32,32),p.rotate(.6);let m=p.createLinearGradient(-26,0,26,0);m.addColorStop(0,"#3f6b2a"),m.addColorStop(.5,"#6f9a3a"),m.addColorStop(1,"#a8b84a"),p.fillStyle=m,p.beginPath(),p.moveTo(-26,0),p.quadraticCurveTo(0,-18,26,0),p.quadraticCurveTo(0,18,-26,0),p.fill(),p.strokeStyle="rgba(40,60,20,0.7)",p.lineWidth=1.6,p.beginPath(),p.moveTo(-26,0),p.lineTo(26,0),p.stroke();let v=St(d,{srgb:!0,clamp:!0});v.userData.keep=!0;let[f,g]=Mt(128,128),x=fn(77);for(let k=0;k<38;k++){let X=24+x()*80,G=20+x()*88,ee=9+x()*12,j=x()*pr;g.save(),g.translate(X,G),g.rotate(j);let J=x()<.45;g.fillStyle=J?"#24461f":x()<.5?"#3e7030":"#5d8a3a",g.beginPath(),g.moveTo(-ee,0),g.quadraticCurveTo(0,-ee*.55,ee,0),g.quadraticCurveTo(0,ee*.55,-ee,0),g.fill(),g.restore()}let _=St(f,{srgb:!0,clamp:!0});_.userData.keep=!0;let[M,E]=Mt(96,160),T=fn(31);E.strokeStyle="#2a1c12",E.lineWidth=5,E.beginPath(),E.moveTo(48,158),E.lineTo(48,92),E.stroke(),E.lineWidth=2.5,E.beginPath(),E.moveTo(48,110),E.lineTo(34,84),E.moveTo(48,104),E.lineTo(62,80),E.stroke();for(let k=0;k<60;k++){let X=T()*pr,G=Math.sqrt(T())*34,ee=48+Math.cos(X)*G,j=58+Math.sin(X)*G*.8;E.fillStyle=T()<.5?"#28502a":"#3c6b34",E.beginPath(),E.arc(ee,j,5+T()*7,0,pr),E.fill()}let P=St(M,{srgb:!0,clamp:!0});P.userData.keep=!0;let[U,D]=Mt(128,128),V=D.createRadialGradient(64,64,2,64,64,62);V.addColorStop(0,"rgba(255,196,120,0.95)"),V.addColorStop(.35,"rgba(255,165,86,0.45)"),V.addColorStop(1,"rgba(255,140,60,0)"),D.fillStyle=V,D.fillRect(0,0,128,128);let W=St(U,{srgb:!0,clamp:!0});W.userData.keep=!0;let[O,$]=Mt(128,256),F=$.createImageData(128,256);for(let k=0;k<256;k++)for(let X=0;X<128;X++){let G=Math.floor(X/16),ee=X%16/16-.5,j=Dt(G*3.7,k/46+G*1.9,{octaves:2,seed:55,periodX:0,periodY:0}),J=dr(G,3,55)*256,se=((k-J)%256+256)%256,Z=Math.max(0,1-Math.hypot(ee*2.2,(se-128)/9)),re=$t(.52,.72,j)*.5+Z,ne=(k*128+X)*4;F.data[ne]=128+Math.round(ee*120*re),F.data[ne+1]=128+Math.round(Vt(re)*120),F.data[ne+2]=255,F.data[ne+3]=255}$.putImageData(F,0,0);let B=St(O,{clamp:!1});return B.userData.keep=!0,{glow:n,smoke:o,streak:u,leaf:v,foliage:_,treeBill:P,pool:W,droplets:B}}function qp(r=1){let n=new Uint16Array(524288),i=Ns.toHalfFloat,s=-1.28,a=.14+(fn(r*31+7)()-.5)*.05,o=new R(Math.cos(a)*Math.cos(s),Math.sin(a),Math.cos(a)*Math.sin(s)).normalize(),c=[o.x,o.y,o.z],l=r*17+3;for(let m=0;m<256;m++){let v=(m+.5)/256,f=(v-.5)*Math.PI,g=Math.cos(f),x=Math.sin(f);for(let _=0;_<512;_++){let M=(_+.5)/512,E=(M-.5)*pr,T=g*Math.cos(E),P=x,U=g*Math.sin(E),D,V,W;if(P>=0){let F=Math.pow(Vt(P),.42);D=Je(1.05,.035,F),V=Je(.42,.06,F),W=Je(.18,.16,F);let B=Dt(M*10,(v-.5)*14+3,{octaves:4,seed:l,periodX:10,periodY:0}),k=$t(.48,.78,B)*$t(.02,.25,P)*.85,X=.55+.45*$t(-.4,.6,T*c[0]+U*c[2]);D=Je(D,.75*X+.2,k),V=Je(V,.36*X+.12,k),W=Je(W,.3*X+.14,k)}else{let F=$t(0,-.22,P);D=Je(.3,.02,F),V=Je(.14,.018,F),W=Je(.08,.02,F)}let O=T*c[0]+P*c[1]+U*c[2];if(O>0){let F=Math.pow(O,1400)*90,B=Math.pow(O,40)*2.2+Math.pow(O,6)*.4;D+=(F+B)*1,V+=(F+B*.62)*.62,W+=(F+B*.35)*.32}if(P>-.02&&P<.1){let F=Math.sin(Vt((P+.02)/.12)*Math.PI),B=.6+.4*Ni(M*64,0,r+77,64);D+=F*.16*B,V+=F*.09*B,W+=F*.05*B}let $=(m*512+_)*4;n[$]=i(Math.min(D,60)),n[$+1]=i(Math.min(V,60)),n[$+2]=i(Math.min(W,60)),n[$+3]=i(1)}}let h=new qr(n,512,256,zt,Cn);h.mapping=ns,h.colorSpace=ri,h.magFilter=Lt,h.minFilter=Lt,h.generateMipmaps=!1,h.needsUpdate=!0;let u=[1,.52,.26],d=new Re(.12,.075,.085),p=new Re().setRGB(Je(1.05,.035,.12),Je(.42,.06,.12),Je(.18,.16,.12));return{texture:h,sunDir:o,sunColor:u,fogColor:d,horizon:p}}function Yp(r=1){let[n,i]=Mt(512,384),[s,a]=Mt(512,384);a.fillStyle="#000",a.fillRect(0,0,512,384);let o={},c=[{name:"low",floors:3,cols:4,wall:"#6c4a38",brick:!0},{name:"mid",floors:5,cols:5,wall:"#8d8376",brick:!1},{name:"high",floors:7,cols:5,wall:"#3e434c",brick:!1},{name:"tile",floors:4,cols:4,wall:"#9a6b4b",brick:!0}],l=fn(r*57+11);for(let m=0;m<4;m++){let v=c[m],f=m*128,g=0,x=128,_=256,M=i.getImageData(f,g,x,_),E=v.wall,T=parseInt(E.slice(1,3),16),P=parseInt(E.slice(3,5),16),U=parseInt(E.slice(5,7),16);for(let V=0;V<_;V++)for(let W=0;W<x;W++){let O=Dt((W+m*31)/22,(V+m*17)/22,{octaves:3,seed:r+m*13+5,periodX:6,periodY:12}),$=$t(.5,.75,Dt(W/18+m*5,V/90,{octaves:2,seed:r+99})),F=.78+.34*(O-.5)-.28*$,B=(V*x+W)*4;M.data[B]=Vt(T*F/255)*255,M.data[B+1]=Vt(P*F/255)*255,M.data[B+2]=Vt(U*F/255)*255,M.data[B+3]=255}i.putImageData(M,f,g);let D=_/v.floors;for(let V=0;V<v.floors;V++){let W=g+V*D;i.fillStyle="rgba(20,16,14,0.55)",i.fillRect(f,W+D-3,x,3),a.fillStyle="#000";let O=x/v.cols;for(let $=0;$<v.cols;$++){let F=f+$*O+O*.22,B=W+D*.2,k=O*.56,X=D*.52,G=l()<.42,ee=i.createLinearGradient(F,B,F,B+X);if(ee.addColorStop(0,G?"#5a4a34":"#1a2530"),ee.addColorStop(1,G?"#3a2c1c":"#0d131b"),i.fillStyle=ee,i.fillRect(F,B,k,X),i.strokeStyle="rgba(15,12,10,0.85)",i.lineWidth=1.5,i.strokeRect(F,B,k,X),i.beginPath(),i.moveTo(F+k/2,B),i.lineTo(F+k/2,B+X),i.stroke(),G){let J=l()<.82?l()<.5?"#ffd08a":"#ffb866":"#bcd8ff";a.globalAlpha=.75+l()*.25,a.fillStyle=J,a.fillRect(F+1,B+1,k-2,X-2),a.globalAlpha=1,l()<.35&&(a.fillStyle="rgba(20,15,10,0.55)",a.fillRect(F+1,B+1,k-2,X*(.25+l()*.3)))}else l()<.5&&(a.fillStyle="rgba(40,60,90,0.35)",a.fillRect(F+1,B+1,k-2,X-2))}}i.fillStyle="rgba(18,14,12,0.9)",i.fillRect(f,g+_-26,x,26),a.fillStyle=l()<.7?"#ffb466":"#8fd0ff",a.globalAlpha=.85,a.fillRect(f+8+l()*20,g+_-22,34+l()*30,16),a.globalAlpha=1,o[v.name]={u0:f/512,u1:(f+x)/512,v0:1-(g+_)/384,v1:1-g/384}}let[h,u]=Mt(128,128);u.fillStyle="#1b1817",u.fillRect(0,0,128,128);for(let m=0;m<500;m++)u.fillStyle=`rgba(${40+l()*30|0},${36+l()*26|0},${34+l()*24|0},0.5)`,u.fillRect(l()*128,l()*128,2+l()*6,2+l()*4);i.drawImage(h,0,256),o.roof={u0:0,u1:128/512,v0:1-384/384,v1:1-256/384};let d=St(n,{srgb:!0,clamp:!0,aniso:4}),p=St(s,{srgb:!0,clamp:!0,aniso:4});return{map:d,emissiveMap:p,tiles:o}}function Zp(r=1){let[n,i]=Mt(1024,160),s=fn(r*13+41);i.clearRect(0,0,1024,160);let a=0;for(;a<1024;){let c=14+s()*42,l=30+s()*105;i.fillStyle=`rgb(${10+s()*8|0},${13+s()*8|0},${24+s()*10|0})`,i.fillRect(a,160-l,c,l),s()<.3&&i.fillRect(a+c*.3,160-l-8,2,8);let h=.25+s()*.45;for(let u=160-l+5;u<154;u+=6)for(let d=a+3;d<a+c-3;d+=5)s()<h&&(i.fillStyle=s()<.85?"rgba(255,205,130,0.9)":"rgba(160,210,255,0.85)",i.fillRect(d,u,2,2.5));a+=c+(s()<.25?4+s()*10:.5)}return St(n,{srgb:!0,clamp:!0,aniso:2})}var V1={dir:new R(-.28,.18,-.94).normalize(),color:[1,.52,.26]};var it=.78,Yt=.13,_l=.034,kh=.036,mn=-2.45,Pn=[{xa:-4.45,xb:-1.95,ya:.64,yb:3.08},{xa:1.95,xb:4.45,ya:.64,yb:3.08}],on=r=>r-2.54/2,ln=r=>1.27/2-r;function zh(r,e=.55){return new He({color:r,roughness:e,metalness:0})}function Kp(r){let e=r>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function $p(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new pn(n);return i.colorSpace=gt,i.anisotropy=4,i}function Vg(){let r=document.createElement("canvas");r.width=128,r.height=128;let e=r.getContext("2d");e.fillStyle="#0f7a4b",e.fillRect(0,0,128,128);let t=Kp(77);for(let i=0;i<900;i++){let s=t();e.fillStyle=s<.5?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.05)",e.fillRect(Math.floor(t()*128),Math.floor(t()*128),1+Math.floor(t()*2),1)}let n=new pn(r);return n.colorSpace=gt,n.wrapS=n.wrapT=Ei,n.repeat.set(9,5),n.anisotropy=4,n}function Wg(r,e,t,n){return $p(256,340,(i,s,a)=>{i.fillStyle=e,i.fillRect(0,0,s,a),i.strokeStyle=t,i.lineWidth=10,i.strokeRect(10,10,s-20,a-20),i.fillStyle=n,i.fillRect(30,34,s-60,44),i.fillStyle=t,i.textAlign="center",i.textBaseline="middle";let c=r.length===2?54:40;r.forEach((l,h)=>{i.font=`bold ${c}px Arial, Helvetica, sans-serif`,i.fillText(l,s/2,138+h*(c+22))}),i.fillRect(52,a-56,s-104,6),i.fillRect(84,a-42,s-168,4)})}function Xg(){return $p(1024,256,(r,e,t)=>{r.clearRect(0,0,e,t),r.textAlign="center",r.textBaseline="middle",r.font="bold 132px Arial, Helvetica, sans-serif",r.shadowColor="#2fd9c4",r.shadowBlur=40,r.strokeStyle="#37e0c8",r.lineWidth=11,r.strokeText("SINUCA DO ZÉ",e/2,t/2-6),r.shadowBlur=16,r.fillStyle="#eafffb",r.fillText("SINUCA DO ZÉ",e/2,t/2-6),r.shadowBlur=0})}function Jp(r){let[e,t]=Mt(r?8:64,r?64:8);for(let n=0;n<64;n++){let i=n/63,s=Math.pow(i,1.6)*.85,a=r?n:0,o=r?0:63-n;t.fillStyle=`rgba(0,0,0,${s.toFixed(3)})`,r?t.fillRect(0,a,8,1):t.fillRect(o,0,1,8)}return St(e,{clamp:!0})}var jg=`
varying vec2 vUv;
varying float vFace;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 n = normalize(normalMatrix * normal);
  vFace = abs(dot(n, normalize(-mv.xyz)));
  gl_Position = projectionMatrix * mv;
}`,qg=`
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
varying float vFace;
void main() {
  float along = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
  float a = along * pow(clamp(vFace, 0.0, 1.0), 1.6) * uOpacity;
  gl_FragColor = vec4(uColor * a, a);
}`,Yg=`
varying vec3 vWorld;
varying vec3 vNormalW;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,Zg=`
uniform sampler2D tRefr;
uniform vec2 uRes;
uniform vec3 uTint;
uniform float uTime;
varying vec3 vWorld;
varying vec3 vNormalW;
void main() {
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  vec2 off = vec2(N.x, -N.y) * 0.028 + vec2(sin(vWorld.y * 60.0 + uTime * 2.0), cos(vWorld.x * 70.0 - uTime * 1.7)) * 0.0015;
  vec3 refr = texture2D(tRefr, clamp(suv + off, 0.002, 0.998)).rgb;
  float fres = pow(1.0 - ndv, 3.0);
  vec3 col = refr * uTint + vec3(0.06, 0.05, 0.035) + vec3(1.0, 0.86, 0.68) * fres * 0.75;
  gl_FragColor = vec4(col, 1.0);
}`;function Qp(r,e,t={}){let n=t.atlas,i=n.tiles,s=t.shared,a={lamps:new xt,lampLights:[],neonMat:null,glassMats:[],dropletTex:null,group:null,lights:[]},o=new xt;o.name="room",r.add(o),a.group=o;let c=vl(n);c.envMapIntensity=.7;let l=new He({map:n.map,bumpMap:n.heightMap,bumpScale:.028,roughnessMap:n.ormMap,metalnessMap:n.ormMap,roughness:1,metalness:1,envMapIntensity:.7}),h=new Xn,u=new Xn,d=mn+.03;u.box(11,.08,6.35,0,-.04,.725,{tile:i.woodDark,top:i.wood,T:1.25,skipBottom:!0});let p=(j,J,se,Z,re,ne)=>h.box(J-j,Z-se,.06,(j+J)/2,(se+Z)/2,d,{tile:re,T:ne}),m=[[-5.5,Pn[0].xa],[Pn[0].xb,Pn[1].xa],[Pn[1].xb,5.5]];for(let[j,J]of m)p(j,J,0,1.12,i.woodDark,.85),p(j,J,1.12,3.62,i.plaster,1.15),h.box(J-j,.07,.1,(j+J)/2,1.125,mn+.05,{tile:i.wood,T:.8});for(let j of Pn)p(j.xa,j.xb,0,j.ya,i.woodDark,.85),p(j.xa,j.xb,j.yb,3.62,i.plaster,1.15);h.box(.08,3.62,6.35,-5.54,1.81,.725,{tile:i.plaster,T:1.3,skipBottom:!0}),h.box(.08,3.62,6.35,5.54,1.81,.725,{tile:i.plaster,T:1.3,skipBottom:!0}),h.quad([-5.58,3.62,-2.45],[11.16,0,0],[0,0,6.35],[0,-1,0],i.woodDark,1.5);for(let j of Pn){let J=(j.xa+j.xb)/2,se=(j.ya+j.yb)/2,Z=j.yb-j.ya,re=j.xb-j.xa;h.box(.07,Z+.14,.13,j.xa-.035,se,mn+.045,{tile:i.woodDark,T:.5,skipBottom:!0}),h.box(.07,Z+.14,.13,j.xb+.035,se,mn+.045,{tile:i.woodDark,T:.5,skipBottom:!0}),h.box(re+.3,.06,.17,J,j.ya-.03,mn+.065,{tile:i.woodDark,T:.6}),h.box(re+.14,.07,.13,J,j.yb+.035,mn+.045,{tile:i.woodDark,T:.6,skipBottom:!0}),h.box(.045,Z,.085,J,se,mn+.045,{tile:i.woodDark,T:.5,skipBottom:!0}),h.box(re,.045,.085,J,2.36,mn+.045,{tile:i.woodDark,T:.5,skipBottom:!0})}h.box(3.9,1,.5,0,.5,-1.95,{tile:i.woodDark,T:.75,skipBottom:!0}),h.box(3.9,.1,.04,0,.05,-1.69,{tile:i.woodDark,T:.7,skipBottom:!0}),h.box(3.86,.045,.045,0,.12,-1.68,{tile:i.metal,T:.35}),u.box(4.1,.06,.62,0,1.03,-1.95,{tile:i.woodDark,top:i.wood,T:.9});for(let j of[1.45,1.95])h.box(3.4,.035,.22,0,j,mn+.17,{tile:i.woodDark,T:.55});let v=[-1.35,-.45,.45,1.35];for(let j of v){for(let J of[-.11,.11])h.box(.05,.72,.05,j+J,.36,-1.42,{tile:i.metal,T:.3,skipBottom:!0});h.box(.26,.03,.26,j,.16,-1.42,{tile:i.metal,T:.3})}let f=new He({color:8003359,roughness:.5,normalMap:n.normalMap,normalScale:new ae(.6,.6),envMapIntensity:.6});{let j=i.leather,J=new rt(.17,.17,.055,18),se=J.attributes.uv;for(let Z=0;Z<se.count;Z++)se.setXY(Z,j.u0+se.getX(Z)*(j.u1-j.u0),j.v0+se.getY(Z)*(j.v1-j.v0));for(let Z of v){let re=new fe(J,f);re.position.set(Z,.745,-1.42),re.castShadow=!0,o.add(re)}}let g=Fi(h,c,{receive:!0});g.name="room-trim";let x=Fi(u,l,{receive:!0});x.name="room-bump",o.add(g,x);{let j=Kp(4242),J=[];for(let A of[1.4675,1.9675])for(let N=0;N<10;N++){if(j()<.16)continue;let I=-1.45+N*.32+(j()-.5)*.06,te=[3038506,7027218,2042436,8003359,4139536,2517854][Math.floor(j()*6)];J.push({x:I,y:A,z:mn+.17,col:te})}let se=J.length,Z=new rt(.034,.04,.24,10),re=new rt(.012,.02,.1,8),ne=new rt(.013,.013,.02,8),de=new He({color:16777215,roughness:.16,metalness:.1,envMapIntensity:1.1}),_e=new He({color:11569718,roughness:.35,metalness:.7,envMapIntensity:1}),w=new li(Z,de,se),S=new li(re,de,se),z=new li(ne,_e,se),L=new Ae,b=new Re;for(let A=0;A<se;A++){let N=J[A];b.setHex(N.col),L.makeTranslation(N.x,N.y+.12,N.z),w.setMatrixAt(A,L),w.setColorAt(A,b),L.makeTranslation(N.x,N.y+.29,N.z),S.setMatrixAt(A,L),S.setColorAt(A,b),L.makeTranslation(N.x,N.y+.35,N.z),z.setMatrixAt(A,L)}for(let A of[w,S,z])A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.computeBoundingSphere(),o.add(A)}let _=[{x:-4.975,lines:["CERVEJA","GELADA"],bg:"#e9dcc0",fg:"#3a1f0e",accent:"#b3261e"},{x:4.975,lines:["FIADO SÓ","AMANHÃ"],bg:"#d9c8a8",fg:"#2a1a0e",accent:"#1f5f3a"}];for(let j of _){let J=Wg(j.lines,j.bg,j.fg,j.accent),se=new fe(new dt(.62,.82),new He({map:J,roughness:.9}));se.position.set(j.x,2.12,mn+.066),o.add(se)}let M=new tt({map:Xg(),transparent:!0,depthWrite:!1,toneMapped:!1}),E=new fe(new dt(2.1,.525),M);E.position.set(0,2.8,d+.04),o.add(E),a.neonMat=M;let T=new ci(3662024,1.3,3.6,1.8);T.position.set(0,2.76,-2.15),o.add(T),a.lights.push(T);let P=new rt(.005,.005,1.6,6),U=new rt(.055,.19,.17,24,1,!0),D=new kt(.035,14,10),V=new Di(.62,1.55,24,1,!0),W=zh(1447446,.6),O=new He({color:1915438,roughness:.45,metalness:.35,side:pt}),$=new tt({color:16770221,toneMapped:!1});for(let j of[-1.05,0,1.05]){let J=new fe(P,W);J.position.set(j,2.86,0),a.lamps.add(J);let se=new fe(U,O);se.position.set(j,2.1,0),a.lamps.add(se);let Z=new fe(D,$);Z.position.set(j,2.03,0),a.lamps.add(Z);let re=new fe(V,new Nt({uniforms:{uColor:{value:new Re(1,.82,.55)},uOpacity:{value:.055}},vertexShader:jg,fragmentShader:qg,transparent:!0,depthWrite:!1,blending:hi,side:pt,fog:!1}));re.position.set(j,2.02-.775,0),re.renderOrder=5,a.lamps.add(re);let ne=new ci(16766880,1.1,4.5,1.8);ne.position.set(j,1.97,0),o.add(ne),a.lampLights.push(ne),a.lights.push(ne)}o.add(a.lamps);let F=new ta(16773330,14,7.5,1,.65,1.7);F.position.set(.02,it+2.25,-.02),F.target.position.set(0,it,0),F.castShadow=!0,F.shadow.mapSize.set(1024,1024),F.shadow.camera.near=.8,F.shadow.camera.far=5,F.shadow.bias=-6e-4,F.shadow.radius=3.2,o.add(F),o.add(F.target),a.lights.push(F);let B=new ci(16751701,2,5,1.8);B.position.set(0,2.45,-2),o.add(B),a.lights.push(B);let k=new Qs(16769725,2102027,.32);o.add(k),a.lights.push(k);{let j=Jp(!0),J=Jp(!1),se=(de,_e)=>new tt({map:de,transparent:!0,opacity:_e,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Z=se(j,.62),re=se(J,.55),ne=(de,_e,w,S,z,L,b=0,A=0)=>{let N=new fe(new dt(de,_e),w);N.position.set(S,z,L),N.rotation.set(0,b,A),N.renderOrder=2,o.add(N)};ne(10.9,.42,Z,0,.21,d+.034),ne(3.8,.4,Z,0,.2,-1.698),ne(6.3,.42,Z,-5.49,.21,.725,Math.PI/2),ne(6.3,.42,Z,5.49,.21,.725,-Math.PI/2),ne(.55,2.3,re,-5.22,2.25,d+.034),ne(.55,2.3,re,5.22,2.25,d+.034,0,Math.PI)}let X=s.droplets;X.repeat.set(2.2,1);let G=new He({color:11125714,roughness:.07,metalness:0,transparent:!0,opacity:.14,normalMap:X,normalScale:new ae(.45,.45),envMapIntensity:1.5,depthWrite:!1}),ee=new dt(Pn[0].xb-Pn[0].xa,Pn[0].yb-Pn[0].ya);for(let j of Pn){let J=new fe(ee,G);J.position.set((j.xa+j.xb)/2,(j.ya+j.yb)/2,mn+.012),J.renderOrder=1,o.add(J)}a.dropletTex=X,a.paneMat=G;{let j=new rt(.04,.034,.135,20,1,!1),J=new rt(.032,.027,.085,16,1,!1),se=[{x:-.95,z:-1.86,tint:[1,.8,.48],liquid:14256926},{x:.92,z:-1.9,tint:[.9,.97,1],liquid:10473696}];for(let Z of se){let re=new Nt({uniforms:{tRefr:{value:null},uRes:{value:new ae(1,1)},uTint:{value:new R(Z.tint[0],Z.tint[1],Z.tint[2])},uTime:{value:0}},vertexShader:Yg,fragmentShader:Zg,fog:!1});a.glassMats.push(re);let ne=new fe(j,re);ne.position.set(Z.x,1.06+.0675+.002,Z.z),ne.layers.set(1),o.add(ne);let de=new fe(J,new He({color:Z.liquid,roughness:.15,metalness:0,transparent:!0,opacity:.78,envMapIntensity:1}));de.position.set(Z.x,1.06+.045+.002,Z.z),de.layers.set(1),o.add(de)}}return a.update=(j,J)=>{X.offset.y=-(J*.02%1);for(let se of a.glassMats)se.uniforms.uTime.value=J},a}function ef(r){let e=new xt;r.add(e);let t=zh(5976854,.62),n=zh(3021068,.7),i=new He({map:Vg(),roughness:.95,metalness:0}),s=new fe(new lt(2.54,.03,1.27),i);s.position.set(0,it-.015,0),s.receiveShadow=!0,e.add(s);let a=.125,o=.08,c=it-.005,l=2.54/2-a-o,h=(2.54/2-a+o)/2;for(let T of[1,-1])for(let P of[1,-1]){let U=new fe(new lt(l,.1,Yt),t);U.position.set(P*h,c,T*(1.27/2+Yt/2)),U.castShadow=!0,U.receiveShadow=!0,e.add(U)}let u=1.27+2*Yt-2*a;for(let T of[1,-1]){let P=new fe(new lt(Yt,.1,u),t);P.position.set(T*(2.54/2+Yt/2),c,0),P.castShadow=!0,P.receiveShadow=!0,e.add(P)}let d=new fe(new lt(2.54+2*Yt+.02,.2,1.27+2*Yt+.02),n);d.position.set(0,it-.155,0),d.castShadow=!0,e.add(d);for(let T of[1,-1])for(let P of[1,-1]){let U=new fe(new lt(.15,.725,.15),n);U.position.set(T*(2.54/2+Yt-.28),.3625,P*(1.27/2+Yt-.26)),U.castShadow=!0,e.add(U)}let p=new tt({color:15918792}),m=new Li(.011,12),v=it+.0455,f=(T,P)=>{let U=new fe(m,p);U.rotation.x=-Math.PI/2,U.position.set(T,v,P),e.add(U)};for(let T of[1,-1])for(let P of[1,-1])for(let U of[.125,.25,.375])f(T*2.54*U,P*(1.27/2+Yt/2));for(let T of[1,-1])for(let P of[1,-1])f(T*(2.54/2+Yt/2),P*1.27*.25);let g=new He({color:744505,roughness:.9});for(let T of fs){let P=(T.ax+T.bx)/2,U=(T.ay+T.by)/2,D=Math.abs(T.by-T.ay)<1e-9,V=Math.abs(D?T.bx-T.ax:T.by-T.ay),W=-T.nx,O=T.ny,$=D?new lt(V,kh,_l):new lt(_l,kh,V),F=new fe($,g);F.position.set(on(P)+W*_l/2,it+kh/2,ln(U)+O*_l/2),F.castShadow=!0,F.receiveShadow=!0,e.add(F)}let x=new He({color:394758,roughness:.7}),_=new tt({color:197379});for(let T of fi){let P=on(T.x),U=ln(T.y),D=P,V=U,W=.088,O=.058;T.corner?(D+=Math.sign(P||1)*.05,V+=Math.sign(U||1)*.05):(V+=Math.sign(U||1)*(Yt/2),W=.07,O=.056);let $=new fe(new rt(W,W*.8,.12,20),x);$.position.set(D,it+.04-.06,V),e.add($);let F=new fe(new Li(O,22),_);F.rotation.x=-Math.PI/2,F.position.set(P,it+.0022,U),e.add(F)}let M=new fe(new dt(.004,1.27),new tt({color:16117980,transparent:!0,opacity:.5,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.set(-2.54/4,it+.0026,0),M.visible=!1,e.add(M);let E=new fe(new Li(.008,16),new tt({color:14472640,transparent:!0,opacity:.5,depthWrite:!1}));return E.rotation.x=-Math.PI/2,E.position.set(2.54/4,it+.0024,0),e.add(E),{headLine:M}}var Gh=(r,e,t)=>new R(r,e,t),Vh=-11.3,Wh=-4.3,Jg=-7.8,cn=.075,hs=-13.2,tf=-24,nf=4e4;function Kg(r){let[t,n]=Mt(128,128),[i,s]=Mt(128,128),a=n.createImageData(128,128),o=s.createImageData(128,128);for(let h=0;h<128;h++)for(let u=0;u<128;u++){let d=u/128,p=h/128,m=Dt(d*22,p*22,{octaves:2,seed:r+3,periodX:22,periodY:22}),v=$t(.54,.66,Dt(d*3,p*3,{octaves:3,seed:r+29,periodX:3,periodY:3})),f=$t(.72,.86,Dt(d*6+3,p*6,{octaves:2,seed:r+47,periodX:6,periodY:6})),g=(24+m*22)*(1-v*.35)*(1-f*.45),x=(h*128+u)*4;a.data[x]=g*.95,a.data[x+1]=g*.97,a.data[x+2]=g*1.04,a.data[x+3]=255;let _=Vt(Je(.82,.06,v)+(m-.5)*.14),M=Math.round(_*255);o.data[x]=M,o.data[x+1]=M,o.data[x+2]=M,o.data[x+3]=255}n.putImageData(a,0,0),s.putImageData(o,0,0);let c=St(t,{srgb:!0,aniso:8}),l=St(i,{aniso:8});return c.repeat.set(12,1),l.repeat.set(12,1),{map:c,roughnessMap:l}}function $g(r,e){let t=Kg(r),n=new He({map:t.map,roughnessMap:t.roughnessMap,roughness:1,metalness:0,color:16777215,envMapIntensity:.9}),i={tPlanar:{value:e?e.rt.texture:null},uPlanarMatrix:{value:e?e.textureMatrix:new Ae},uPlanarStrength:{value:1},uTime:{value:0}};return n.userData.wet=i,n.customProgramCacheKey=()=>"wetroad-v1",n.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
uniform sampler2D tPlanar;
uniform mat4 uPlanarMatrix;
uniform float uPlanarStrength;
uniform float uTime;`).replace("#include <opaque_fragment>",`
        {
          vec4 pc = uPlanarMatrix * vec4(vWPos.x, 0.0, vWPos.z, 1.0);
          if (pc.w > 0.0) {
            vec2 puv = pc.xy / pc.w;
            puv += vec2(
              sin(vWPos.x * 5.3 + vWPos.z * 1.7 + uTime * 0.9),
              cos(vWPos.z * 6.1 - vWPos.x * 1.3 - uTime * 0.7)
            ) * 0.0016;
            float wet = 1.0 - smoothstep(0.16, 0.72, roughnessFactor);
            float ndv = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0);
            float fres = 0.06 + 0.94 * pow(1.0 - ndv, 4.0);
            vec3 refl = texture2D(tPlanar, clamp(puv, vec2(0.002), vec2(0.998))).rgb;
            outgoingLight = mix(outgoingLight, refl, clamp(wet * (0.30 + 0.52 * fres), 0.0, 1.0) * uPlanarStrength);
          }
        }
        #include <opaque_fragment>`)},n}function rf(r,e,t,n,i,s,a,o,c){let h=t-e,u=i-n,d=a-s;r.quad([e,n,a],[h,0,0],[0,u,0],[0,0,1],o,1e6),r.quad([t,n,a],[0,0,-d],[0,u,0],[1,0,0],o,1e6),r.quad([e,n,s],[0,0,d],[0,u,0],[-1,0,0],o,1e6),r.quad([e,i,a],[h,0,0],[0,0,-d],[0,1,0],c,1e6)}function Qg(r,e,t){let n=new He({map:r,alphaTest:.42,side:pt,roughness:.85,metalness:0,envMapIntensity:.4}),i={uSunDir:{value:e.clone()},uSunColor:{value:new R(t[0],t[1],t[2])}};return n.customProgramCacheKey=()=>"leaf-sss-v1",n.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLeafWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLeafWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLeafWPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;`).replace("#include <opaque_fragment>",`
        {
          vec3 vd = normalize(vLeafWPos - cameraPosition);
          float bl = pow(clamp(dot(vd, uSunDir) * 0.5 + 0.5, 0.0, 1.0), 3.0);
          outgoingLight += diffuseColor.rgb * uSunColor * bl * 0.85;
        }
        #include <opaque_fragment>`)},n}function ev(){let[r,e]=Mt(128,56);return e.clearRect(0,0,128,56),e.fillStyle="#15161b",e.beginPath(),e.moveTo(6,44),e.lineTo(10,30),e.lineTo(34,26),e.lineTo(48,12),e.lineTo(84,12),e.lineTo(100,26),e.lineTo(120,30),e.lineTo(124,44),e.closePath(),e.fill(),e.fillStyle="rgba(180,190,210,0.35)",e.fillRect(52,15,30,9),e.fillStyle="#ffe7ae",e.fillRect(114,32,9,7),e.fillStyle="#ff3b2a",e.fillRect(5,32,6,7),St(r,{srgb:!0,clamp:!0})}function sf(r,e,t,n,i){let s=new fe(new dt(e,t),new tt({map:r.pool,transparent:!0,opacity:i,color:n,blending:hi,depthWrite:!1,toneMapped:!1}));return s.rotation.x=-Math.PI/2,s.renderOrder=3,s}function af(r,e={}){let t=(e.seed??7)|0,n=e.shared,i=e.planar||null,s=e.trimAtlas,a=e.sunDir||Gh(.28,.14,-.95).normalize(),o=e.sunColor||[1,.52,.26],c=e.onEvent||(()=>{}),l=new xt;l.name="city",r.add(l);let h=s.tiles,u=fn(t*7919+101),d=$g(t,i),p=new fe(new dt(80,Wh-Vh),d);p.rotation.x=-Math.PI/2,p.position.set(0,0,Jg),p.receiveShadow=!0,p.layers.set(2),p.name="road",l.add(p);let m=new He({map:s.map,bumpMap:s.heightMap,bumpScale:.03,roughnessMap:s.ormMap,metalnessMap:s.ormMap,roughness:1,metalness:1,envMapIntensity:.85});{let B=new Xn;B.box(40,cn,-2.45-Wh,0,cn/2,(Wh-2.45)/2,{tile:h.stone,top:h.stone,T:.9,skipBottom:!0}),B.box(40,cn,Vh-hs,0,cn/2,(hs+Vh)/2,{tile:h.stone,top:h.stone,T:.9,skipBottom:!0});let k=Fi(B,m,{receive:!0});k.name="sidewalks",l.add(k)}let v=Yp(t),f=new He({map:v.map,emissiveMap:v.emissiveMap,emissive:16777215,emissiveIntensity:1.35,roughness:.92,metalness:0,envMapIntensity:.35}),g=new tt({map:v.map}),x=v.tiles,_=[];{let B=fn(t*7+19),k=["low","mid","high","tile"],X=-31,G=0;for(;X<31;){let ee=new Xn,j=X+15;for(;X<j&&X<31;){let se=k[Math.floor(B()*k.length)],Z=(se==="low"?5.5:se==="mid"?6.4:se==="high"?6.8:5.2)+B()*2.2,re=se==="low"?6.6+B()*1.8:se==="mid"?10.5+B()*2.6:se==="high"?15+B()*4.5:8.2+B()*2,ne=X,de=X+Z;rf(ee,ne,de,cn,cn+re,hs-4.2,hs,x[se],x.roof),_.push(new Jt(Gh(ne,cn,hs-4.2),Gh(de,cn+re,hs))),X=de+B()*.35}let J=Fi(ee,f,{receive:!0});J.name="front-chunk-"+G++,l.add(J),X+=.15}}let M=[];{let B=fn(t*11+5),k=-38,X=0;for(;k<38;){let G=7+B()*5,ee=17+B()*17,j=["mid","high","tile"][X%3],J=new Xn;rf(J,k,k+G,cn,cn+ee,tf-5,tf,x[j],x.roof);let se=Fi(J,g,{});se.name="back-"+X;let Z=se.geometry.boundingSphere;M.push({object:se,sphere:new Kt(Z.center.clone().multiplyScalar(se.scale.x),Z.radius*se.scale.x)}),l.add(se),k+=G+.4+B()*1.6,X++}}{let B=Zp(t),k=new fe(new dt(76,15),new tt({map:B,transparent:!0,depthWrite:!1,color:10130342}));k.position.set(0,8,-40),k.renderOrder=-4,l.add(k);let X=new fe(new dt(120,23),new tt({map:B,transparent:!0,depthWrite:!1,color:7104384,opacity:.9}));X.position.set(6,12,-58),X.renderOrder=-5,l.add(X)}let E=[-6.6,.6,7.8];{let B=new Xn;for(let j of E)B.box(.28,.36,.28,j,.18,-4.06,{tile:h.metal,T:.3}),B.box(.085,4.5,.085,j,2.3,-4.06,{tile:h.metal,T:.5,skipBottom:!0}),B.box(.07,.07,.86,j,4.5,-4.47,{tile:h.metal,T:.3}),B.box(.24,.09,.36,j,4.46,-4.92,{tile:h.metal,T:.3});let k=Fi(B,vl(s),{});k.name="lamps",l.add(k);let X=new tt({color:16765578,toneMapped:!1}),G=new lt(.2,.035,.3),ee=new oi({map:n.glow,color:16761466,blending:hi,depthWrite:!1,transparent:!0,opacity:.85});for(let j=0;j<E.length;j++){let J=E[j],se=new fe(G,X);se.position.set(J,4.4,-4.92),l.add(se);let Z=new Ci(ee);Z.position.set(J,4.34,-4.92),Z.scale.setScalar(1.7),l.add(Z);let re=sf(n,5.4,3.6,16756832,.5);if(re.position.set(J,.014,-5.6),l.add(re),j<2){let ne=new ci(16756838,22,16,2);ne.position.set(J,4.25,-4.9),l.add(ne)}}}{let B=Qg(n.foliage,a,o),k=new He({color:3811096,roughness:.95}),X=new tt({map:n.treeBill,alphaTest:.45,side:pt,color:12103838,fog:!0}),G=new rt(.09,.15,2.4,8),ee=new dt(2.1,2.1),j=[-7.4,3.4,10.6];for(let J=0;J<j.length;J++){let se=j[J],Z=-12.35,re=new jr;re.position.set(se,cn,Z);let ne=new xt,de=new fe(G,k);de.position.y=1.2,ne.add(de);let _e=fn(t+J*41);for(let b=0;b<4;b++){let A=new fe(ee,B),N=b/4*Math.PI+_e()*.4;A.position.set((_e()-.5)*.5,2.5+_e()*.6,(_e()-.5)*.5),A.rotation.y=N,ne.add(A)}re.addLevel(ne,0);let w=new xt,S=new fe(ee,B);S.scale.setScalar(1.25),S.position.y=2.9;let z=new fe(ee,B);z.scale.setScalar(1.25),z.position.y=2.9,z.rotation.y=Math.PI/2,w.add(S,z),re.addLevel(w,24);let L=new fe(new dt(2.4,4),X);L.position.y=2,re.addLevel(L,42),l.add(re)}}let T=[];{let B=ev(),k=new He({color:1118484,roughness:.85}),X=new He({color:1712684,roughness:.15,metalness:.4,envMapIntensity:1.3}),G=new tt({color:16774093,toneMapped:!1}),ee=new tt({color:16722458,toneMapped:!1}),j=new oi({map:n.glow,color:16767392,blending:hi,depthWrite:!1,transparent:!0,opacity:.9}),J=new lt(4.1,.62,1.72),se=new lt(2,.52,1.56),Z=new rt(.31,.31,.24,14);Z.rotateX(Math.PI/2);let re=new lt(.05,.12,.28),ne=new lt(.05,.1,.3),de=new dt(4.6,1.8),_e=new tt({map:B,alphaTest:.35,side:pt,transparent:!0,fog:!0}),w=[9051935,2574716,14078144,2898478,7236210],S=[-6.55,-8.9],z=[{lane:0,x:-22,v:7.5},{lane:1,x:14,v:9},{lane:0,x:20,v:6.2},{lane:1,x:-4,v:8.2}];for(let L=0;L<z.length;L++){let b=z[L],A=b.lane===0?1:-1,N=w[L%w.length],I=new xt;I.rotation.y=A<0?Math.PI:0;let te=new He({color:N,roughness:.3,metalness:.55,envMapIntensity:1.25}),q=new fe(J,te);q.position.y=.62,I.add(q);let Y=new fe(se,X);Y.position.set(-.15,1.14,0),I.add(Y);for(let Me of[-1.3,1.3])for(let Te of[-.82,.82]){let Ue=new fe(Z,k);Ue.position.set(Me,.31,Te),I.add(Ue)}for(let Me of[-.55,.55]){let Te=new fe(re,G);Te.position.set(2.06,.68,Me),I.add(Te);let Ue=new Ci(j);Ue.position.set(2.16,.68,Me),Ue.scale.setScalar(.95),I.add(Ue)}let he=new fe(ne,ee);he.position.set(-2.06,.7,0),I.add(he);let me=sf(n,5.6,2.7,16767400,.55);me.position.set(4.6,.022,0),I.add(me);let ce=new jr;ce.addLevel(I,0);let xe=new fe(de,_e);xe.position.y=.9,ce.addLevel(xe,46),ce.position.set(b.x,0,S[b.lane]),l.add(ce),T.push({lod:ce,mesh:I,x:b.x,z:S[b.lane],v:b.v,dir:A,lastSign:Math.sign(b.x),lane:b.lane})}}let P=[];{let B=new tt({color:14474196,side:pt,fog:!0}),k=new tt({color:15790056,fog:!0}),X=new dt(.62,.2);X.translate(.31,0,0);let G=new kt(.09,8,6);G.scale(2.2,.9,.9);for(let ee=0;ee<3;ee++){let j=new xt,J=new fe(G,k);j.add(J);let se=new fe(X,B);j.add(se);let Z=new fe(X,B);Z.rotation.y=Math.PI,j.add(Z),j.scale.setScalar(1.25),l.add(j),P.push({g:j,wl:se,wr:Z,cx:-6+ee*6.5,cy:5.2+ee*.9,cz:-10.5-ee*1.5,rx:4+ee*1.3,rz:2.2+ee*.6,sp:(.32+ee*.07)*(ee%2?-1:1),ph:ee*2.1,flap:6.5+ee*.8,nextCall:3+ee*4.1})}}let U=null;{let k=new Float32Array(2700),X=new Float32Array(900),G=fn(t*3+71);for(let J=0;J<900;J++)k[J*3]=-15+G()*30,k[J*3+1]=G()*6.5,k[J*3+2]=-4.2-G()*9.3,X[J]=6.2+G()*3.6;let ee=new nt;ee.setAttribute("position",new ot(k,3));let j=new Ii({map:n.streak,size:.24,transparent:!0,opacity:.42,depthWrite:!1,color:12570846,sizeAttenuation:!0});U=new $i(ee,j),U.frustumCulled=!1,l.add(U)}let D=null;{let B=new dt(.05,.032),k=new tt({map:n.leaf,color:9342606,alphaTest:.35,side:pt}),X=new li(B,k,nf),G=new _t,ee=new Re,j=[16777215,14862732,12159570,10469242,8362600,13672560],J=fn(t*17+9),se=[{w:.35,x0:-14,x1:14,z0:-4.25,z1:-2.55,y:cn+.004},{w:.15,x0:-14,x1:14,z0:-5.2,z1:-4.3,y:.006},{w:.3,x0:-14,x1:14,z0:-13.1,z1:-11.35,y:cn+.004},{w:.075,x0:-14,x1:14,z0:-11.3,z1:-10.6,y:.006},{w:.125,x0:-14,x1:14,z0:-10.6,z1:-5.2,y:.006}];for(let Z=0;Z<nf;Z++){let re=J(),ne=0;for(;ne<se.length-1&&re>se[ne].w;)re-=se[ne].w,ne++;let de=se[ne];G.position.set(de.x0+J()*(de.x1-de.x0),de.y+J()*.004,de.z0+J()*(de.z1-de.z0)),G.rotation.set(-Math.PI/2,0,J()*pr);let _e=.55+J()*1.15;G.scale.set(_e,_e,_e),G.updateMatrix(),X.setMatrixAt(Z,G.matrix),ee.setHex(j[Math.floor(J()*j.length)]),X.setColorAt(Z,ee)}X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0),X.computeBoundingSphere(),X.name="debris-40k",l.add(X),D=X}let V=d.userData.wet,W=0,O=0;function $(B,k,X){V.tPlanar.value=i?i.rt.texture:null,V.uTime.value=k;for(let G of T){G.x+=G.v*G.dir*B,G.x>44?G.x=-44:G.x<-44&&(G.x=44),G.lod.position.x=G.x;let ee=Math.sign(G.x);ee!==G.lastSign&&Math.abs(G.x)<12&&c("car",{pan:Vt((G.x+10)/20)*2-1,speed:G.v}),G.lastSign=ee}for(let G of P){let ee=k*G.sp+G.ph;G.g.position.set(G.cx+Math.cos(ee)*G.rx,G.cy+Math.sin(ee*2.1)*.45,G.cz+Math.sin(ee)*G.rz),G.g.rotation.y=-ee+(G.sp>0?Math.PI:0),G.g.rotation.z=Math.sin(ee*1.3)*.18;let j=Math.sin(k*G.flap+G.ph)*.55;G.wl.rotation.z=j,G.wr.rotation.z=-j,G.nextCall-=B,G.nextCall<=0&&(G.nextCall=5+u()*8,c("gull",{pan:Vt((G.g.position.x+12)/24)*2-1}))}if(U){let G=U.geometry.attributes.position.array;for(let ee=0;ee<G.length;ee+=3)G[ee]+=.55*B,G[ee+1]-=(6.2+ee/3%7*.5)*B,G[ee+1]<.02&&(G[ee+1]+=6.5,G[ee]=-15+((G[ee]*7.31+1e3)%30+30)%30),G[ee]>=15&&(G[ee]-=30);U.geometry.attributes.position.needsUpdate=!0}}function F(B){return W++%6!==0||(O=Xp(B,_,M)),O}return{group:l,cars:T,gulls:P,occluders:_,occludees:M,update:$,cull:F,get culled(){return O},debris:D}}var tv=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,of=`
float linZ(float d, float n, float f) {
  float z = d * 2.0 - 1.0;
  return (2.0 * n * f) / (f + n - z * (f - n));
}`,nv=`
varying vec2 vUv;
uniform sampler2D tSrc;
void main() { gl_FragColor = texture2D(tSrc, vUv); }`,iv=`
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uThreshold;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-0.5, 0.5)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(0.5, 0.5)).rgb;
  c = min(c * 0.25, vec3(24.0));
  float l = max(c.r, max(c.g, c.b));
  float w = max(l - uThreshold, 0.0) / max(l, 1e-4);
  gl_FragColor = vec4(c * w, 1.0);
}`,rv=`
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uDir;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 0.227027;
  vec2 o1 = uDir * 1.384615;
  vec2 o2 = uDir * 3.230769;
  c += (texture2D(tSrc, vUv + o1).rgb + texture2D(tSrc, vUv - o1).rgb) * 0.316216;
  c += (texture2D(tSrc, vUv + o2).rgb + texture2D(tSrc, vUv - o2).rgb) * 0.070270;
  gl_FragColor = vec4(c, 1.0);
}`,sv=`
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,av=`
varying vec2 vUv;
uniform sampler2D tDepth;
uniform vec2 uTanHalf;
uniform float uNear, uFar, uRadius, uTime;
${of}
vec3 vpos(vec2 uv, float z) {
  return vec3((uv.x * 2.0 - 1.0) * uTanHalf.x * z, (uv.y * 2.0 - 1.0) * uTanHalf.y * z, -z);
}
float hash12(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
void main() {
  float z0 = linZ(texture2D(tDepth, vUv).x, uNear, uFar);
  if (z0 > uFar * 0.9) { gl_FragColor = vec4(1.0); return; }
  vec3 p0 = vpos(vUv, z0);
  float rot = hash12(gl_FragCoord.xy + fract(uTime) * 97.0) * 6.2831853;
  float occ = 0.0;
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float ang = rot + fi * 2.399963;
    float r = sqrt((fi + 0.5) / 8.0) * uRadius;
    vec3 sp = p0 + vec3(cos(ang) * r, sin(ang) * r, 0.0);
    vec2 suv = vec2(sp.x / (uTanHalf.x * z0), sp.y / (uTanHalf.y * z0)) * 0.5 + 0.5;
    if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) continue;
    float z1 = linZ(texture2D(tDepth, suv).x, uNear, uFar);
    float dz = z0 - z1;
    float rc = clamp(uRadius / max(abs(dz), 1e-3), 0.0, 1.0);
    occ += step(0.025, dz) * rc;
  }
  float ao = 1.0 - clamp(occ / 8.0, 0.0, 1.0) * 1.15;
  gl_FragColor = vec4(vec3(clamp(ao, 0.25, 1.0)), 1.0);
}`,ov=`
varying vec2 vUv;
uniform sampler2D tScene, tDepth, tBloom, tDof, tAO, tVel;
uniform float uHasVel, uNear, uFar, uFocus, uDofScale, uBloom, uAO, uExposure, uVelStr, uTime, uGrain, uVignette, uSharp;
uniform vec2 uTexel;
${of}
void main() {
  vec2 uv = vUv;
  vec3 col = texture2D(tScene, uv).rgb;
  if (uHasVel > 0.5) {
    vec2 vel = texture2D(tVel, uv).rg;
    if (dot(vel, vel) > 1e-8) {
      vec2 off = vel * uVelStr;
      vec3 acc = col;
      acc += texture2D(tScene, clamp(uv - off * 0.5, 0.0, 1.0)).rgb;
      acc += texture2D(tScene, clamp(uv - off, 0.0, 1.0)).rgb;
      col = acc * 0.3333333;
    }
  }
  float z = linZ(texture2D(tDepth, uv).x, uNear, uFar);
  float coc = clamp(abs(z - uFocus) / (z + uFocus) * uDofScale, 0.0, 1.0);
  vec3 blur = texture2D(tDof, uv).rgb;
  col = mix(col, blur, smoothstep(0.15, 0.9, coc));
  if (uSharp > 0.001) {
    vec3 nb = col;
    nb += texture2D(tScene, clamp(uv + vec2(uTexel.x, 0.0), 0.0, 1.0)).rgb;
    nb += texture2D(tScene, clamp(uv - vec2(uTexel.x, 0.0), 0.0, 1.0)).rgb;
    nb += texture2D(tScene, clamp(uv + vec2(0.0, uTexel.y), 0.0, 1.0)).rgb;
    nb += texture2D(tScene, clamp(uv - vec2(0.0, uTexel.y), 0.0, 1.0)).rgb;
    col = max(col + (col * 5.0 - nb) * (uSharp * 0.25), vec3(0.0));
  }
  col *= mix(1.0, texture2D(tAO, uv).r, uAO);
  col += texture2D(tBloom, uv).rgb * uBloom;
  col *= uExposure;
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, 1.1);
  col *= mix(vec3(0.92, 0.98, 1.08), vec3(1.06, 1.0, 0.92), smoothstep(0.04, 0.7, l));
  col = max(col, vec3(0.0));
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = clamp(col, 0.0, 1.0);
  vec2 q = uv - 0.5;
  col *= 1.0 - dot(q, q) * uVignette;
  col = pow(col, vec3(1.0 / 2.2));
  float n = fract(sin(dot(uv * vec2(1920.0, 1080.0) + fract(uTime) * 60.0, vec2(12.9898, 78.233))) * 43758.5453);
  col += (n - 0.5) * uGrain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,lv=`
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec2 uv = vUv;
  vec3 rgbM = texture2D(tSrc, uv).rgb;
  vec3 rgbNW = texture2D(tSrc, uv + vec2(-1.0, -1.0) * uTexel).rgb;
  vec3 rgbNE = texture2D(tSrc, uv + vec2(1.0, -1.0) * uTexel).rgb;
  vec3 rgbSW = texture2D(tSrc, uv + vec2(-1.0, 1.0) * uTexel).rgb;
  vec3 rgbSE = texture2D(tSrc, uv + vec2(1.0, 1.0) * uTexel).rgb;
  float lNW = luma(rgbNW), lNE = luma(rgbNE), lSW = luma(rgbSW), lSE = luma(rgbSE), lM = luma(rgbM);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  vec2 dir;
  dir.x = -((lNW + lNE) - (lSW + lSE));
  dir.y = ((lNW + lSW) - (lNE + lSE));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
  float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcpDirMin, vec2(-8.0), vec2(8.0)) * uTexel;
  vec3 rgbA = 0.5 * (texture2D(tSrc, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tSrc, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 rgbB = rgbA * 0.5 + 0.25 * (texture2D(tSrc, uv + dir * -0.5).rgb + texture2D(tSrc, uv + dir * 0.5).rgb);
  float lB = luma(rgbB);
  gl_FragColor = vec4((lB < lMin || lB > lMax) ? rgbA : rgbB, 1.0);
}`,cv=`
uniform mat4 uPrevModel;
uniform mat4 uPrevVP;
varying vec2 vVel;
void main() {
  vec4 cur = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec4 prev = uPrevVP * uPrevModel * vec4(position, 1.0);
  vec2 a = cur.xy / max(abs(cur.w), 1e-4) * sign(cur.w + 1e-6);
  vec2 b = prev.xy / max(abs(prev.w), 1e-4) * sign(prev.w + 1e-6);
  vVel = clamp((a - b) * 0.5, -0.22, 0.22);
  gl_Position = cur;
}`,hv=`
varying vec2 vVel;
void main() { gl_FragColor = vec4(vVel, 0.0, 1.0); }`,Xh=class{constructor(e=.002,t=!0){this.y=e,this.rt=new rn(4,4,{type:t?Cn:qt,format:zt,minFilter:Lt,magFilter:Lt,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),this.camera=new At,this.camera.layers.set(0),this.textureMatrix=new Ae,this.tick=0,this._f=new R,this._u=new R,this._p=new R,this._t=new R,this._plane=new dn,this._clip=new Ze,this._q=new Ze,this._n=new R(0,1,0),this._c=new R(0,0,0)}setSize(e,t){this.rt.setSize(e,t)}update(e,t,n){if((this.tick++&1)!==0)return;n.updateMatrixWorld(),n.getWorldPosition(this._p);let i=this.camera;i.position.set(this._p.x,2*this.y-this._p.y,this._p.z),this._f.set(0,0,-1).applyQuaternion(n.quaternion),this._u.set(0,1,0).applyQuaternion(n.quaternion),this._t.set(i.position.x+this._f.x,i.position.y-this._f.y,i.position.z+this._f.z),i.up.set(this._u.x,-this._u.y,this._u.z),i.lookAt(this._t),i.fov=n.fov,i.aspect=n.aspect,i.near=n.near,i.far=n.far,i.updateProjectionMatrix(),i.updateMatrixWorld(),this._plane.setFromNormalAndCoplanarPoint(this._n,this._c.set(0,this.y,0)).applyMatrix4(i.matrixWorldInverse);let s=this._clip.set(this._plane.normal.x,this._plane.normal.y,this._plane.normal.z,this._plane.constant),a=i.projectionMatrix,o=this._q;o.x=(Math.sign(s.x)+a.elements[8])/a.elements[0],o.y=(Math.sign(s.y)+a.elements[9])/a.elements[5],o.z=-1,o.w=(1+a.elements[10])/a.elements[14],s.multiplyScalar(2/s.dot(o)),a.elements[2]=s.x,a.elements[6]=s.y,a.elements[10]=s.z+1,a.elements[14]=s.w,this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(a).multiply(i.matrixWorldInverse),e.setRenderTarget(this.rt),e.clear(!0,!0,!0),e.render(t,i)}},yl=class{constructor(e,t,n,i={}){this.renderer=e,this.scene=t,this.camera=n;let s=e.getContext();this.hdr=!!(s.getExtension("EXT_color_buffer_half_float")||s.getExtension("EXT_color_buffer_float")),this.useVel=this.hdr,this.w=0,this.h=0,this.time=0,this.focus=2,this.exposure=1,this.bloom=.16,this.aoStrength=.5,this.grain=.012,this.vignette=.35,this.dofScale=0,this.velStrength=.45,this.sharp=.5,this.refraction=!1,this.movers=[],this.prevVP=new Ae,this.curVP=new Ae,this.prevVPValid=!1,this.tanHalf=new ae(1,1),this._v2=new ae,this.planar=i.planar===!1?null:new Xh(i.planarY??.002,this.hdr),e.setClearColor(0,1),this.fsScene=new Ri,this.fsCam=new ir(-1,1,1,-1,0,1),this.fsMesh=new fe(new dt(2,2),null),this.fsMesh.frustumCulled=!1,this.fsScene.add(this.fsMesh);let a=(o,c,l={})=>new Nt({uniforms:c,vertexShader:tv,fragmentShader:o,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,...l});this.copyMat=a(nv,{tSrc:{value:null}}),this.brightMat=a(iv,{tSrc:{value:null},uTexel:{value:new ae},uThreshold:{value:1}}),this.blurMat=a(rv,{tSrc:{value:null},uDir:{value:new ae}}),this.downMat=a(sv,{tSrc:{value:null},uTexel:{value:new ae}}),this.aoMat=a(av,{tDepth:{value:null},uTanHalf:{value:new ae(1,1)},uNear:{value:.04},uFar:{value:140},uRadius:{value:.26},uTime:{value:0}}),this.finalMat=a(ov,{tScene:{value:null},tDepth:{value:null},tBloom:{value:null},tDof:{value:null},tAO:{value:null},tVel:{value:null},uHasVel:{value:0},uNear:{value:.04},uFar:{value:140},uFocus:{value:2},uDofScale:{value:0},uBloom:{value:.16},uAO:{value:.5},uExposure:{value:1},uVelStr:{value:.45},uTime:{value:0},uGrain:{value:.012},uVignette:{value:.35},uTexel:{value:new ae(1,1)},uSharp:{value:.5}}),this.fxaaMat=a(lv,{tSrc:{value:null},uTexel:{value:new ae}}),this.velScene=new Ri,this.movers=[],this.sizes=[]}setSize(e,t){if(e=Math.max(2,Math.floor(e)),t=Math.max(2,Math.floor(t)),e===this.w&&t===this.h)return;this.w=e,this.h=t,this.hw=Math.max(2,Math.ceil(e/2)),this.hh=Math.max(2,Math.ceil(t/2)),this.qw=Math.max(2,Math.ceil(e/4)),this.qh=Math.max(2,Math.ceil(t/4));for(let a of this.sizes)a.depthTexture&&(a.depthTexture.dispose(),a.depthTexture=null),a.dispose();this.sizes=[];let n=this.hdr?Cn:qt,i=(a,o,c={})=>{let l=new rn(a,o,{type:c.type??n,format:zt,minFilter:Lt,magFilter:Lt,depthBuffer:!!c.depth,stencilBuffer:!1,generateMipmaps:!1});return this.sizes.push(l),l},s=new Qi(e,t);s.minFilter=nn,s.magFilter=nn,this.rtScene=i(e,t,{depth:!0}),this.rtScene.depthTexture=s,this.rtRefr=i(this.hw,this.hh),this.rtVel=i(this.hw,this.hh),this.rtBright=i(this.qw,this.qh),this.rtBlurA=i(this.qw,this.qh),this.rtBlurB=i(this.qw,this.qh),this.rtDofA=i(this.hw,this.hh),this.rtDofB=i(this.hw,this.hh),this.rtAO=i(this.hw,this.hh,{type:qt}),this.rtFinal=i(e,t,{type:qt}),this.planar&&this.planar.setSize(this.qw,this.qh)}addMover(e,t){let n=new Nt({uniforms:{uPrevModel:{value:new Ae},uPrevVP:{value:new Ae}},vertexShader:cv,fragmentShader:hv,depthTest:!1,depthWrite:!1,side:pt,toneMapped:!1,fog:!1,blending:Vn}),i=new fe(t,n);i.frustumCulled=!1,this.velScene.add(i),this.movers.push({src:e,proxy:i,mat:n,prev:new Ae,init:!1})}clearMovers(){for(let e of this.movers)this.velScene.remove(e.proxy),e.mat.dispose();this.movers.length=0}_quad(e,t){this.fsMesh.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.fsScene,this.fsCam)}_blur(e,t,n,i,s,a){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.uDir.value.set(a/i,0),this._quad(this.blurMat,t),this.blurMat.uniforms.tSrc.value=t.texture,this.blurMat.uniforms.uDir.value.set(0,a/s),this._quad(this.blurMat,n)}render(){let e=this.renderer,t=this.scene,n=this.camera;if(!this.rtScene)return;if(e.autoClear=!0,n.layers.set(0),n.layers.enable(2),this.planar&&this.planar.update(e,t,n),e.setRenderTarget(this.rtScene),e.clear(!0,!0,!0),e.render(t,n),this.refraction){this.copyMat.uniforms.tSrc.value=this.rtScene.texture,this._quad(this.copyMat,this.rtRefr),n.layers.set(1);let a=t.background;t.background=null,e.autoClear=!1,e.setRenderTarget(this.rtScene),e.render(t,n),e.autoClear=!0,t.background=a}if(n.layers.set(0),this.curVP.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.useVel&&this.movers.length){for(let o of this.movers){let c=o.src;o.proxy.position.copy(c.position),o.proxy.quaternion.copy(c.quaternion)}this.velScene.updateMatrixWorld(!0);let a=this.prevVPValid?this.prevVP:this.curVP;for(let o of this.movers)o.init||(o.prev.copy(o.proxy.matrixWorld),o.init=!0),o.mat.uniforms.uPrevModel.value.copy(o.prev),o.mat.uniforms.uPrevVP.value.copy(a);e.setRenderTarget(this.rtVel),e.render(this.velScene,n);for(let o of this.movers)o.prev.copy(o.proxy.matrixWorld)}this.prevVP.copy(this.curVP),this.prevVPValid=!0,this.brightMat.uniforms.tSrc.value=this.rtScene.texture,this.brightMat.uniforms.uTexel.value.set(1/this.w,1/this.h),this._quad(this.brightMat,this.rtBright),this._blur(this.rtBright,this.rtBlurA,this.rtBlurB,this.qw,this.qh,1.25),this.downMat.uniforms.tSrc.value=this.rtScene.texture,this.downMat.uniforms.uTexel.value.set(1/this.w,1/this.h),this._quad(this.downMat,this.rtDofB),this.blurMat.uniforms.tSrc.value=this.rtDofB.texture,this.blurMat.uniforms.uDir.value.set(1.1/this.hw,0),this._quad(this.blurMat,this.rtDofA),this.blurMat.uniforms.tSrc.value=this.rtDofA.texture,this.blurMat.uniforms.uDir.value.set(0,1.1/this.hh),this._quad(this.blurMat,this.rtDofB);let i=Math.tan(n.fov*Math.PI/360);this.tanHalf.set(i*n.aspect,i),this.aoMat.uniforms.tDepth.value=this.rtScene.depthTexture,this.aoMat.uniforms.uTanHalf.value.copy(this.tanHalf),this.aoMat.uniforms.uNear.value=n.near,this.aoMat.uniforms.uFar.value=n.far,this.aoMat.uniforms.uTime.value=this.time,this._quad(this.aoMat,this.rtAO);let s=this.finalMat.uniforms;s.tScene.value=this.rtScene.texture,s.tDepth.value=this.rtScene.depthTexture,s.tBloom.value=this.rtBlurB.texture,s.tDof.value=this.rtDofB.texture,s.tAO.value=this.rtAO.texture,s.tVel.value=this.rtVel.texture,s.uHasVel.value=this.useVel&&this.movers.length?1:0,s.uNear.value=n.near,s.uFar.value=n.far,s.uFocus.value=this.focus,s.uDofScale.value=this.dofScale,s.uBloom.value=this.bloom,s.uAO.value=this.aoStrength,s.uExposure.value=this.exposure,s.uVelStr.value=this.velStrength,s.uTime.value=this.time,s.uGrain.value=this.grain,s.uVignette.value=this.vignette,s.uTexel.value.set(1/this.w,1/this.h),s.uSharp.value=this.sharp,this._quad(this.finalMat,this.rtFinal),this.fxaaMat.uniforms.tSrc.value=this.rtFinal.texture,this.fxaaMat.uniforms.uTexel.value.set(1/this.w,1/this.h),this._quad(this.fxaaMat,null),n.layers.set(0),n.layers.enable(1),n.layers.enable(2)}};var lf={local:{x:1.95,z:1.38},other:{x:0,z:-1.12}};function uv(r){if(typeof document>"u"||!r)return null;let e=null;try{e=document.createElement("canvas"),e.width=320,e.height=80}catch{return null}let t=e.getContext&&e.getContext("2d");if(!t)return null;let n=String(r).slice(0,12);t.fillStyle="rgba(10, 6, 4, 0.72)";let i=26,s=320,a=76;t.beginPath(),t.moveTo(i,2),t.lineTo(s-i,2),t.arcTo(s-2,2,s-2,i,i),t.lineTo(s-2,a-i),t.arcTo(s-2,a-2,s-i,a-2,i),t.lineTo(i,a-2),t.arcTo(2,a-2,2,a-i,i),t.lineTo(2,i),t.arcTo(2,2,i,2,i),t.closePath(),t.fill(),t.font="700 38px Arial, Helvetica, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#f8eedc",t.fillText(n,s/2,a/2+2);let o=new pn(e);return o.colorSpace=gt,o.anisotropy=4,o}function cf({name:r="",shirt:e=2977443,pants:t=2501169,skin:n=12946270,hair:i=2299664}={}){let s=new xt,a=new He({color:e,roughness:.86}),o=new He({color:t,roughness:.92}),c=new He({color:n,roughness:.72}),l=new He({color:i,roughness:.95}),h=new He({color:1709844,roughness:.82}),u=new He({color:1314828,roughness:.4}),d=(E,T,P,U,D,V=!0)=>{let W=new fe(E,T);return W.position.set(P,U,D),W.castShadow=V,W.receiveShadow=!1,s.add(W),W},p=new lt(.115,.075,.27);d(p,h,-.095,.038,.035),d(p,h,.095,.038,.035);let m=new rt(.072,.085,.84,10);d(m,o,-.095,.5,0),d(m,o,.095,.5,0),d(new lt(.37,.18,.21),o,0,.95,0),d(new Yr(.195,.24,4,14),a,0,1.24,0).scale.set(1,1,.62);for(let E of[-1,1]){let T=d(new rt(.052,.06,.6,10),a,E*.255,1.19,0);T.rotation.z=E*.1,d(new kt(.055,10,8),c,E*.292,.875,.012,!1)}d(new rt(.058,.062,.09,10),c,0,1.51,0),d(new kt(.125,18,14),c,0,1.63,0).scale.set(.94,1.08,.98),d(new kt(.132,18,10,0,Math.PI*2,0,Math.PI*.52),l,0,1.66,-.012,!1).scale.set(.96,1,1);let x=new kt(.0155,8,6);for(let E of[-1,1]){let T=new fe(x,u);T.position.set(E*.043,1.648,.117),s.add(T)}let _=null,M=uv(r);return M&&(_=new Ci(new oi({map:M,transparent:!0,depthWrite:!1})),_.position.set(0,2.02,0),_.scale.set(.72,.18,1),_.renderOrder=4,s.add(_)),{group:s,label:_}}var hf=!1;function dv(){if(!hf){hf=!0;try{let r=Fe.shadowmap_pars_fragment,e=r.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),t=r.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )");if(e<0||t<=e)return;let n=`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
		vec2 pcssTexel = vec2( 1.0 ) / shadowMapSize;
		float pcssSearch = max( 3.0, shadowRadius * 4.0 );
		float pcssSum = 0.0;
		float pcssBlockers = 0.0;
		for ( int i = 0; i < 16; i ++ ) {
			float fi = float( i );
			float ang = fi * 2.39996323;
			float rad = sqrt( ( fi + 0.5 ) / 16.0 ) * pcssSearch;
			vec2 off = vec2( cos( ang ), sin( ang ) ) * rad * pcssTexel;
			float d = unpackRGBAToDepth( texture2D( shadowMap, shadowCoord.xy + off ) );
			if ( d < shadowCoord.z ) { pcssSum += d; pcssBlockers += 1.0; }
		}
		if ( pcssBlockers < 0.5 ) {
			shadow = 1.0;
		} else {
			float pcssDist = shadowCoord.z - pcssSum / pcssBlockers;
			float pcssPen = clamp( pcssDist * shadowRadius * 26.0, 1.0, 16.0 );
			float pcssLit = 0.0;
			for ( int i = 0; i < 16; i ++ ) {
				float fi = float( i );
				float ang = fi * 2.39996323 + 1.7;
				float rad = sqrt( ( fi + 0.5 ) / 16.0 ) * pcssPen;
				vec2 off = vec2( cos( ang ), sin( ang ) ) * rad * pcssTexel;
				pcssLit += texture2DCompare( shadowMap, shadowCoord.xy + off, shadowCoord.z );
			}
			shadow = pcssLit / 16.0;
		}
	`;Fe.shadowmap_pars_fragment=r.slice(0,e)+n+r.slice(t)}catch{}}}var gn=(r,e,t)=>new R(r,e,t),pv=gn(1,0,0),fv=gn(0,0,1),mv=gn(0,1,0),uf=gn(0,1,0),df=new jt,pf=new jt,ff=new jt,vf=gn(0,0,1),jh=gn(0,0,0),mf=new ae,qh=new ia,gv=["#f4efe0","#f2c21a","#1f4fd1","#d62f2f","#7a2fb8","#ef7a1c","#1f9e4a","#8a1f2c","#161616","#f2c21a","#1f4fd1","#d62f2f","#7a2fb8","#ef7a1c","#1f9e4a","#8a1f2c"];function vv(r){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),n=gv[r],i=a=>{t.fillStyle="#f6f2e6",t.beginPath(),t.arc(a,128,58,0,Math.PI*2),t.fill(),t.fillStyle="#101010",t.font="bold 74px Arial, Helvetica, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(String(r),a,132)};r===0?(t.fillStyle=n,t.fillRect(0,0,512,256),t.fillStyle="#c8372d",t.beginPath(),t.arc(256,128,9,0,Math.PI*2),t.fill()):r<=8?(t.fillStyle=n,t.fillRect(0,0,512,256),i(128),i(384)):(t.fillStyle="#f6f2e6",t.fillRect(0,0,512,256),t.fillStyle=n,t.fillRect(0,62,512,132),i(128),i(384));let s=new pn(e);return s.colorSpace=gt,s.anisotropy=4,s}var Ml=class{constructor(e,t,n=8){this.max=n,this.pos=new Float32Array(n*2*3);let i=[];for(let a=0;a<n-1;a++){let o=a*2;i.push(o,o+1,o+2,o+1,o+3,o+2)}let s=new nt;s.setAttribute("position",new ot(this.pos,3)),s.setIndex(i),s.setDrawRange(0,0),this.geo=s,this.mat=new tt({color:e,transparent:!0,opacity:t,depthWrite:!1,side:pt}),this.mesh=new fe(s,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}set(e,t){let n=Math.min(e.length,this.max);for(let i=0;i<n;i++){let s=e[i],a=e[Math.max(0,i-1)],o=e[Math.min(n-1,i+1)],c=o[0]-a[0],l=o[1]-a[1],h=Math.hypot(c,l)||1;c/=h,l/=h;let u=-l*t*.5,d=c*t*.5,p=i*6;this.pos[p]=s[0]+u,this.pos[p+1]=0,this.pos[p+2]=s[1]+d,this.pos[p+3]=s[0]-u,this.pos[p+4]=0,this.pos[p+5]=s[1]-d}this.geo.setDrawRange(0,n>=2?(n-1)*6:0),this.geo.attributes.position.needsUpdate=!0,this.mesh.visible=n>=2}hide(){this.mesh.visible=!1}};function gf(r,e){let t=new Ml(r,e,2),n=new fe(new Di(.022,.058,10),new tt({color:r,transparent:!0,opacity:e,depthWrite:!1}));return n.visible=!1,n.renderOrder=6,{ribbon:t,head:n}}function Yh(r,e,t,n,i,s=.016){let a=Math.hypot(n-e,i-t);if(a<.02){r.ribbon.hide(),r.head.visible=!1;return}r.ribbon.set([[e,t],[n,i]],s);let o=(n-e)/a,c=(i-t)/a;r.head.position.set(n-o*.024,.001,i-c*.024),r.head.quaternion.setFromUnitVectors(mv,vf.set(o,0,c)),r.head.visible=!0}var bl=class{constructor(e,t=7){this.canvas=e,this.seed=t|0||7,dv(),this.renderer=new fl({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=gt,this.renderer.toneMapping=An,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jo,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.scene=new Ri,this.camera=new At(42,2,.04,140),this.camera.layers.enable(1),this.camera.layers.enable(2),this.scene.add(this.camera),this.w=1,this.h=1,this.iw=0,this.ih=0,this.time=0,this.topoDist=3.2,this.shared=jp(),this.fx=new yl(this.renderer,this.scene,this.camera),this.fx.refraction=!0,this.fx.dofScale=0,this.fx.bloom=.16,this.fx.aoStrength=.5,this.fx.grain=.012,this.fx.vignette=.35,this.fx.velStrength=.45,this.fx.sharp=.5,this.fx.exposure=1,this._ballVelGeo=new kt(.028575,8,6),this._carVelGeo=new lt(4.4,1.5,1.9),this.onCityEvent=null,this.walk={x:0,z:2.95,yaw:0,pitch:-.1,inX:0,inY:0,bob:0,bobAmp:0,eye:1.62},this.walkBlocks=[{x0:-1.75,x1:1.75,z0:-1.1,z1:1.1},{x0:-2.3,x1:2.3,z0:-2.6,z1:-.92}],this.avatars=[],this.envRT=null,this.sky=null,this.atlas=null,this.room=null,this.city=null,this.sun=null,this.menuIdle=!1,this.camMode="mesa",this.cam={pos:gn(0,it+1.72,1.58),look:gn(0,it+.02,-.12),up:gn(0,1,0),fov:42},this._d={pos:gn(),look:gn(),up:gn(),fov:42},this.aimState={bx:2.54/4,by:1.27/2,dx:1,dy:0,pull:.5},this.aimActive=!1,this.strikeAnim=null,this.handOn=!1,this.headOn=!1,this.cuePos={x:2.54/4,y:1.27/2},this.table=ef(this.scene),this._buildBalls(),this._buildCue(),this._buildAim(),this._buildParticles(),this._buildWorld(this.seed),this.fx.setSize(2,2)}_buildWorld(e){let t=this.scene,n=this.fx;this.atlas=Wp(e),this.sky=qp(e);try{let s=new os(this.renderer);this.envRT=s.fromEquirectangular(this.sky.texture),s.dispose(),t.environment=this.envRT.texture,t.environmentIntensity=.35}catch{this.envRT=null,t.environment=null}t.background=this.sky.texture,t.fog=new Os(this.sky.fogColor.getHex(),.013);let i=new na(16777215,1.5);i.color.setRGB(this.sky.sunColor[0],this.sky.sunColor[1],this.sky.sunColor[2]),i.position.copy(this.sky.sunDir).multiplyScalar(60),this.sun=i,t.add(i),this.room=Qp(t,this.renderer,{atlas:this.atlas,shared:this.shared,seed:e}),this.city=af(t,{seed:e,shared:this.shared,planar:n.planar,trimAtlas:this.atlas,sunDir:this.sky.sunDir,sunColor:this.sky.sunColor,onEvent:(s,a)=>{this.onCityEvent&&this.onCityEvent(s,a)}}),n.clearMovers();for(let s of this.ballViews)n.addMover(s.mesh,this._ballVelGeo);for(let s of this.city.cars)n.addMover(s.lod,this._carVelGeo);this._syncGlass()}_syncGlass(){if(!this.room)return;let e=this.fx,t=e.rtRefr?e.rtRefr.texture:null;for(let n of this.room.glassMats)n.uniforms.tRefr.value=t,n.uniforms.uRes.value.set(e.w||1,e.h||1)}regenerate(e){this.seed=e|0||7;let t=this.scene;if(this.city&&(t.remove(this.city.group),xl(this.city.group),this.city=null),this.room&&(t.remove(this.room.group),xl(this.room.group),this.room=null),this.sun&&(t.remove(this.sun),this.sun=null),this.envRT&&(this.envRT.dispose(),this.envRT=null),this.sky&&(this.sky.texture.dispose(),this.sky=null),this.atlas){for(let n of[this.atlas.map,this.atlas.ormMap,this.atlas.normalMap,this.atlas.heightMap])n&&n.dispose();this.atlas=null}this._buildWorld(this.seed),this.fx.planarDirty=!0}_buildBalls(){this.ballRoot=new xt,this.scene.add(this.ballRoot);let e=new kt(.028575,28,20);this.ballViews=[];for(let t=0;t<16;t++){let n=new Ks({map:vv(t),roughness:.3,metalness:0,clearcoat:.45,clearcoatRoughness:.28,envMapIntensity:.35}),i=new fe(e,n);i.castShadow=!0,i.position.set(0,it+.028575,0),this.ballRoot.add(i),this.ballViews.push({mesh:i,dropping:!1,drop:0})}}_buildCue(){let e=new xt;e.visible=!1;let t={shaft:new He({color:13806708,roughness:.4}),wrap:new He({color:3811866,roughness:.7}),ring:new He({color:9071146,roughness:.3,metalness:.6}),tip:new He({color:9424864,roughness:.6}),ferrule:new He({color:15855072,roughness:.4}),rubber:new He({color:1579032,roughness:.8})};this.cueMats=t;let n=(u,d,p)=>{let m=new fe(u,d);return m.position.x=p,m.castShadow=!0,e.add(m),m},i=new rt(.0062,.0125,.78,14);i.rotateZ(-Math.PI/2),n(i,t.shaft,-.4);let s=new rt(.0125,.0165,.52,14);s.rotateZ(-Math.PI/2),n(s,t.wrap,-1.04);let a=new rt(.0165,.0165,.035,14);a.rotateZ(-Math.PI/2),n(a,t.rubber,-1.315);let o=new rt(.0134,.0134,.014,14);o.rotateZ(-Math.PI/2),n(o,t.ring,-.798);let c=new rt(.0168,.0168,.01,14);c.rotateZ(-Math.PI/2),n(c,t.ring,-1.292);let l=new rt(.0062,.0064,.02,12);l.rotateZ(-Math.PI/2),n(l,t.ferrule,-.02);let h=new rt(.0056,.006,.012,12);h.rotateZ(-Math.PI/2),n(h,t.tip,-.006),this.cueGroup=e,this.scene.add(e)}setCueStyle(e){let t=this.cueMats,n={casa:[13806708,3811866,9071146,9424864],jatoba:[10115630,1315860,13938487,9424864],efeito:[3811096,933690,3660228,11069168]},i=n[e]||n.casa;t.shaft.color.setHex(i[0]),t.wrap.color.setHex(i[1]),t.ring.color.setHex(i[2]),t.tip.color.setHex(i[3])}_buildAim(){let e=new xt;e.position.y=it+.0045,this.scene.add(e),this.aimGroup=e,this.aimMain=new Ml(16056312,.7,2),e.add(this.aimMain.mesh),this.ghost=new fe(new Kr(.028575*.96,.028575*1.06,40),new tt({color:12447999,transparent:!0,opacity:.9,depthWrite:!1,side:pt})),this.ghost.rotation.x=-Math.PI/2,this.ghost.position.y=8e-4,this.ghost.visible=!1,e.add(this.ghost),this.arrowObj=gf(16762967,.85),this.arrowCue=gf(8378623,.75),e.add(this.arrowObj.ribbon.mesh,this.arrowObj.head,this.arrowCue.ribbon.mesh,this.arrowCue.head),this.handRing=new fe(new $r(.028575*1.18,.0045,8,36),new tt({color:8257456,transparent:!0,opacity:.9,depthWrite:!1})),this.handRing.rotation.x=-Math.PI/2,this.handRing.position.y=it+.004,this.handRing.visible=!1,this.scene.add(this.handRing)}_buildParticles(){let e=(n,i,s,a)=>{let o=new Float32Array(n*3);for(let d=0;d<n;d++)o[d*3+1]=-50;let c=new nt;c.setAttribute("position",new ot(o,3));let l=new Ii({size:i,color:s,transparent:!0,opacity:a,depthWrite:!1,sizeAttenuation:!0}),h=new $i(c,l);h.frustumCulled=!1,this.scene.add(h);let u=Array.from({length:n},()=>({life:0,max:1,vx:0,vy:0,vz:0}));return{geo:c,pos:o,mat:l,data:u,next:0}};this.dust=e(96,.016,16771522,.6),this.motes=e(80,.009,16773584,.38);let t=this.motes;for(let n=0;n<t.data.length;n++){let i=n*3;t.pos[i]=(Math.random()-.5)*3.4,t.pos[i+1]=1+Math.random()*1.4,t.pos[i+2]=-1.6+Math.random()*2.6,t.data[n].vy=.012+Math.random()*.02,t.data[n].vx=(Math.random()-.5)*.012,t.data[n].vz=(Math.random()-.5)*.012}t.geo.attributes.position.needsUpdate=!0}spawnDust(e,t,n){let i=this.dust,s=Math.max(2,Math.min(8,Math.round(1+n*8))),a=on(Math.max(.028575,Math.min(2.54-.028575,e))),o=ln(Math.max(.028575,Math.min(1.27-.028575,t)));for(let c=0;c<s;c++){let l=i.next;i.next=(i.next+1)%i.data.length;let h=i.data[l],u=l*3,d=Math.random()*Math.PI*2,p=Math.random()*.05;i.pos[u]=a+Math.cos(d)*p,i.pos[u+1]=it+.01+Math.random()*.02,i.pos[u+2]=o+Math.sin(d)*p,h.life=h.max=.35+Math.random()*.3,h.vx=Math.cos(d)*.12*(.4+n),h.vy=.1+Math.random()*.22*n,h.vz=Math.sin(d)*.12*(.4+n)}i.geo.attributes.position.needsUpdate=!0}resize(e,t){this.w=Math.max(1,e),this.h=Math.max(1,t);let n=Math.min(window.devicePixelRatio||1,2),i=Math.min(1,1024/(this.w*n)),s=Math.max(2,Math.round(this.w*n*i)),a=Math.max(2,Math.round(this.h*n*i));this.iw=s,this.ih=a,this.renderer.setSize(s,a,!1),this.camera.aspect=this.w/this.h,this.camera.updateProjectionMatrix(),this.fx.setSize(s,a),this.fx.focus=2,this._syncGlass();let o=Math.tan(38*Math.PI/180/2),c=(2.54+2*Yt+.14)/.96,l=(1.27+2*Yt+.16)/.72,h=c/(2*o*this.camera.aspect),u=l/(2*o);this.topoDist=Math.max(h,u,2.2)}setCameraMode(e){e!==this.camMode&&(this.camMode=e,this.walk.inX=0,this.walk.inY=0)}setMenuIdle(e){this.menuIdle=e}setAiming(e){this.aimActive=e,e||(this.aimMain.hide(),this.ghost.visible=!1,this.arrowObj.ribbon.hide(),this.arrowObj.head.visible=!1,this.arrowCue.ribbon.hide(),this.arrowCue.head.visible=!1)}setAimState(e){this.aimState=e}setBallInHand(e){this.handOn=e,this.handRing.visible=e}setHeadLine(e){this.headOn=e,this.table.headLine.visible=e}strike(){this.strikeAnim={t:0,from:this._cuePull||.5}}setPlayers(e,t=0){for(let a of this.avatars)this.scene.remove(a.group),xl(a.group);this.avatars=[];let n=Array.isArray(e)?e:[],i=[{shirt:2977443,pants:2501169,skin:12946270,hair:2299664},{shirt:10894380,pants:3287842,skin:9395514,hair:1183243}],s=n[t];s&&s.name&&this._addAvatar("local",s,t,!0,i);for(let a=0;a<n.length;a++){let o=n[a];if(!(a===t||!o||!o.name)){this._addAvatar("other",o,a,!1,i);break}}}_addAvatar(e,t,n,i,s){let a=lf[e],o=cf({name:t.name,...s[n%2]});o.group.position.set(a.x,0,a.z);let c=e==="other"?.4:.2;o.yaw=Math.atan2(-a.x,c-a.z),o.group.rotation.y=o.yaw,o.isLocal=i,o.phase=this.avatars.length*1.7,this.scene.add(o.group),this.avatars.push(o)}setWalkInput(e,t){this.walk.inX=Math.max(-1,Math.min(1,e)),this.walk.inY=Math.max(-1,Math.min(1,t))}walkLook(e,t){this.walk.yaw-=e*.0042,this.walk.pitch=Math.max(-1.15,Math.min(1.15,this.walk.pitch-t*.0034))}_walkFree(e,t){if(e<-5.12||e>5.12||t<-2.08||t>3.55)return!1;for(let n of this.walkBlocks)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1)return!1;return!0}_walkMove(e,t){let n=this.walk;this._walkFree(n.x+e,n.z)&&(n.x+=e),this._walkFree(n.x,n.z+t)&&(n.z+=t)}setPrediction(e,t){if(this.ghost.visible=!1,this.arrowObj.ribbon.hide(),this.arrowObj.head.visible=!1,this.arrowCue.ribbon.hide(),this.arrowCue.head.visible=!1,!this.aimActive||!e||t==="dificil"){this.aimMain.hide();return}let n=this.aimState,i=on(e.gx),s=ln(e.gy);if(this.aimMain.set([[on(n.bx),ln(n.by)],[i,s]],.014),this.ghost.position.x=i,this.ghost.position.z=s,this.ghost.visible=!0,t==="normal"){if(e.type==="ball"){let a=on(e.gx+e.nx*2*.028575),o=ln(e.gy+e.ny*2*.028575),c=e.objectDir.x,l=-e.objectDir.y;if(Yh(this.arrowObj,a,o,a+c*.3,o+l*.3,.018),e.cueDir){let h=e.cueDir.x,u=-e.cueDir.y;Yh(this.arrowCue,i,s,i+h*.22,s+u*.22,.014)}}else if(e.cueDir){let a=e.cueDir.x,o=-e.cueDir.y;Yh(this.arrowCue,i,s,i+a*.24,s+o*.24,.014)}}}syncBalls(e,t){for(let n of e){let i=this.ballViews[n.id];if(!i)continue;let s=i.mesh;if(n.id===0&&(this.cuePos.x=n.x,this.cuePos.y=n.y),n.onTable){i.dropping=!1,i.drop=0,s.visible=!0,s.scale.setScalar(1),s.position.set(on(n.x),it+.028575,ln(n.y));let a=Math.hypot(n.wx,n.wy,n.wz);a>1e-4&&t>0&&(uf.set(n.wx/a,n.wz/a,-n.wy/a),df.setFromAxisAngle(uf,Math.min(a*t,.6)),s.quaternion.premultiply(df))}else{i.dropping||(i.dropping=!0,i.drop=0),i.drop=Math.min(1,i.drop+t*4.2),s.position.x=on(n.x),s.position.z=ln(n.y);let a=i.drop*i.drop;s.position.y=it+.028575-.34*a,s.scale.setScalar(Math.max(.5,1-.4*a)),s.rotateX(t*5),i.drop>=1&&(s.visible=!1)}}}project(e,t){return jh.set(on(e),it+.028575,ln(t)).project(this.camera),{x:(jh.x*.5+.5)*this.w,y:(-jh.y*.5+.5)*this.h}}pickTable(e,t){mf.set(e/this.w*2-1,-(t/this.h)*2+1),qh.setFromCamera(mf,this.camera);let n=qh.ray.origin,i=qh.ray.direction;if(Math.abs(i.y)<1e-6)return null;let s=(it-n.y)/i.y;if(s<=0)return null;let a=n.x+i.x*s,o=n.z+i.z*s,c=a+2.54/2,l=1.27/2-o;return c<-.12||c>2.54+.12||l<-.12||l>1.27+.12?null:{x:c,y:l}}_desiredCamera(){let e=this._d;if(e.up.set(0,1,0),this.camMode==="passeio"&&!this.menuIdle){let t=this.walk,n=Math.cos(t.pitch),i=t.eye+Math.sin(t.bob*2)*.018*t.bobAmp;return e.pos.set(t.x,i,t.z),e.look.set(t.x-Math.sin(t.yaw)*n,i+Math.sin(t.pitch),t.z-Math.cos(t.yaw)*n),e.fov=64,e}if(this.menuIdle){let t=this.time*.11;return e.pos.set(Math.sin(t)*1,it+1.78,1.42+Math.cos(t)*.16),e.look.set(0,it+.05,-.18),e.fov=42,e}if(this.camMode==="topo")e.pos.set(0,it+this.topoDist,.22),e.look.set(0,it,.22),e.up.set(0,0,-1),e.fov=38;else if(this.camMode==="jogador"&&this.aimActive){let t=this.aimState,n=Math.hypot(t.dx,t.dy)||1,i=t.dx/n,s=-t.dy/n,a=on(t.bx),o=ln(t.by);e.pos.set(a-i*.62,it+.34,o-s*.62),e.look.set(a+i*.95,it+.04,o+s*.95),e.fov=55}else e.pos.set(0,it+1.72,1.58),e.look.set(0,it+.02,-.12),e.fov=42;return e}_updateCue(e){let t=this.aimState;if(!((this.aimActive||this.strikeAnim)&&t)){this.cueGroup.visible=!1,this.strikeAnim&&(this.strikeAnim.t+=e,this.strikeAnim.t>.09&&(this.strikeAnim=null));return}this._cuePull==null&&(this._cuePull=t.pull||0),this.aimActive&&(this._cuePull+=((t.pull||0)-this._cuePull)*(1-Math.exp(-e*16)));let i=Math.hypot(t.dx,t.dy)||1,s=t.dx/i,a=-t.dy/i,o=on(t.bx),c=ln(t.by),l=.014+this._cuePull*.36;if(this.strikeAnim){this.strikeAnim.t+=e;let h=Math.min(1,this.strikeAnim.t/.07),u=1-(1-h)*(1-h);if(l=.004+this.strikeAnim.from*.36*(1-u),this.strikeAnim.t>.11&&(this.strikeAnim=null,!this.aimActive)){this.cueGroup.visible=!1;return}}this.cueGroup.position.set(o-s*(.028575+l),it+.028575*.92,c-a*(.028575+l)),pf.setFromUnitVectors(pv,vf.set(s,0,a)),ff.setFromAxisAngle(fv,-.075),this.cueGroup.quaternion.copy(pf).multiply(ff),this.cueGroup.visible=!0}_updateParticles(e){let t=this.dust,n=!1;for(let s=0;s<t.data.length;s++){let a=t.data[s];if(a.life<=0)continue;let o=s*3;if(a.life-=e,n=!0,a.life<=0){t.pos[o+1]=-50;continue}a.vy-=.45*e,t.pos[o]+=a.vx*e,t.pos[o+1]+=a.vy*e,t.pos[o+2]+=a.vz*e}n&&(t.geo.attributes.position.needsUpdate=!0);let i=this.motes;for(let s=0;s<i.data.length;s++){let a=i.data[s],o=s*3;i.pos[o]+=a.vx*e*4,i.pos[o+1]+=a.vy*e,i.pos[o+2]+=a.vz*e*4,i.pos[o+1]>2.55&&(i.pos[o+1]=.95,i.pos[o]=(Math.random()-.5)*3.4,i.pos[o+2]=-1.6+Math.random()*2.6)}i.geo.attributes.position.needsUpdate=!0}update(e,t){if(this.time=t,this.camMode==="passeio"&&!this.menuIdle){let o=this.walk,c=Math.min(1,Math.hypot(o.inX,o.inY));if(c>.05){let l=o.inX/c,u=-(o.inY/c),d=l,p=2.15*e,m=Math.sin(o.yaw),v=Math.cos(o.yaw);this._walkMove((-m*u+v*d)*p,(-v*u-m*d)*p),o.bob+=e*9*c}o.bobAmp+=(c-o.bobAmp)*(1-Math.exp(-e*8))}else this.walk.bobAmp*=.85;let n=this._desiredCamera(),i=1-Math.exp(-e*(this.menuIdle?2.6:this.camMode==="passeio"?18:7));this.cam.pos.lerp(n.pos,i),this.cam.look.lerp(n.look,i),this.cam.up.lerp(n.up,i).normalize(),this.cam.fov+=(n.fov-this.cam.fov)*i,this.camera.position.copy(this.cam.pos),this.camera.up.copy(this.cam.up),this.camera.lookAt(this.cam.look),Math.abs(this.camera.fov-this.cam.fov)>.01&&(this.camera.fov=this.cam.fov,this.camera.updateProjectionMatrix()),this.renderer.shadowMap.needsUpdate=!0,this.city&&(this.city.update(e,t,this.camera),this.city.cull(this.camera)),this.room&&this.room.update(e,t),this._syncGlass();let s=this.fx;s.time=t;let a=this.menuIdle?2.4:Math.max(1,this.camera.position.distanceTo(this.cam.look));if(s.focus+=(a-s.focus)*(1-Math.exp(-e*3)),s.exposure=this.menuIdle?1.05:1,this.room.lamps.visible=this.camMode!=="topo"||this.menuIdle,this.room.neonMat){let o=Math.sin(t*31)*Math.sin(t*7.3)*.04,c=Math.sin(t*.83)>.992?-.3:0;this.room.neonMat.opacity=.92+o+c}this.room.lampLights[0]&&(this.room.lampLights[0].intensity=1.1*(.96+.04*Math.sin(t*12.7)));for(let o of this.avatars)o.group.visible=this.camMode==="passeio"&&!this.menuIdle&&!o.isLocal,o.group.position.y=Math.sin(t*1.25+o.phase)*.006,o.group.rotation.y=o.yaw+Math.sin(t*.33+o.phase)*.045;if(this._updateCue(e),this._updateParticles(e),this.handOn){this.handRing.position.x=on(this.cuePos.x),this.handRing.position.z=ln(this.cuePos.y);let o=1+.06*Math.sin(t*5);this.handRing.scale.setScalar(o)}else this.handRing.visible=!1;if(this.aimMain.mesh.visible||this.ghost.visible){let o=.62+.12*Math.sin(t*4);this.aimMain.mat.opacity=o}}render(){this.fx.render()}};var Sl=class{constructor(){this.ctx=null,this.master=null,this.noiseBuf=null,this.on=!0,this.last={}}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.on?.85:0,this.master.connect(this.ctx.destination);let t=Math.floor(this.ctx.sampleRate*.6),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=Math.random()*2-1;this.noiseBuf=n,this._ambience()}this.ctx.state==="suspended"&&this.ctx.resume()}setEnabled(e){this.on=!!e,this.master&&(this.master.gain.value=this.on?.85:0)}_ambience(){let e=this.ctx.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=260,t.Q.value=.4;let n=this.ctx.createGain();n.gain.value=.045,e.connect(t),t.connect(n),n.connect(this.master),e.start();let i=this.ctx.createOscillator();i.frequency.value=.07;let s=this.ctx.createGain();s.gain.value=.018,i.connect(s),s.connect(n.gain),i.start();let a=this.ctx.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.value=3800;let c=this.ctx.createGain();c.gain.value=.011,a.connect(o),o.connect(c),c.connect(this.master),a.start();let l=this.ctx.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0;let h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=480,h.Q.value=.8;let u=this.ctx.createGain();u.gain.value=.016,l.connect(h),h.connect(u),u.connect(this.master),l.start();let d=this.ctx.createOscillator();d.frequency.value=.09;let p=this.ctx.createGain();p.gain.value=.012,d.connect(p),p.connect(u.gain),d.start();let m=this.ctx.createOscillator();m.frequency.value=.037;let v=this.ctx.createGain();v.gain.value=140,m.connect(v),v.connect(h.frequency),m.start()}_panned(e){if(this.ctx.createStereoPanner){let t=this.ctx.createStereoPanner();return t.pan.value=Math.max(-1,Math.min(1,e||0)),t.connect(this.master),t}return this.master}passBy(e=0,t=7){if(!this.on||!this.ctx||this.ctx.state==="suspended")return;let n=this.ctx.currentTime,i=2.4,s=this.ctx.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;let a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=.9;let o=150+t*9;a.frequency.setValueAtTime(o,n),a.frequency.exponentialRampToValueAtTime(o*3,n+i*.45),a.frequency.exponentialRampToValueAtTime(o,n+i);let c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(.085,n+i*.45),c.gain.exponentialRampToValueAtTime(1e-4,n+i);let l=this._panned(e);s.connect(a),a.connect(c),c.connect(l),s.start(n,Math.random()*.4),s.stop(n+i+.05)}gull(e=0){if(!this.on||!this.ctx||this.ctx.state==="suspended")return;let t=this.ctx.currentTime,n=this._panned(e);for(let[i,s]of[[0,1680],[.34,1520]]){let a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(s,t+i),a.frequency.exponentialRampToValueAtTime(s*1.22,t+i+.08),a.frequency.exponentialRampToValueAtTime(s*.62,t+i+.3);let o=this.ctx.createOscillator();o.frequency.value=26;let c=this.ctx.createGain();c.gain.value=45,o.connect(c),c.connect(a.frequency);let l=this.ctx.createGain();this._env(l,t+i,.05,.035,.3),a.connect(l),l.connect(n),a.start(t+i),a.stop(t+i+.42),o.start(t+i),o.stop(t+i+.42)}}_env(e,t,n,i,s){let a=e.gain;a.setValueAtTime(1e-4,t),a.exponentialRampToValueAtTime(Math.max(3e-4,i),t+n),a.exponentialRampToValueAtTime(1e-4,t+n+s)}_noise(e,t,n,i,s,a,o){let c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;let l=this.ctx.createBiquadFilter();l.type=t,l.frequency.setValueAtTime(n,e),l.Q.value=i,o&&l.frequency.exponentialRampToValueAtTime(o,e+a);let h=this.ctx.createGain();this._env(h,e,.002,s,a),c.connect(l),l.connect(h),h.connect(this.master),c.start(e,Math.random()*.3),c.stop(e+a+.06)}_tone(e,t,n,i,s,a){let o=this.ctx.createOscillator();o.type=t,o.frequency.setValueAtTime(n,e),i&&i!==n&&o.frequency.exponentialRampToValueAtTime(i,e+a);let c=this.ctx.createGain();this._env(c,e,.004,s,a),o.connect(c),c.connect(this.master),o.start(e),o.stop(e+a+.06)}play(e){if(!e||!this.on||!this.ctx||this.ctx.state==="suspended")return;let t=this.ctx.currentTime,n=Math.max(0,Math.min(1,e.power??.5)),i=e.type==="pocket"||e.type==="cue"||e.type==="ui"?.03:.02;if(!(this.last[e.type]!==void 0&&t-this.last[e.type]<i))switch(this.last[e.type]=t,e.type){case"ball":{let s=.07+.4*n;this._tone(t,"triangle",1150+n*900-Math.random()*120,620,s*.55,.045),this._noise(t,"bandpass",2500+n*1500,1.2,s,.032);break}case"rail":{let s=.05+.32*n;this._tone(t,"sine",150+n*35,68,s*.85,.1),this._noise(t,"lowpass",620,.8,s*.65,.06);break}case"pocket":{this._noise(t,"lowpass",900,.7,.4,.26,160),this._tone(t,"sine",185,68,.3,.16),this._noise(t,"bandpass",2100,2,.1,.03);break}case"cue":{let s=.2+.5*n;this._noise(t,"highpass",2100,.8,s*.8,.028),this._tone(t,"triangle",520+n*240,230,s*.7,.035);break}case"foul":{this._tone(t,"sawtooth",235,200,.09,.16),this._tone(t+.17,"sawtooth",180,148,.09,.24);break}case"win":{[523.25,659.25,783.99,1046.5].forEach((s,a)=>{this._tone(t+a*.11,"triangle",s,s,.2,.24),this._tone(t+a*.11,"sine",s*2,s*2,.05,.18)});break}case"lose":{[392,329.63,261.63].forEach((s,a)=>this._tone(t+a*.14,"sawtooth",s,s*.98,.085,.28));break}case"start":{this._tone(t,"triangle",392,392,.18,.12),this._tone(t+.12,"triangle",587.33,587.33,.2,.2);break}case"ui":{this._noise(t,"bandpass",1700,2,.12,.024);break}}}};var Ee=r=>document.getElementById(r),Tf="casa",xf=kl(Tf),Tl=["mesa","topo","jogador","passeio"],El=["normal","reduzida","dificil"],xv={mesa:"Mesa",topo:"Topo",jogador:"Jogador",passeio:"Andar"},_v={normal:"Normal",reduzida:"Reduzida",dificil:"Difícil"},Ef="sinuca-do-ze.settings",pa=40777,Oi={assist:"normal",cam:"mesa",cue:"casa",cpu:"medio",sound:!0,vibrate:!0,name:"Você",seed:7};function wf(){try{let r=localStorage.getItem(Ef),e=r?JSON.parse(r):{},t={...Oi,...e&&typeof e=="object"?e:{}};return El.includes(t.assist)||(t.assist=Oi.assist),Tl.includes(t.cam)||(t.cam=Oi.cam),br.some(n=>n.id===t.cue)||(t.cue=Oi.cue),["facil","medio","dificil"].includes(t.cpu)||(t.cpu=Oi.cpu),t.sound=!!t.sound,t.vibrate=!!t.vibrate,t.name=ki(t.name,Oi.name),t.seed=Math.max(1,Math.min(999999,t.seed|0||Oi.seed)),t}catch{return{...Oi}}}function ki(r,e){return String(r??"").trim().slice(0,12)||e}var Oe=wf();function Bi(){try{localStorage.setItem(Ef,JSON.stringify(Oe))}catch{}}function jn(){return ki(Oe.name,"Você")}function Al(r){if(Oe.vibrate)try{navigator.vibrate&&navigator.vibrate(r)}catch{}}var oe=null,bt=new Sl,y={state:"boot",match:null,mode:null,localIdx:0,lan:null,lanUi:{phase:"idle",ips:[],port:pa,ip:"",error:"",mode:"eightball"},aim:{dx:1,dy:0,power:.55},spinX:0,spinY:0,ballInHand:!1,sim:null,cpuPhase:null,cpuTimer:0,pendingSync:null,waitSync:null,drag:null,powerDrag:null,spinDrag:null,walkMove:null,walkLook:null,ctlMode:"none",pick:{mode:"eightball"},tempNames:["Você","Jogador 2"],result:null,screen:null,screenPrev:null,breakFirst:0};function Af(){let r=y.screen;if(!r){Ee("screen").classList.add("hide"),Ee("screen").innerHTML="";return}let e={cfg:Oe,pick:y.pick,lanUi:y.lanUi,result:y.result,tempNames:y.tempNames,cues:br,lanSupported:tu()};Ee("screen").innerHTML=`<div class="card">${Lu[r](e)}</div>`,Ee("screen").classList.remove("hide"),Ee("screen").scrollTop=0}function Zt(){let r=Ee("screen").scrollTop;Af(),Ee("screen").scrollTop=r}function Hi(r,e=null){y.screen=r,y.screenPrev=e,Af()}function fa(){y.screen=null,y.screenPrev=null,Ee("screen").classList.add("hide"),Ee("screen").innerHTML=""}function fr(r,e=2300){let t=Ee("toast");t.textContent=r,t.classList.add("show"),clearTimeout(fr._t),fr._t=setTimeout(()=>t.classList.remove("show"),e)}function _f(r){Ee("lane-text").textContent=r,Ee("lane").classList.remove("hide")}function mr(){Ee("lane").classList.add("hide")}function In(){let r=y.match;if(!r)return;for(let t=0;t<2;t++){let n=Ee("p"+t),i=r.players[t];n.style.display=r.mode==="practice"&&t===1?"none":"",n.classList.toggle("on",!r.gameOver&&r.turn===t),n.querySelector(".pname").textContent=i.name||(r.mode==="practice"?"Treino":"—");let s="";r.mode==="eightball"&&(i.group?s=zl(i.group):r.openTable&&r.breakDone&&(s="aberta")),n.querySelector(".pgrp").textContent=s,n.querySelector(".pscore").textContent=r.mode==="points"?String(r.scores[t]):""}Ee("score").classList.toggle("noscores",r.mode!=="points");let e;r.gameOver?e="Fim de jogo":r.mode==="practice"?e="Prática livre":(e=`Vez de ${r.players[r.turn].name}`,r.ballInHand&&(e+=" — bola na mão")),Ee("turn-text").textContent=e,Ee("btn-cam").textContent="Câmera: "+xv[Oe.cam],Ee("btn-assist").textContent="Mira: "+_v[Oe.assist],Ee("power-val").textContent=Math.round(y.aim.power*100)+"%"}function Ln(r){y.ctlMode=r;let e=Oe.cam==="passeio",t=r==="aim"&&!e,n=r==="hand";Ee("spin-box").classList.toggle("hide",!t),Ee("power-box").classList.toggle("hide",!t),Ee("nudge").classList.toggle("hide",!t);let i=Ee("btn-shoot");i.classList.toggle("hide",r==="none"||e&&r==="aim"),i.textContent=n?"PRONTO":"TACAR";let s=e&&y.match&&y.state!=="over";Ee("walk-hint").classList.toggle("hide",!s),Ee("btn-walk-exit").classList.toggle("hide",!s)}function Rl(){let r=Math.round(y.aim.power*100);Ee("power-fill").style.height=r+"%",Ee("power-knob").style.bottom=r+"%",Ee("power-val").textContent=r+"%"}var yv=Ee("spin-pad").getContext("2d");function ma(){let r=yv,e=Ee("spin-pad").width,t=Ee("spin-pad").height,n=e/2,i=t/2,s=e*.4;r.clearRect(0,0,e,t);let a=r.createRadialGradient(n-s*.35,i-s*.35,s*.1,n,i,s);a.addColorStop(0,"#ffffff"),a.addColorStop(.7,"#efe8d4"),a.addColorStop(1,"#b9ae93"),r.fillStyle=a,r.beginPath(),r.arc(n,i,s,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(20,12,6,0.55)",r.lineWidth=5,r.stroke(),r.strokeStyle="rgba(40,26,12,0.25)",r.lineWidth=3,r.beginPath(),r.moveTo(n-s*.8,i),r.lineTo(n+s*.8,i),r.moveTo(n,i-s*.8),r.lineTo(n,i+s*.8),r.stroke();let o=n+-y.spinX*s*.72,c=i+-y.spinY*s*.72;r.strokeStyle="rgba(200,55,45,0.65)",r.lineWidth=4,r.beginPath(),r.moveTo(n,i),r.lineTo(o,c),r.stroke(),r.fillStyle="#c8372d",r.beginPath(),r.arc(o,c,s*.17,0,Math.PI*2),r.fill(),r.strokeStyle="#fff",r.lineWidth=3,r.stroke(),Math.abs(y.spinX)<.02&&Math.abs(y.spinY)<.02&&(r.fillStyle="rgba(30,20,10,0.2)",r.beginPath(),r.arc(n,i,s*.09,0,Math.PI*2),r.fill())}function Rf(r){let t=Ee("spin-pad").getBoundingClientRect(),n=t.left+t.width/2,i=t.top+t.height/2,s=t.width*.4,a=(r.clientX-n)/s,o=(r.clientY-i)/s,c=Math.hypot(a,o);c>1&&(a/=c,o/=c),y.spinX=-a,y.spinY=-o,ma()}function qn(){let r=y.match;return r?y.lan?r.turn===y.localIdx:!r.players[r.turn].cpu:!1}function Kh(){let r=y.match;if(!r)return;let e=r.balls[0],t=ms(r),n=null,i=1/0;for(let s of t){let a=r.balls[s];if(!a||!a.onTable)continue;let o=Math.hypot(a.x-e.x,a.y-e.y);o>.001&&o<i&&(i=o,n=a)}n&&(y.aim.dx=(n.x-e.x)/i,y.aim.dy=(n.y-e.y)/i)}function ui(){let r=y.match;if(!r||!oe||y.state!=="aiming")return;let e=r.balls[0],t=Math.hypot(y.aim.dx,y.aim.dy)||1;y.aim.dx/=t,y.aim.dy/=t,oe.setAimState({bx:e.x,by:e.y,dx:y.aim.dx,dy:y.aim.dy,pull:y.aim.power}),!y.ballInHand&&qn()&&!r.players[r.turn].cpu&&oe.setPrediction(Hl(r.balls,0,y.aim.dx,y.aim.dy),Oe.assist)}function Cl(){oe&&(oe.setCameraMode(Oe.cam),oe.setCueStyle(Oe.cue),bt.setEnabled(Oe.sound))}function ga(r,e={}){if(fa(),mr(),y.match=r,y.mode=r.mode,y.localIdx=e.localIdx??0,y.lan=e.lan||null,y.sim=null,y.pendingSync=null,y.waitSync=null,y.cpuPhase=null,y.cpuTimer=0,y.ballInHand=!1,y.result=null,y.drag=null,y.powerDrag=null,y.spinDrag=null,y.walkMove=null,y.walkLook=null,y.spinX=0,y.spinY=0,y.aim={dx:1,dy:0,power:.55},y.state="aiming",Ee("hud").classList.remove("hide"),oe){oe.setMenuIdle(!1),Cl();let t=r.mode==="practice"?[{name:r.players[0].name},null]:r.players.map(n=>({name:n.name}));oe.setPlayers(t,y.localIdx),oe.setWalkInput(0,0),oe.syncBalls(r.balls,0)}ma(),Rl(),bt.play({type:"start"}),$h()}function Zh(r,e){y.breakFirst=0;let t=e.cpuIdx??-1,n=e.cpuLevel||Oe.cpu,i=e.names||[jn(),"Jogador 2"],s=Sr({mode:r,names:i,cpu:[t===0,t===1],level:n});s.turn=0,ga(s,{localIdx:0,lan:null})}function $h(){let r=y.match;if(!r)return;if(y.sim=null,y.waitSync=null,y.pendingSync=null,y.cpuPhase=null,y.cpuTimer=0,y.drag=null,mr(),r.gameOver){eu();return}if(r.ballInHand){let i=r.balls[0];if(i.onTable){if(!Nn(r,i.x,i.y)){let s=Ta(r);i.x=s.x,i.y=s.y,Mn(i)}}else{let s=Ta(r);i.x=s.x,i.y=s.y,i.onTable=!0,Mn(i)}}oe&&oe.syncBalls(r.balls,0),y.spinX=0,y.spinY=0,ma();let e=r.players[r.turn],t=!!e.cpu,n=y.lan?r.turn===y.localIdx:!t;if(y.state="aiming",!n){oe&&(oe.setAiming(!1),oe.setBallInHand(!1),oe.setHeadLine(!1)),Ln("none"),t?(y.cpuPhase="place",y.cpuTimer=0,_f(`${e.name} está pensando…`)):(y.state="waiting",_f(`Vez de ${e.name}…`)),In();return}if(r.ballInHand){y.ballInHand=!0,Kh(),oe&&(oe.setAiming(!1),oe.setBallInHand(!0),oe.setHeadLine(!!r.behindHead&&!r.breakDone),oe.setAimState({bx:r.balls[0].x,by:r.balls[0].y,dx:y.aim.dx,dy:y.aim.dy,pull:y.aim.power})),Ln("hand"),In();return}y.ballInHand=!1,Kh(),oe&&(oe.setBallInHand(!1),oe.setHeadLine(!1),oe.setAiming(!0)),Ln("aim"),ui(),In()}function Mv(){let r=y.match;if(!r||!qn())return;let e=r.balls[0];if(!Nn(r,e.x,e.y)){fr("Posição inválida para a branca");return}y.ballInHand=!1,r.ballInHand=!1,r.behindHead=!1,oe&&(oe.setBallInHand(!1),oe.setHeadLine(!1)),Kh(),oe&&oe.setAiming(!0),Ln("aim"),ui(),bt.play({type:"ui"})}function Cf(){let r=y.match;if(!r||y.state!=="aiming"||y.screen||y.ballInHand||!qn())return;let e=Math.hypot(y.aim.dx,y.aim.dy)||1,t=y.aim.dx/e,n=y.aim.dy/e,i={dirX:t,dirY:n,power:y.aim.power,spinX:y.spinX,spinY:y.spinY,cueId:Oe.cue};y.lan&&y.lan.connected&&gr({t:"shot",dir:[t,n],power:i.power,spin:[i.spinX,i.spinY],cueId:i.cueId,cuePos:[r.balls[0].x,r.balls[0].y]}),Qh(i)}function Qh(r){let e=y.match;if(!e)return;bu(e);let t=kl(r.cueId),n=Sa(r.power,t);if(gu(e.balls[0],r.dirX,r.dirY,n,r.spinX*t.spin,r.spinY*t.spin),y.sim={ev:mu(),acc:0,elapsed:0,settle:0},y.state="shooting",y.ballInHand=!1,y.waitSync=null,y.pendingSync=null,y.drag=null,oe){oe.setAiming(!1),oe.setBallInHand(!1),oe.setHeadLine(!1),oe.strike();let i=e.balls[0];oe.spawnDust(i.x-r.dirX*.03,i.y-r.dirY*.03,.4)}Ln("none"),bt.play({type:"cue",power:r.power}),Al(Math.round(10+r.power*25)),In()}function bv(r){if(bt.play(r),r.type==="pocket"){let e=fi[r.pocket];e&&oe&&oe.spawnDust(e.x,e.y,.9),Al(30)}}function Pf(r,e,t,n){let i=[];r&&r.length&&i.push(...r),e&&t&&t.length&&i.push("Falta: "+t.join(" · ")),n&&i.push("Continua jogando"),i.length&&fr(i.join(" · "),2800),e&&(bt.play({type:"foul"}),Al([30,40,30]))}function Sv(r){let e=y.match;return{events:r.events||[],foul:!!r.foul,reasons:r.reasons||[],winner:r.winner??null,continueTurn:!!r.continueTurn,gameOver:e.gameOver||null}}function Tv(){let r=y.match,e=y.sim;if(!r||!e)return;y.sim=null;let t={firstHit:e.ev.firstHit,pocketed:e.ev.pocketed,railAfterHit:e.ev.railAfterHit};if(y.lan&&y.lan.role==="guest"){if(y.pendingSync){let i=y.pendingSync;y.pendingSync=null,Hf(i);return}y.state="waiting",Ln("none"),y.waitSync={t:0,res:t};return}let n=Vl(r,t);y.lan&&y.lan.role==="host"&&gr({t:"sync",state:Su(r),meta:Sv(n)}),If(n)}function If(r){let e=y.match;if(e){if(oe&&oe.syncBalls(e.balls,0),Pf(r.events||[],!!r.foul,r.reasons||[],!!r.continueTurn&&!e.gameOver),e.gameOver){eu();return}$h()}}function eu(){let r=y.match;if(!r)return;y.state="over",y.sim=null,y.waitSync=null,y.pendingSync=null,y.cpuPhase=null,y.drag=null,Ln("none"),mr(),oe&&(oe.setAiming(!1),oe.setBallInHand(!1),oe.setHeadLine(!1));let e=r.gameOver||{winner:null,reason:""};y.result={winner:e.winner??null,reason:e.reason||"",names:r.players.map(i=>i.name),scores:r.scores.slice(),mode:r.mode};let t=e.winner!==null&&e.winner!==void 0,n=t&&(y.lan?e.winner===y.localIdx:!r.players[e.winner].cpu);bt.play({type:t?n?"win":"lose":"start"}),n&&Al([20,60,30,60,60]),In(),Hi("result",null)}function da(){fa(),mr(),y.state="menu",y.match=null,y.mode=null,y.sim=null,y.waitSync=null,y.pendingSync=null,y.cpuPhase=null,y.drag=null,y.result=null,y.ballInHand=!1,y.lan=null,Ee("hud").classList.add("hide"),oe&&(oe.setAiming(!1),oe.setBallInHand(!1),oe.setHeadLine(!1),Cl(),oe.setMenuIdle(!0),oe.setPlayers([],0),oe.syncBalls(Gl(),0)),Hi("menu",null)}function va(){y.lan&&nu(!0),fa(),mr(),da(),y.lan=null}function Lf(){!y.match||y.state==="over"||(y.drag=null,y.walkMove=null,y.walkLook=null,oe&&oe.setWalkInput(0,0),Hi("pause",null))}function Df(){if(fa(),Cl(),!y.match){da();return}Ln(y.ctlMode||"none"),In(),y.state==="aiming"&&qn()&&!y.match.players[y.match.turn].cpu&&(y.ballInHand?oe&&(oe.setBallInHand(!0),oe.setHeadLine(!!y.match.behindHead&&!y.match.breakDone)):oe&&(oe.setAiming(!0),ui()))}function wl(r){let e=y.screen==="menu"?"menu":"pause";Hi(r,e)}function Uf(){let r=y.screen;if(!r||r==="menu")return!1;if(r==="settings"||r==="help"||r==="cues"){let e=y.screenPrev||"menu";return Hi(e,null),Cl(),y.match&&(Ln(y.ctlMode||"none"),In(),e==="pause"&&y.state==="aiming"&&qn()&&!y.ballInHand&&oe&&(oe.setAiming(!0),ui())),!0}return r==="pause"?(Df(),!0):r==="lan"?(nu(!1),da(),!0):r==="local"||r==="cpu"?(da(),!0):(r==="result"&&va(),!0)}function Ev(){if(y.lan){y.lan.role==="host"?Bf():(gr({t:"rematch"}),fr("Pedido de revanche enviado…",1800));return}let r=y.match;if(!r){va();return}let e=r.mode,t=r.players.map(a=>a.name),n=r.players[0].cpu?0:r.players[1].cpu?1:-1,i=(r.players.find(a=>a.cpu)||{}).level||Oe.cpu;y.breakFirst=1-(y.breakFirst||0);let s=Sr({mode:e,names:t,cpu:[n===0,n===1],level:i});s.turn=y.breakFirst,ga(s,{localIdx:0,lan:null})}function wv(r){let e=y.match,t=e.players[e.turn];if(!t||!t.cpu||y.state!=="aiming"||!y.cpuPhase)return;y.cpuTimer+=r;let n=t.level||Oe.cpu,i=wa(n).think/1e3;if(y.cpuPhase==="place"){if(y.cpuTimer>=i*.55){if(e.ballInHand){let s=e.balls[0],a=Cu(e,xf,n);(!a||!Nn(e,a.x,a.y))&&(a=Ta(e)),s.x=a.x,s.y=a.y,s.onTable=!0,Mn(s),oe&&oe.syncBalls(e.balls,0)}y.cpuPhase="aim",y.cpuTimer=0}return}if(y.cpuPhase==="aim"){if(y.cpuTimer>=i){let s=e.balls[0],a=Ru(e,xf,n);y.aim.dx=a.dirX,y.aim.dy=a.dirY,y.aim.power=a.power,y.spinX=a.spinX||0,y.spinY=a.spinY||0,Rl(),ma(),oe&&(oe.setAiming(!0),oe.setAimState({bx:s.x,by:s.y,dx:a.dirX,dy:a.dirY,pull:a.power}),oe.setPrediction(Hl(e.balls,0,a.dirX,a.dirY),Oe.assist)),y.cpuPhase="strike",y.cpuTimer=0}return}y.cpuPhase==="strike"&&y.cpuTimer>=.65&&(y.cpuPhase=null,Qh({dirX:y.aim.dx,dirY:y.aim.dy,power:y.aim.power,spinX:y.spinX,spinY:y.spinY,cueId:Tf}))}function us(r){requestAnimationFrame(us);let e=r/1e3,t=us.last?e-us.last:.016;us.last=e,t<0&&(t=.016),t=Math.min(t,.05),Av(t),oe&&(oe.update(t,e),oe.render())}us.last=0;function Av(r){let e=y.match;if(!(!e||!oe)){if(!y.screen&&y.state==="aiming"&&!y.lan&&e.players[e.turn]?.cpu&&wv(r),y.state==="shooting"&&y.sim){let t=y.sim,n=e.balls;t.acc+=r;let i=0,s=0;for(;t.acc>=_r&&s<48&&t.elapsed<16;)if(vu(n,_r,t.ev),t.acc-=_r,t.elapsed+=_r,i+=_r,s++,t.ev.sounds.length){for(let a of t.ev.sounds)bv(a);t.ev.sounds.length=0}i>0&&oe.syncBalls(n,i),!xu(n)&&t.elapsed>.04&&(t.elapsed>=16&&oe.syncBalls(n,0),y.state="settling",t.settle=0)}else if(y.state==="settling"&&y.sim)y.sim.settle+=r,oe.syncBalls(e.balls,r),y.sim.settle>.36&&Tv();else if(y.waitSync&&(y.waitSync.t+=r,y.waitSync.t>1.5)){let t=y.waitSync;y.waitSync=null,mr();let n=Vl(e,t.res);If(n)}}}function Nf(r){let e=y.match;if(!e)return;let t=e.balls[0];Nn(e,r.x,r.y)&&(t.x=r.x,t.y=r.y,t.onTable=!0,Mn(t),oe.syncBalls(e.balls,0),oe.setAimState({bx:t.x,by:t.y,dx:y.aim.dx,dy:y.aim.dy,pull:y.aim.power}))}function Ff(r,e){let t=y.match,n=oe.pickTable(r,e);if(!t||!n)return;let i=t.balls[0],s=n.x-i.x,a=n.y-i.y,o=Math.hypot(s,a);o<.025||(y.aim.dx=s/o,y.aim.dy=a/o,ui())}function Rv(r){if(bt&&bt.unlock(),y.screen||!oe||!y.match)return;if(r.preventDefault(),Oe.cam==="passeio"){r.clientX<window.innerWidth*.42?y.walkMove={id:r.pointerId,x0:r.clientX,y0:r.clientY}:y.walkLook={id:r.pointerId,x:r.clientX,y:r.clientY};try{Ee("gl").setPointerCapture(r.pointerId)}catch{}return}if(y.state!=="aiming"||!qn())return;let e=y.match,t=e.balls[0];if(y.ballInHand){let p=oe.project(t.x,t.y);if(Math.hypot(p.x-r.clientX,p.y-r.clientY)<=58){y.drag={kind:"cue",id:r.pointerId};return}let m=oe.pickTable(r.clientX,r.clientY);m&&Nf(m);return}let n=Math.hypot(y.aim.dx,y.aim.dy)||1,i=oe.project(t.x,t.y),s=Math.max(.04,Math.min(2.54-.04,t.x+y.aim.dx/n*.55)),a=Math.max(.04,Math.min(1.27-.04,t.y+y.aim.dy/n*.55)),o=oe.project(s,a),c=i.x-o.x,l=i.y-o.y,h=Math.hypot(c,l)||1;c/=h,l/=h;let u=Math.max(0,Math.min(h*1.3,(r.clientX-i.x)*c+(r.clientY-i.y)*l)),d=Math.hypot(r.clientX-(i.x+c*u),r.clientY-(i.y+l*u));if(Math.hypot(r.clientX-i.x,r.clientY-i.y)<56||d<42){try{Ee("gl").setPointerCapture(r.pointerId)}catch{}y.drag={kind:"pull",id:r.pointerId,sx:r.clientX,sy:r.clientY,startPower:y.aim.power,ax:c,ay:l,proj:0,dist:Math.max(90,h*1.05)};return}try{Ee("gl").setPointerCapture(r.pointerId)}catch{}y.drag={kind:"aim",id:r.pointerId},Ff(r.clientX,r.clientY)}function Cv(r){if(Oe.cam==="passeio"&&oe&&y.match&&!y.screen)if(y.walkMove&&r.pointerId===y.walkMove.id){let e=Math.max(-1,Math.min(1,(r.clientX-y.walkMove.x0)/64)),t=Math.max(-1,Math.min(1,(r.clientY-y.walkMove.y0)/64));oe.setWalkInput(e,t),r.preventDefault()}else y.walkLook&&r.pointerId===y.walkLook.id&&(oe.walkLook(r.clientX-y.walkLook.x,r.clientY-y.walkLook.y),y.walkLook.x=r.clientX,y.walkLook.y=r.clientY,r.preventDefault());if(y.drag&&r.pointerId===y.drag.id&&oe&&y.match&&y.state==="aiming"){if(y.drag.kind==="cue"){if(y.ballInHand){let e=oe.pickTable(r.clientX,r.clientY);e&&Nf(e)}}else if(y.drag.kind==="aim"&&!y.ballInHand)Ff(r.clientX,r.clientY);else if(y.drag.kind==="pull"&&!y.ballInHand){let e=y.drag,t=(r.clientX-e.sx)*e.ax+(r.clientY-e.sy)*e.ay;e.proj=t;let n=Math.max(.04,Math.min(1,e.startPower+t/e.dist));Math.abs(n-y.aim.power)>.003&&(y.aim.power=n,Rl(),ui())}}y.powerDrag===r.pointerId&&Of(r),y.spinDrag===r.pointerId&&Rf(r)}function yf(r){if(y.walkMove&&r.pointerId===y.walkMove.id&&(y.walkMove=null,oe&&oe.setWalkInput(0,0)),y.walkLook&&r.pointerId===y.walkLook.id&&(y.walkLook=null),y.drag&&r.pointerId===y.drag.id){let e=y.drag;y.drag=null,e.kind==="pull"&&r.type!=="pointercancel"&&e.proj>12&&y.state==="aiming"&&!y.ballInHand&&qn()&&!y.screen&&Cf()}y.powerDrag===r.pointerId&&(y.powerDrag=null),y.spinDrag===r.pointerId&&(y.spinDrag=null)}function Of(r){let e=Ee("power-track").getBoundingClientRect(),t=1-(r.clientY-e.top)/e.height;y.aim.power=Math.max(.04,Math.min(1,t)),Rl(),ui()}function Mf(r){let e=Math.cos(r),t=Math.sin(r),n=y.aim.dx*e-y.aim.dy*t,i=y.aim.dx*t+y.aim.dy*e;y.aim.dx=n,y.aim.dy=i,ui()}function bf(r,e){let t=null,n=null,i=()=>{clearTimeout(t),clearInterval(n),t=n=null};r.addEventListener("pointerdown",s=>{s.preventDefault(),bt&&bt.unlock(),!(y.screen||!y.match||y.state!=="aiming"||y.ballInHand||!qn())&&(e(),t=setTimeout(()=>{n=setInterval(e,45)},260))}),["pointerup","pointerleave","pointercancel"].forEach(s=>r.addEventListener(s,i))}function tu(){return typeof window.AndroidLan<"u"}function gr(r){if(!(!y.lan||!y.lan.connected))try{window.AndroidLan.send(JSON.stringify(r))}catch{}}function Pv(){if(!tu()){y.lanUi.error="LAN só funciona no app Android.",Zt();return}let r=y.pick.mode==="points"?"points":"eightball";y.lanUi={phase:"hosting",ips:[],port:pa,ip:"",error:"",mode:r},y.lan={role:"host",connected:!1,names:[jn(),"Oponente"],matchNo:1,mode:r};try{window.AndroidLan.host()}catch{y.lanUi.error="Não foi possível abrir a sala.",y.lanUi.phase="idle",y.lan=null}Zt()}function Iv(){if(!tu()){y.lanUi.error="LAN só funciona no app Android.",Zt();return}let r=Ee("lan-ip"),e=(r?r.value:y.lanUi.ip||"").trim();if(y.lanUi.ip=e,!/^\d{1,3}(\.\d{1,3}){3}$/.test(e)){y.lanUi.error="Digite um IP válido (ex.: 192.168.0.12).",Zt();return}y.lanUi.phase="joining",y.lanUi.error="",y.lan={role:"guest",connected:!1,names:["Anfitrião",jn()],matchNo:1,mode:null};try{window.AndroidLan.join(e,String(pa))}catch{y.lanUi.error="Não foi possível conectar.",y.lanUi.phase="idle",y.lan=null}Zt()}function nu(r=!0){y.lan&&y.lan.connected&&r&&gr({t:"bye"});try{window.AndroidLan&&window.AndroidLan.stop()}catch{}y.lan=null,y.lanUi={phase:"idle",ips:[],port:pa,ip:y.lanUi.ip||"",error:"",mode:y.lanUi.mode||y.pick.mode||"eightball"}}function Sf(){fr("Oponente desconectou",2600),va()}function Lv(r){if(!y.lan)return;y.breakFirst=0,y.lan.names=[jn(),ki(y.lan.names[1],"Oponente")],y.lan.matchNo=Math.max(1,y.lan.matchNo||1);let e=Sr({mode:r==="points"?"points":"eightball",names:y.lan.names});e.turn=0,gr({t:"start",mode:e.mode,firstTurn:0,matchNo:y.lan.matchNo,names:y.lan.names}),ga(e,{localIdx:0,lan:y.lan})}function Bf(){if(!y.lan||!y.match)return;y.lan.matchNo=(y.lan.matchNo||1)+1,y.breakFirst=1-(y.breakFirst||0);let r=y.mode,e=y.lan.names,t=Sr({mode:r,names:e});t.turn=y.breakFirst,gr({t:"start",mode:r,firstTurn:y.breakFirst,matchNo:y.lan.matchNo,names:e}),ga(t,{localIdx:0,lan:y.lan})}function Dv(r){if(!y.lan)return;y.lan.names=[ki(r.names&&r.names[0],"Anfitrião"),ki(r.names&&r.names[1],jn())],y.lan.matchNo=r.matchNo||y.lan.matchNo||1;let e=r.mode==="points"?"points":"eightball";y.lan.mode=e;let t=Sr({mode:e,names:y.lan.names});t.turn=r.firstTurn?1:0,y.breakFirst=t.turn,ga(t,{localIdx:1,lan:y.lan})}function Uv(r){let e=y.match;if(!e||!Array.isArray(r.dir))return;y.screen&&["pause","settings","help","cues"].includes(y.screen)&&fa(),y.waitSync&&(y.waitSync=null),y.pendingSync&&(y.pendingSync=null);let t=e.balls[0],n=Number(r.cuePos&&r.cuePos[0]),i=Number(r.cuePos&&r.cuePos[1]);(!Number.isFinite(n)||!Number.isFinite(i))&&(n=t.x,i=t.y),t.x=Math.max(.028575,Math.min(2.54-.028575,n)),t.y=Math.max(.028575,Math.min(1.27-.028575,i)),t.onTable=!0,Mn(t),e.ballInHand=!1,oe&&(oe.setAimState({bx:t.x,by:t.y,dx:r.dir[0],dy:r.dir[1],pull:0}),oe.syncBalls(e.balls,0)),mr(),Qh({dirX:r.dir[0],dirY:r.dir[1],power:r.power,spinX:r.spin&&r.spin[0]||0,spinY:r.spin&&r.spin[1]||0,cueId:r.cueId})}function Hf(r){let e=y.match;if(!e||!r||!r.state)return;Tu(e,r.state),oe&&oe.syncBalls(e.balls,0),y.sim=null,y.waitSync=null,y.pendingSync=null;let t=r.meta||{};Pf(t.events||[],!!t.foul,t.reasons||[],!!t.continueTurn&&!e.gameOver),e.gameOver?eu():$h()}function Nv(r){if(!(!y.lan||y.lan.role!=="guest")){if(y.state==="shooting"||y.state==="settling"){y.pendingSync=r;return}Hf(r)}}function Fv(r){if(!(!y.lan||!r||typeof r!="object"))switch(r.t){case"hello":y.lan.role==="host"&&!y.match&&(y.lan.names[1]=ki(r.name,"Oponente"),Lv(y.lan.mode||"eightball"));break;case"start":y.lan.role==="guest"&&Dv(r);break;case"shot":y.match&&Uv(r);break;case"sync":y.match&&Nv(r);break;case"rematch":y.lan.role==="host"&&y.match&&y.match.gameOver&&Bf();break;case"bye":y.match?(fr("Oponente saiu da partida",2200),va()):(y.lanUi.error="O oponente saiu.",y.lanUi.phase="idle",y.screen==="lan"&&Zt());break}}function Ov(r,e){if(r==="hosting")y.lanUi.phase==="hosting"&&(y.lanUi.ips=Array.isArray(e&&e.ips)?e.ips:[],y.screen==="lan"&&Zt());else if(r==="connected"){if(!y.lan)return;y.lan.connected=!0,y.lan.role==="guest"?(gr({t:"hello",name:jn()}),y.lanUi.phase==="joining"&&(y.lanUi.phase="connecting-wait")):y.lanUi.phase==="hosting"&&(y.lanUi.phase="peer"),y.screen==="lan"&&Zt()}else if(r==="line")e&&typeof e=="object"&&Fv(e);else if(r==="error"){let t=e&&e.message?String(e.message):"falha na conexão";y.lan&&(y.lan.connected=!1),y.match&&y.lan?Sf():(y.lan=null,y.lanUi.phase="idle",y.lanUi.error="LAN: "+t,y.screen==="lan"&&Zt())}else r==="disconnected"&&y.lan&&y.lan.connected&&(y.lan.connected=!1,y.match?Sf():(y.lanUi.phase="idle",y.lanUi.error="Conexão encerrada.",y.screen==="lan"&&Zt()))}function Bv(r){if(r){if(r.startsWith("cfg:")){let[,e,t]=r.split(":");e==="sound"?Oe.sound=t==="on":e==="vibrate"?Oe.vibrate=t==="on":(e==="assist"||e==="cam"||e==="cpu")&&(Oe[e]=t),Bi(),e==="sound"&&bt.setEnabled(Oe.sound),e==="cam"&&oe&&oe.setCameraMode(Oe.cam),Zt(),In();return}if(r.startsWith("pick:")){let[,e,t]=r.split(":");y.pick[e]=t,y.screen==="lan"&&(y.lanUi.mode=t),Zt();return}if(r.startsWith("cue:")){let e=r.slice(4);br.some(t=>t.id===e)&&(Oe.cue=e,Bi(),oe&&oe.setCueStyle(e)),Zt();return}switch(r){case"practice":Zh("practice",{names:[jn(),""],cpuIdx:-1});break;case"local":y.pick={mode:"eightball"},y.tempNames=[jn(),y.tempNames[1]&&y.tempNames[1]!==jn()?y.tempNames[1]:"Jogador 2"],Hi("local","menu");break;case"cpu":y.pick={mode:"eightball"},Hi("cpu","menu");break;case"lan":y.pick={mode:y.lanUi.mode==="points"?"points":"eightball"},y.lanUi={phase:"idle",ips:[],port:pa,ip:y.lanUi.ip||"",error:"",mode:y.pick.mode},Hi("lan","menu");break;case"go-local":{let e=[ki(y.tempNames[0],"Jogador 1"),ki(y.tempNames[1],"Jogador 2")];Zh(y.pick.mode,{names:e,cpuIdx:-1});break}case"go-cpu":Zh(y.pick.mode,{names:[jn(),yu[Oe.cpu]||"CPU"],cpuIdx:1,cpuLevel:Oe.cpu});break;case"regen":{let e=Ee("set-seed"),t=e?parseInt(e.value,10):Oe.seed;Number.isFinite(t)||(t=Oe.seed),Oe.seed=Math.max(1,Math.min(999999,Math.floor(t))),Bi(),oe&&oe.regenerate(Oe.seed),Zt();break}case"settings":wl("settings");break;case"help":wl("help");break;case"cues":wl("cues");break;case"back":Uf();break;case"resume":Df();break;case"quit":va();break;case"rematch":Ev();break;case"lan-host":Pv();break;case"lan-join":Iv();break;case"lan-stop":nu(!0),Zt();break}}}function Hv(){let r=y.screen;return r?r==="menu"?!1:(Uf(),!0):y.match&&y.state!=="over"?(Lf(),!0):!1}function kv(){Ee("gl").addEventListener("pointerdown",Rv),window.addEventListener("pointermove",Cv,{passive:!1}),window.addEventListener("pointerup",yf),window.addEventListener("pointercancel",yf),window.addEventListener("pointerdown",()=>{bt&&bt.unlock()},{passive:!0}),Ee("btn-menu").addEventListener("click",()=>{bt&&bt.unlock(),Lf()}),Ee("btn-cam").addEventListener("click",()=>{Oe.cam=Tl[(Tl.indexOf(Oe.cam)+1)%Tl.length],Bi(),y.drag=null,y.walkMove=null,y.walkLook=null,oe&&(oe.setCameraMode(Oe.cam),oe.setWalkInput(0,0)),Ln(y.ctlMode||"none"),In()}),Ee("btn-walk-exit").addEventListener("click",()=>{Oe.cam="mesa",Bi(),y.drag=null,y.walkMove=null,y.walkLook=null,oe&&(oe.setCameraMode("mesa"),oe.setWalkInput(0,0)),Ln(y.ctlMode||"none"),In()}),Ee("btn-assist").addEventListener("click",()=>{Oe.assist=El[(El.indexOf(Oe.assist)+1)%El.length],Bi(),ui(),In()}),Ee("btn-cue").addEventListener("click",()=>wl("cues")),Ee("btn-shoot").addEventListener("click",()=>{if(!(y.screen||!y.match)){if(y.ballInHand){Mv();return}Cf()}}),Ee("btn-spin-center").addEventListener("click",()=>{y.spinX=0,y.spinY=0,ma()});let e=Ee("spin-pad");e.addEventListener("pointerdown",n=>{if(!(y.screen||!y.match||y.state!=="aiming"||y.ballInHand||!qn())){n.preventDefault(),y.spinDrag=n.pointerId;try{e.setPointerCapture(n.pointerId)}catch{}Rf(n)}});let t=Ee("power-track");t.addEventListener("pointerdown",n=>{if(!(y.screen||!y.match||y.state!=="aiming"||y.ballInHand||!qn())){n.preventDefault(),y.powerDrag=n.pointerId;try{t.setPointerCapture(n.pointerId)}catch{}Of(n)}}),bf(Ee("nudge-l"),()=>Mf(.007)),bf(Ee("nudge-r"),()=>Mf(-.007)),Ee("screen").addEventListener("click",n=>{let i=n.target&&n.target.closest?n.target.closest("[data-act]"):null;i&&(bt&&(bt.unlock(),bt.play({type:"ui"})),Bv(i.dataset.act))}),Ee("screen").addEventListener("input",n=>{let i=n.target;if(!(!i||!i.id))if(i.id==="name0")y.tempNames[0]=i.value;else if(i.id==="name1")y.tempNames[1]=i.value;else if(i.id==="set-name")Oe.name=i.value.slice(0,12),Bi();else if(i.id==="set-seed"){let s=parseInt(i.value,10);Number.isFinite(s)&&(Oe.seed=Math.max(1,Math.min(999999,s)),Bi())}else i.id==="lan-ip"&&(y.lanUi.ip=i.value)})}function Jh(){oe&&oe.resize(window.innerWidth,window.innerHeight)}function zv(){Oe=wf(),bt.setEnabled(Oe.sound),oe=new bl(Ee("gl"),Oe.seed),oe.onCityEvent=(r,e)=>{r==="car"?bt.passBy(e.pan,e.speed):r==="gull"&&bt.gull(e.pan)},oe.setCueStyle(Oe.cue),oe.setCameraMode(Oe.cam),Jh(),window.addEventListener("resize",Jh),window.addEventListener("orientationchange",()=>setTimeout(Jh,250)),window.__sinuca={lanEvent(r,e){let t=null;if(typeof e=="string"&&e.length)try{t=JSON.parse(e)}catch{t=null}Ov(r,t)},backPressed(){return Hv()}},kv(),da(),requestAnimationFrame(us)}zv();})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
