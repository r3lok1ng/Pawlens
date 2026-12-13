(()=>{var Le={enabled:!0,depth:15,autoAnalyze:!0,showPanel:!0,showSquareHints:!0,scoreFormat:"side",timeCapMs:0},re="settings";async function Oe(){try{let r=await chrome.storage.sync.get(re);return{...Le,...r?.[re]??{}}}catch{return{...Le}}}async function Ne(r){let e={...await Oe(),...r};return await chrome.storage.sync.set({[re]:e}),e}function Ct(r){let e=(t,n)=>{n==="sync"&&t[re]&&r({...Le,...t[re].newValue??{}})};return chrome.storage.onChanged.addListener(e),()=>chrome.storage.onChanged.removeListener(e)}var he={x:0,y:0,collapsed:!1};async function At(){try{let r=await chrome.storage.local.get("layout");return{...he,...r?.layout??{}}}catch{return{...he}}}async function Pt(r){try{await chrome.storage.local.set({layout:r})}catch{}}function Mt(r,e,t){if(!r)return null;let n=t==="side"&&e==="b"?-1:1;return r.value*n}function Tt(r,e,t){if(!r)return"\u2014";let n=Mt(r,e,t);if(r.type==="mate")return n===0?"#":`${n>0?"+":"\u2212"}M${Math.abs(n)}`;let i=n/100,s=Math.abs(i);if(s<.005)return"0.00";let a=s>=10?s.toFixed(1):s.toFixed(2);return`${i>0?"+":"\u2212"}${a}`}function $t(r,e,t){if(!r)return"even";let n=Mt(r,e,t);return r.type==="mate"?n===0?"even":n>0?"good":"bad":Math.abs(n)<20?"even":n>0?"good":"bad"}function Lt(r,e){if(!r)return .5;if(r.type==="mate")return r.value===0?.5:r.value>0?.985:.015;let t=e==="w"?r.value:-r.value,n=Math.max(-1200,Math.min(1200,t));return 1/(1+Math.exp(-n/340))}function Ot(r){return r?r>=1e9?`${(r/1e9).toFixed(2)} \u043C\u043B\u0440\u0434`:r>=1e6?`${(r/1e6).toFixed(r>=1e7?0:1)} \u043C\u043B\u043D`:r>=1e3?`${Math.round(r/1e3)} \u0442\u044B\u0441`:String(r):"\u2014"}function Nt(r){return r?r>=1e6?`${(r/1e6).toFixed(2)} Mn/s`:`${Math.round(r/1e3)} kn/s`:"\u2014"}function ie(r){return/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(r)?{from:r.slice(0,2),to:r.slice(2,4),promotion:r.length>4?r.slice(4,5):void 0}:null}var qt="pawnlens-content";var de=class{constructor(e){this.hooks=e}port=null;nextId=1;reconnectTimer=null;closed=!1;connect(){if(this.closed||this.port)return;let e=chrome.runtime.connect({name:qt});this.port=e,e.onMessage.addListener(t=>{t.type==="analysis"?this.hooks.onSnapshot(t.id,t.snapshot):t.type==="engine-state"?this.hooks.onEngineState(t.state,t.detail):t.type==="error"&&this.hooks.onEngineState("error",t.detail)}),e.onDisconnect.addListener(()=>{this.port=null,!this.closed&&(this.reconnectTimer=setTimeout(()=>this.connect(),400))})}analyze(e,t,n){let i=this.nextId++;return this.connect(),this.post({type:"analyze",id:i,fen:e,depth:t,movetime:n}),i}stop(e){this.post({type:"stop",id:e})}clearCache(){this.post({type:"clear-cache"})}dispose(){this.closed=!0,this.reconnectTimer&&clearTimeout(this.reconnectTimer);try{this.port?.disconnect()}catch{}this.port=null}post(e){try{this.port?.postMessage(e)}catch{this.port=null,this.connect();try{this.port?.postMessage(e)}catch{}}}};function lr(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function cr(r,e,t,n,i){let s={move:r,variations:i};return e&&(s.suffix=e),t&&(s.nag=t),n!==null&&(s.comment=n),s}function ur(...r){let[e,...t]=r,n=e;for(let i of t)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return e}function pr(r,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:r,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function fr(r,e){function t(){this.constructor=r}t.prototype=e.prototype,r.prototype=new t}function ee(r,e,t,n){var i=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(i,ee.prototype),i.expected=e,i.found=t,i.location=n,i.name="SyntaxError",i}fr(ee,Error);function qe(r,e,t){return t=t||" ",r.length>e?r:(e-=r.length,t+=t.repeat(e),r+t.slice(0,e))}ee.prototype.format=function(r){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<r.length;n++)if(r[n].source===this.location.source){t=r[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,s=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,a=this.location.source+":"+s.line+":"+s.column;if(t){var l=this.location.end,f=qe("",s.line.toString().length," "),h=t[i.line-1],g=i.line===l.line?l.column:h.length+1,E=g-i.column||1;e+=`
 --> `+a+`
`+f+` |
`+s.line+" | "+h+`
`+f+" | "+qe("",i.column-1," ")+qe("",E,"^")}else e+=`
 at `+a}return e};ee.buildMessage=function(r,e){var t={literal:function(h){return'"'+i(h.text)+'"'},class:function(h){var g=h.parts.map(function(E){return Array.isArray(E)?s(E[0])+"-"+s(E[1]):s(E)});return"["+(h.inverted?"^":"")+g.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(h){return h.description}};function n(h){return h.charCodeAt(0).toString(16).toUpperCase()}function i(h){return h.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(g){return"\\x0"+n(g)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(g){return"\\x"+n(g)})}function s(h){return h.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(g){return"\\x0"+n(g)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(g){return"\\x"+n(g)})}function a(h){return t[h.type](h)}function l(h){var g=h.map(a),E,m;if(g.sort(),g.length>0){for(E=1,m=1;E<g.length;E++)g[E-1]!==g[E]&&(g[m]=g[E],m++);g.length=m}switch(g.length){case 1:return g[0];case 2:return g[0]+" or "+g[1];default:return g.slice(0,-1).join(", ")+", or "+g[g.length-1]}}function f(h){return h?'"'+i(h)+'"':"end of input"}return"Expected "+l(r)+" but "+f(e)+" found."};function hr(r,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,i={pgn:xt},s=xt,a="[",l='"',f="]",h=".",g="O-O-O",E="O-O",m="0-0-0",x="0-0",S="$",C="{",K="}",Ae=";",Pe="(",on=")",et="1-0",tt="0-1",nt="1/2-1/2",an="*",Me=/^[a-zA-Z]/,rt=/^[^"]/,ce=/^[0-9]/,it=/^[.]/,st=/^[a-zA-Z1-8\-=]/,ln=/^[+#]/,ot=/^[!?]/,at=/^[^}]/,lt=/^[^\r\n]/,ct=/^[ \t\r\n]/,cn=B("tag pair"),un=T("[",!1),ut=T('"',!1),pn=T("]",!1),fn=B("tag name"),Te=H([["a","z"],["A","Z"]],!1,!1),hn=B("tag value"),pt=H(['"'],!0,!1),dn=B("move number"),ue=H([["0","9"]],!1,!1),gn=T(".",!1),ft=H(["."],!1,!1),mn=B("standard algebraic notation"),bn=T("O-O-O",!1),vn=T("O-O",!1),_n=T("0-0-0",!1),xn=T("0-0",!1),ht=H([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),yn=H(["+","#"],!1,!1),wn=B("suffix annotation"),dt=H(["!","?"],!1,!1),En=B("NAG"),Sn=T("$",!1),kn=B("brace comment"),Cn=T("{",!1),gt=H(["}"],!0,!1),An=T("}",!1),Pn=B("rest of line comment"),Mn=T(";",!1),mt=H(["\r",`
`],!0,!1),Tn=B("variation"),$n=T("(",!1),Ln=T(")",!1),On=B("game termination marker"),Nn=T("1-0",!1),qn=T("0-1",!1),Fn=T("1/2-1/2",!1),In=T("*",!1),Bn=B("whitespace"),bt=H([" ","	","\r",`
`],!1,!1),Rn=function(o,u){return pr(o,u)},Un=function(o){return Object.fromEntries(o)},Dn=function(o,u){return[o,u]},Hn=function(o,u){return{root:o,marker:u}},Kn=function(o,u){return ur(lr(o),...u.flat())},zn=function(o,u,p,v,_){return cr(o,u,p,v,_)},Vn=function(o){return o},Qn=function(o){return o.replace(/[\r\n]+/g," ")},Gn=function(o){return o.trim()},jn=function(o){return o},Wn=function(o,u){return{result:o,comment:u}},c=e.peg$currPos|0,Z=[{line:1,column:1}],U=c,pe=e.peg$maxFailExpected||[],d=e.peg$silentFails|0,ne;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');s=i[e.startRule]}function T(o,u){return{type:"literal",text:o,ignoreCase:u}}function H(o,u,p){return{type:"class",parts:o,inverted:u,ignoreCase:p}}function Yn(){return{type:"end"}}function B(o){return{type:"other",description:o}}function vt(o){var u=Z[o],p;if(u)return u;if(o>=Z.length)p=Z.length-1;else for(p=o;!Z[--p];);for(u=Z[p],u={line:u.line,column:u.column};p<o;)r.charCodeAt(p)===10?(u.line++,u.column=1):u.column++,p++;return Z[o]=u,u}function _t(o,u,p){var v=vt(o),_=vt(u),k={source:n,start:{offset:o,line:v.line,column:v.column},end:{offset:u,line:_.line,column:_.column}};return k}function b(o){c<U||(c>U&&(U=c,pe=[]),pe.push(o))}function Xn(o,u,p){return new ee(ee.buildMessage(o,u),o,u,p)}function xt(){var o,u,p;return o=c,u=Zn(),p=tr(),o=Rn(u,p),o}function Zn(){var o,u,p;for(o=c,u=[],p=yt();p!==t;)u.push(p),p=yt();return p=N(),o=Un(u),o}function yt(){var o,u,p,v,_,k,G;return d++,o=c,N(),r.charCodeAt(c)===91?(u=a,c++):(u=t,d===0&&b(un)),u!==t?(N(),p=Jn(),p!==t?(N(),r.charCodeAt(c)===34?(v=l,c++):(v=t,d===0&&b(ut)),v!==t?(_=er(),r.charCodeAt(c)===34?(k=l,c++):(k=t,d===0&&b(ut)),k!==t?(N(),r.charCodeAt(c)===93?(G=f,c++):(G=t,d===0&&b(pn)),G!==t?o=Dn(p,_):(c=o,o=t)):(c=o,o=t)):(c=o,o=t)):(c=o,o=t)):(c=o,o=t),d--,o===t&&d===0&&b(cn),o}function Jn(){var o,u,p;if(d++,o=c,u=[],p=r.charAt(c),Me.test(p)?c++:(p=t,d===0&&b(Te)),p!==t)for(;p!==t;)u.push(p),p=r.charAt(c),Me.test(p)?c++:(p=t,d===0&&b(Te));else u=t;return u!==t?o=r.substring(o,c):o=u,d--,o===t&&(u=t,d===0&&b(fn)),o}function er(){var o,u,p;for(d++,o=c,u=[],p=r.charAt(c),rt.test(p)?c++:(p=t,d===0&&b(pt));p!==t;)u.push(p),p=r.charAt(c),rt.test(p)?c++:(p=t,d===0&&b(pt));return o=r.substring(o,c),d--,u=t,d===0&&b(hn),o}function tr(){var o,u,p;return o=c,u=wt(),N(),p=ar(),p===t&&(p=null),N(),o=Hn(u,p),o}function wt(){var o,u,p,v;for(o=c,u=$e(),u===t&&(u=null),p=[],v=Et();v!==t;)p.push(v),v=Et();return o=Kn(u,p),o}function Et(){var o,u,p,v,_,k,G,fe;if(o=c,N(),nr(),N(),u=rr(),u!==t){for(p=ir(),p===t&&(p=null),v=[],_=St();_!==t;)v.push(_),_=St();for(_=N(),k=$e(),k===t&&(k=null),G=[],fe=kt();fe!==t;)G.push(fe),fe=kt();o=zn(u,p,v,k,G)}else c=o,o=t;return o}function nr(){var o,u,p,v,_,k;for(d++,o=c,u=[],p=r.charAt(c),ce.test(p)?c++:(p=t,d===0&&b(ue));p!==t;)u.push(p),p=r.charAt(c),ce.test(p)?c++:(p=t,d===0&&b(ue));if(r.charCodeAt(c)===46?(p=h,c++):(p=t,d===0&&b(gn)),p!==t){for(v=N(),_=[],k=r.charAt(c),it.test(k)?c++:(k=t,d===0&&b(ft));k!==t;)_.push(k),k=r.charAt(c),it.test(k)?c++:(k=t,d===0&&b(ft));u=[u,p,v,_],o=u}else c=o,o=t;return d--,o===t&&(u=t,d===0&&b(dn)),o}function rr(){var o,u,p,v,_,k;if(d++,o=c,u=c,r.substr(c,5)===g?(p=g,c+=5):(p=t,d===0&&b(bn)),p===t&&(r.substr(c,3)===E?(p=E,c+=3):(p=t,d===0&&b(vn)),p===t&&(r.substr(c,5)===m?(p=m,c+=5):(p=t,d===0&&b(_n)),p===t&&(r.substr(c,3)===x?(p=x,c+=3):(p=t,d===0&&b(xn)),p===t))))if(p=c,v=r.charAt(c),Me.test(v)?c++:(v=t,d===0&&b(Te)),v!==t){if(_=[],k=r.charAt(c),st.test(k)?c++:(k=t,d===0&&b(ht)),k!==t)for(;k!==t;)_.push(k),k=r.charAt(c),st.test(k)?c++:(k=t,d===0&&b(ht));else _=t;_!==t?(v=[v,_],p=v):(c=p,p=t)}else c=p,p=t;return p!==t?(v=r.charAt(c),ln.test(v)?c++:(v=t,d===0&&b(yn)),v===t&&(v=null),p=[p,v],u=p):(c=u,u=t),u!==t?o=r.substring(o,c):o=u,d--,o===t&&(u=t,d===0&&b(mn)),o}function ir(){var o,u,p;for(d++,o=c,u=[],p=r.charAt(c),ot.test(p)?c++:(p=t,d===0&&b(dt));p!==t;)u.push(p),u.length>=2?p=t:(p=r.charAt(c),ot.test(p)?c++:(p=t,d===0&&b(dt)));return u.length<1?(c=o,o=t):o=u,d--,o===t&&(u=t,d===0&&b(wn)),o}function St(){var o,u,p,v,_;if(d++,o=c,N(),r.charCodeAt(c)===36?(u=S,c++):(u=t,d===0&&b(Sn)),u!==t){if(p=c,v=[],_=r.charAt(c),ce.test(_)?c++:(_=t,d===0&&b(ue)),_!==t)for(;_!==t;)v.push(_),_=r.charAt(c),ce.test(_)?c++:(_=t,d===0&&b(ue));else v=t;v!==t?p=r.substring(p,c):p=v,p!==t?o=Vn(p):(c=o,o=t)}else c=o,o=t;return d--,o===t&&d===0&&b(En),o}function $e(){var o;return o=sr(),o===t&&(o=or()),o}function sr(){var o,u,p,v,_;if(d++,o=c,r.charCodeAt(c)===123?(u=C,c++):(u=t,d===0&&b(Cn)),u!==t){for(p=c,v=[],_=r.charAt(c),at.test(_)?c++:(_=t,d===0&&b(gt));_!==t;)v.push(_),_=r.charAt(c),at.test(_)?c++:(_=t,d===0&&b(gt));p=r.substring(p,c),r.charCodeAt(c)===125?(v=K,c++):(v=t,d===0&&b(An)),v!==t?o=Qn(p):(c=o,o=t)}else c=o,o=t;return d--,o===t&&(u=t,d===0&&b(kn)),o}function or(){var o,u,p,v,_;if(d++,o=c,r.charCodeAt(c)===59?(u=Ae,c++):(u=t,d===0&&b(Mn)),u!==t){for(p=c,v=[],_=r.charAt(c),lt.test(_)?c++:(_=t,d===0&&b(mt));_!==t;)v.push(_),_=r.charAt(c),lt.test(_)?c++:(_=t,d===0&&b(mt));p=r.substring(p,c),o=Gn(p)}else c=o,o=t;return d--,o===t&&(u=t,d===0&&b(Pn)),o}function kt(){var o,u,p,v;return d++,o=c,N(),r.charCodeAt(c)===40?(u=Pe,c++):(u=t,d===0&&b($n)),u!==t?(p=wt(),p!==t?(N(),r.charCodeAt(c)===41?(v=on,c++):(v=t,d===0&&b(Ln)),v!==t?o=jn(p):(c=o,o=t)):(c=o,o=t)):(c=o,o=t),d--,o===t&&d===0&&b(Tn),o}function ar(){var o,u,p;return d++,o=c,r.substr(c,3)===et?(u=et,c+=3):(u=t,d===0&&b(Nn)),u===t&&(r.substr(c,3)===tt?(u=tt,c+=3):(u=t,d===0&&b(qn)),u===t&&(r.substr(c,7)===nt?(u=nt,c+=7):(u=t,d===0&&b(Fn)),u===t&&(r.charCodeAt(c)===42?(u=an,c++):(u=t,d===0&&b(In))))),u!==t?(N(),p=$e(),p===t&&(p=null),o=Wn(u,p)):(c=o,o=t),d--,o===t&&(u=t,d===0&&b(On)),o}function N(){var o,u;for(d++,o=[],u=r.charAt(c),ct.test(u)?c++:(u=t,d===0&&b(bt));u!==t;)o.push(u),u=r.charAt(c),ct.test(u)?c++:(u=t,d===0&&b(bt));return d--,u=t,d===0&&b(Bn),o}if(ne=s(),e.peg$library)return{peg$result:ne,peg$currPos:c,peg$FAILED:t,peg$maxFailExpected:pe,peg$maxFailPos:U};if(ne!==t&&c===r.length)return ne;throw ne!==t&&c<r.length&&b(Yn()),Xn(pe,U<r.length?r.charAt(U):null,U<r.length?_t(U,U+1):_t(U,U))}var me=0xffffffffffffffffn;function Fe(r,e){return(r<<e|r>>64n-e)&0xffffffffffffffffn}function Ft(r,e){return r*e&me}function dr(r){return function(){let e=BigInt(r&me),t=BigInt(r>>64n&me),n=Ft(Fe(Ft(e,5n),7n),9n);return t^=e,e=(Fe(e,24n)^t^t<<16n)&me,t=Fe(t,37n),r=t<<64n|e,n}}var ve=dr(0xa187eb39cdcaed8f31c4b365b102e01en),gr=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ve()))),mr=Array.from({length:8},()=>ve()),br=Array.from({length:16},()=>ve()),Ie=ve(),O="w",I="b",A="p",He="n",be="b",oe="r",Q="q",P="k",Be="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",J=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:i,from:s,to:a,flags:l,captured:f,promotion:h}=t,g=$(s),E=$(a);this.color=n,this.piece=i,this.from=g,this.to=E,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=g+E,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let m in w)w[m]&l&&(this.flags+=j[m]);f&&(this.captured=f),h&&(this.promotion=h,this.lan+=h)}isCapture(){return this.flags.indexOf(j.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(j.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(j.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(j.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(j.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(j.BIG_PAWN)>-1}},L=-1,j={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var w={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Ke={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},vr={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},_r={...Ke,...vr},y={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Re={b:[16,32,17,15],w:[-16,-32,-17,-15]},It={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},xr=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],yr=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],wr={p:1,n:2,b:4,r:8,q:16,k:32},Er="pnbrqkPNBRQK",Bt=[He,be,oe,Q],Sr=7,kr=6,Cr=1,Ar=0,ge={[P]:w.KSIDE_CASTLE,[Q]:w.QSIDE_CASTLE},z={w:[{square:y.a1,flag:w.QSIDE_CASTLE},{square:y.h1,flag:w.KSIDE_CASTLE}],b:[{square:y.a8,flag:w.QSIDE_CASTLE},{square:y.h8,flag:w.KSIDE_CASTLE}]},Pr={b:Cr,w:kr},Ue="--";function W(r){return r>>4}function ae(r){return r&15}function Ut(r){return"0123456789".indexOf(r)!==-1}function $(r){let e=ae(r),t=W(r);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function se(r){return r===O?I:O}function Mr(r){let e=r.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<i.length;a++){let l=0,f=!1;for(let h=0;h<i[a].length;h++)if(Ut(i[a][h])){if(f)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};l+=parseInt(i[a][h],10),f=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[a][h]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};l+=1,f=!1}if(l!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let s=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:a,regex:l}of s){if(!l.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((e[0].match(l)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(i[0]+i[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Tr(r,e){let t=r.from,n=r.to,i=r.piece,s=0,a=0,l=0;for(let f=0,h=e.length;f<h;f++){let g=e[f].from,E=e[f].to,m=e[f].piece;i===m&&t!==g&&n===E&&(s++,W(t)===W(g)&&a++,ae(t)===ae(g)&&l++)}return s>0?a>0&&l>0?$(t):l>0?$(t).charAt(1):$(t).charAt(0):""}function V(r,e,t,n,i,s=void 0,a=w.NORMAL){let l=W(n);if(i===A&&(l===Sr||l===Ar))for(let f=0;f<Bt.length;f++){let h=Bt[f];r.push({color:e,from:t,to:n,piece:i,captured:s,promotion:h,flags:a|w.PROMOTION})}else r.push({color:e,from:t,to:n,piece:i,captured:s,flags:a})}function Rt(r){let e=r.charAt(0);return e>="a"&&e<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:A:(e=e.toLowerCase(),e==="o"?P:e)}function De(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var F=class{_board=new Array(128);_turn=O;_header={};_kings={w:L,b:L};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Be,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:L,b:L},this._turn=O,this._castling={w:0,b:0},this._epSquare=L,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{..._r},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){let l=["-","-","0","1"];e=i.concat(l.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){let{ok:l,error:f}=Mr(e);if(!l)throw new Error(f)}let s=i[0],a=0;this.clear({preserveHeaders:n});for(let l=0;l<s.length;l++){let f=s.charAt(l);if(f==="/")a+=8;else if(Ut(f))a+=parseInt(f,10);else{let h=f<"a"?O:I;this._put({type:f.toLowerCase(),color:h},$(a)),a++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=w.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=w.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=w.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=w.QSIDE_CASTLE),this._epSquare=i[3]==="-"?L:y[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let a=y.a8;a<=y.h1;a++){if(this._board[a]){t>0&&(n+=t,t=0);let{color:l,type:f}=this._board[a];n+=l===O?f.toUpperCase():f.toLowerCase()}else t++;a+1&136&&(t>0&&(n+=t),a!==y.h1&&(n+="/"),t=0,a+=8)}let i="";this._castling[O]&w.KSIDE_CASTLE&&(i+="K"),this._castling[O]&w.QSIDE_CASTLE&&(i+="Q"),this._castling[I]&w.KSIDE_CASTLE&&(i+="k"),this._castling[I]&w.QSIDE_CASTLE&&(i+="q"),i=i||"-";let s="-";if(this._epSquare!==L)if(e)s=$(this._epSquare);else{let a=this._epSquare+(this._turn===O?16:-16),l=[a+1,a-1];for(let f of l){if(f&136)continue;let h=this._turn;if(this._board[f]?.color===h&&this._board[f]?.type===A){this._makeMove({color:h,from:f,to:this._epSquare,piece:A,captured:A,flags:w.EP_CAPTURE});let g=!this._isKingAttacked(h);if(this._undoMove(),g){s=$(this._epSquare);break}}}}return[n,this._turn,i,s,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],i={w:0,b:1}[t],s={p:0,n:1,b:2,r:3,q:4,k:5}[n];return gr[i][s][e]}_epKey(){return this._epSquare===L?0n:mr[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return br[e]}_computeHash(){let e=0n;for(let t=y.a8;t<=y.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Ie),e}_updateSetup(e){this._history.length>0||(e!==Be?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Be)}get(e){return this._board[y[e]]}findPiece(e){let t=[];for(let n=y.a8;n<=y.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push($(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(Er.indexOf(e.toLowerCase())===-1||!(n in y))return!1;let i=y[n];if(e==P&&!(this._kings[t]==L||this._kings[t]==i))return!1;let s=this._board[i];return s&&s.type===P&&(this._kings[s.color]=L),this._set(i,{type:e,color:t}),e===P&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(y[e]),t&&t.type===P&&(this._kings[t.color]=L),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[y.e1]?.type===P&&this._board[y.e1]?.color===O,t=this._board[y.e8]?.type===P&&this._board[y.e8]?.color===I;(!e||this._board[y.a1]?.type!==oe||this._board[y.a1]?.color!==O)&&(this._castling.w&=-65),(!e||this._board[y.h1]?.type!==oe||this._board[y.h1]?.color!==O)&&(this._castling.w&=-33),(!t||this._board[y.a8]?.type!==oe||this._board[y.a8]?.color!==I)&&(this._castling.b&=-65),(!t||this._board[y.h8]?.type!==oe||this._board[y.h8]?.color!==I)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===L)return;let e=this._epSquare+(this._turn===O?-16:16),t=this._epSquare+(this._turn===O?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==se(this._turn)||this._board[t]?.type!==A){this._hash^=this._epKey(),this._epSquare=L;return}let i=s=>!(s&136)&&this._board[s]?.color===this._turn&&this._board[s]?.type===A;n.some(i)||(this._hash^=this._epKey(),this._epSquare=L)}_attacked(e,t,n){let i=[];for(let s=y.a8;s<=y.h1;s++){if(s&136){s+=7;continue}if(this._board[s]===void 0||this._board[s].color!==e)continue;let a=this._board[s],l=s-t;if(l===0)continue;let f=l+119;if(xr[f]&wr[a.type]){if(a.type===A){if(l>0&&a.color===O||l<=0&&a.color===I)if(n)i.push($(s));else return!0;continue}if(a.type==="n"||a.type==="k")if(n){i.push($(s));continue}else return!0;let h=yr[f],g=s+h,E=!1;for(;g!==t;){if(this._board[g]!=null){E=!0;break}g+=h}if(!E)if(n){i.push($(s));continue}else return!0}}return n?i:!1}attackers(e,t){return t?this._attacked(t,y[e],!0):this._attacked(this._turn,y[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(se(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,y[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,i=0;for(let s=y.a8;s<=y.h1;s++){if(i=(i+1)%2,s&136){s+=7;continue}let a=this._board[s];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===be&&t.push(i),n++)}if(n===2)return!0;if(n===3&&(e[be]===1||e[He]===1))return!0;if(n===e[be]+2){let s=0,a=t.length;for(let l=0;l<a;l++)s+=t[l];if(s===0||s===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let i=this._moves({square:t,piece:n});return e?i.map(s=>new J(this,s)):i.map(s=>this._moveToSan(s,i))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let i=n?n.toLowerCase():void 0,s=t?.toLowerCase(),a=[],l=this._turn,f=se(l),h=y.a8,g=y.h1,E=!1;if(i)if(i in y)h=g=y[i],E=!0;else return[];for(let x=h;x<=g;x++){if(x&136){x+=7;continue}if(!this._board[x]||this._board[x].color===f)continue;let{type:S}=this._board[x],C;if(S===A){if(s&&s!==S)continue;C=x+Re[l][0],this._board[C]||(V(a,l,x,C,A),C=x+Re[l][1],Pr[l]===W(x)&&!this._board[C]&&V(a,l,x,C,A,void 0,w.BIG_PAWN));for(let K=2;K<4;K++)C=x+Re[l][K],!(C&136)&&(this._board[C]?.color===f?V(a,l,x,C,A,this._board[C].type,w.CAPTURE):C===this._epSquare&&V(a,l,x,C,A,A,w.EP_CAPTURE))}else{if(s&&s!==S)continue;for(let K=0,Ae=It[S].length;K<Ae;K++){let Pe=It[S][K];for(C=x;C+=Pe,!(C&136);){if(!this._board[C])V(a,l,x,C,S);else{if(this._board[C].color===l)break;V(a,l,x,C,S,this._board[C].type,w.CAPTURE);break}if(S===He||S===P)break}}}}if((s===void 0||s===P)&&(!E||g===this._kings[l])){if(this._castling[l]&w.KSIDE_CASTLE){let x=this._kings[l],S=x+2;!this._board[x+1]&&!this._board[S]&&!this._attacked(f,this._kings[l])&&!this._attacked(f,x+1)&&!this._attacked(f,S)&&V(a,l,this._kings[l],S,P,void 0,w.KSIDE_CASTLE)}if(this._castling[l]&w.QSIDE_CASTLE){let x=this._kings[l],S=x-2;!this._board[x-1]&&!this._board[x-2]&&!this._board[x-3]&&!this._attacked(f,this._kings[l])&&!this._attacked(f,x-1)&&!this._attacked(f,S)&&V(a,l,this._kings[l],S,P,void 0,w.QSIDE_CASTLE)}}if(!e||this._kings[l]===-1)return a;let m=[];for(let x=0,S=a.length;x<S;x++)this._makeMove(a[x]),this._isKingAttacked(l)||m.push(a[x]),this._undoMove();return m}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Ue,t);else if(typeof e=="object"){let s=this._moves();for(let a=0,l=s.length;a<l;a++)if(e.from===$(s[a].from)&&e.to===$(s[a].to)&&(!("promotion"in s[a])||e.promotion===s[a].promotion)){n=s[a];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&w.NULL_MOVE)throw new Error("Null move not allowed when in check");let i=new J(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=se(t);if(this._push(e),e.flags&w.NULL_MOVE){t===I&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=L;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&w.EP_CAPTURE&&(this._turn===I?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===P){if(this._kings[t]=e.to,e.flags&w.KSIDE_CASTLE){let i=e.to-1,s=e.to+1;this._movePiece(s,i)}else if(e.flags&w.QSIDE_CASTLE){let i=e.to+1,s=e.to-2;this._movePiece(s,i)}this._castling[t]=0}if(this._castling[t]){for(let i=0,s=z[t].length;i<s;i++)if(e.from===z[t][i].square&&this._castling[t]&z[t][i].flag){this._castling[t]^=z[t][i].flag;break}}if(this._castling[n]){for(let i=0,s=z[n].length;i<s;i++)if(e.to===z[n][i].square&&this._castling[n]&z[n][i].flag){this._castling[n]^=z[n][i].flag;break}}if(this._hash^=this._castlingKey(),e.flags&w.BIG_PAWN){let i;t===I?i=e.to-16:i=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===A&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===A&&this._board[e.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=L}else this._epSquare=L;e.piece===A?this._halfMoves=0:e.flags&(w.CAPTURE|w.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===I&&this._moveNumber++,this._turn=n,this._hash^=Ie}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new J(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Ie;let n=this._turn,i=se(n);if(t.flags&w.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&w.EP_CAPTURE){let s;n===I?s=t.to-16:s=t.to+16,this._set(s,{type:A,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(w.KSIDE_CASTLE|w.QSIDE_CASTLE)){let s,a;t.flags&w.KSIDE_CASTLE?(s=t.to+1,a=t.to-1):(s=t.to-2,a=t.to+1),this._movePiece(a,s)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],i=!1;for(let m in this._header)this._header[m]&&n.push(`[${m} "${this._header[m]}"]`+e),i=!0;i&&this._history.length&&n.push(e);let s=m=>{let x=this._comments[this.fen()];if(typeof x<"u"){let S=m.length>0?" ":"";m=`${m}${S}{${x}}`}return m},a=[];for(;this._history.length>0;)a.push(this._undoMove());let l=[],f="";for(a.length===0&&l.push(s(""));a.length>0;){f=s(f);let m=a.pop();if(!m)break;if(!this._history.length&&m.color==="b"){let x=`${this._moveNumber}. ...`;f=f?`${f} ${x}`:x}else m.color==="w"&&(f.length&&l.push(f),f=this._moveNumber+".");f=f+" "+this._moveToSan(m,this._moves({legal:!0})),this._makeMove(m)}if(f.length&&l.push(s(f)),l.push(this._header.Result||"*"),t===0)return n.join("")+l.join(" ");let h=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},g=function(m,x){for(let S of x.split(" "))if(S){if(m+S.length>t){for(;h();)m--;n.push(e),m=0}n.push(S),m+=S.length,n.push(" "),m++}return h()&&m--,m},E=0;for(let m=0;m<l.length;m++){if(E+l[m].length>t&&l[m].includes("{")){E=g(E,l[m]);continue}E+l[m].length>t&&m!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),E=0):m!==0&&(n.push(" "),E++),n.push(l[m]),E+=l[m].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Ke[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Ke[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let i=hr(e);this.reset();let s=i.headers,a="";for(let h in s)h.toLowerCase()==="fen"&&(a=s[h]),this.header(h,s[h]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(s.SetUp==="1"){if(!("FEN"in s))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(s.FEN,{preserveHeaders:!0})}let l=i.root;for(;l;){if(l.move){let h=this._moveFromSan(l.move,t);if(h==null)throw new Error(`Invalid move in PGN: ${l.move}`);this._makeMove(h),this._incPositionCount()}l.comment!==void 0&&(this._comments[this.fen()]=l.comment),l=l.variations[0]}let f=i.result;f&&Object.keys(this._header).length&&this._header.Result!==f&&this.setHeader("Result",f)}_moveToSan(e,t){let n="";if(e.flags&w.KSIDE_CASTLE)n="O-O";else if(e.flags&w.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&w.NULL_MOVE)return Ue;if(e.piece!==A){let i=Tr(e,t);n+=e.piece.toUpperCase()+i}e.flags&(w.CAPTURE|w.EP_CAPTURE)&&(e.piece===A&&(n+=$(e.from)[0]),n+="x"),n+=$(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=De(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Ue)return{color:this._turn,from:0,to:0,piece:"k",flags:w.NULL_MOVE};let i=Rt(n),s=this._moves({legal:!0,piece:i});for(let m=0,x=s.length;m<x;m++)if(n===De(this._moveToSan(s[m],s)))return s[m];if(t)return null;let a,l,f,h,g,E=!1;if(l=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),l?(a=l[1],f=l[2],h=l[3],g=l[4],f.length==1&&(E=!0)):(l=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),l&&(a=l[1],f=l[2],h=l[3],g=l[4],f.length==1&&(E=!0))),i=Rt(n),s=this._moves({legal:!0,piece:a||i}),!h)return null;for(let m=0,x=s.length;m<x;m++)if(f){if((!a||a.toLowerCase()==s[m].piece)&&y[f]==s[m].from&&y[h]==s[m].to&&(!g||g.toLowerCase()==s[m].promotion))return s[m];if(E){let S=$(s[m].from);if((!a||a.toLowerCase()==s[m].piece)&&y[h]==s[m].to&&(f==S[0]||f==S[1])&&(!g||g.toLowerCase()==s[m].promotion))return s[m]}}else if(n===De(this._moveToSan(s[m],s)).replace("x",""))return s[m];return null}ascii(){let e=`   +------------------------+
`;for(let t=y.a8;t<=y.h1;t++){if(ae(t)===0&&(e+=" "+"87654321"[W(t)]+" |"),this._board[t]){let n=this._board[t].type,s=this._board[t].color===O?n.toUpperCase():n.toLowerCase();e+=" "+s+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,i=this._turn;for(let s=0,a=t.length;s<a;s++)this._makeMove(t[s]),this._isKingAttacked(i)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=y.a8;n<=y.h1;n++)this._board[n]==null?t.push(null):t.push({square:$(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in y){let t=y[e];return(W(t)+ae(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let i=t.pop();if(!i)break;e?n.push(new J(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let i=e.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let i of[P,Q])t[i]!==void 0&&(t[i]?this._castling[e]|=ge[i]:this._castling[e]&=~ge[i]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[P]===void 0||t[P]===n[P])&&(t[Q]===void 0||t[Q]===n[Q])}getCastlingRights(e){return{[P]:(this._castling[e]&ge[P])!==0,[Q]:(this._castling[e]&ge[Q])!==0}}moveNumber(){return this._moveNumber}};var ze=["a","b","c","d","e","f","g","h"],$r=["pawn","knight","bishop","rook","queen","king"];function Lr(r){if(!r)return!1;let e=r.getBoundingClientRect();return e.width>120&&e.height>120}function Dt(){let e=[...document.querySelectorAll(".round__app .cg-wrap, .analyse__board .cg-wrap, .cg-wrap")].find(Lr)??null;if(!e)return null;let t=e.querySelector("cg-board");if(!t)return null;let n=!Or(e,t),i=Nr(t,n);return i?{wrap:e,boardEl:t,whiteAtBottom:n,placement:Fr(i),squares:i,lastMove:Ir(t,n),checkSquare:Br(t,n),animating:!1}:{wrap:e,boardEl:t,whiteAtBottom:n,placement:"",squares:new Map,animating:!0}}function Or(r,e){let t=[r,e.parentElement,e];for(let i of t)if(i){if(i.classList.contains("orientation-black"))return!0;if(i.classList.contains("orientation-white"))return!1}return r.getAttribute("data-orientation")==="black"}function Nr(r,e){let t=r.getBoundingClientRect();if(!t.width)return null;let n=t.width/8,i=t.height/8,s=new Map,a=!1;for(let l of r.querySelectorAll("piece")){if(l.classList.contains("fading")||l.classList.contains("ghost"))continue;l.classList.contains("anim")&&(a=!0);let f=qr(l);if(!f)continue;let h=Ht(l,t);if(!h)continue;let g=_e(Math.round(h.x/n),0,7),E=_e(Math.round(h.y/i),0,7),m=Kt(g,E,e);s.has(m)||s.set(m,f)}return a?null:s}function _e(r,e,t){return Math.min(t,Math.max(e,r))}function qr(r){let e=null,t=null;for(let n of r.classList)n==="white"?e="w":n==="black"&&(e="b"),$r.includes(n)&&(t=n);return!e||!t?null:{color:e,role:t}}function Ht(r,e){let n=(r.style.transform||getComputedStyle(r).transform).match(/-?\d+(\.\d+)?/g);if(n&&n.length>=2){let s=Number(n[0]),a=Number(n[1]);if(Number.isFinite(s)&&Number.isFinite(a))return{x:s,y:a}}let i=r.getBoundingClientRect();return i.width?{x:i.left-e.left,y:i.top-e.top}:null}function Kt(r,e,t){let n=t?r:7-r,i=t?8-e:e+1;return ze[n]+i}function Ve(r,e){let t=ze.indexOf(r[0]),n=Number(r[1]);return e?{col:t,row:8-n}:{col:7-t,row:n-1}}function Fr(r){let e=[];for(let t=8;t>=1;t--){let n="",i=0;for(let s of ze){let a=r.get(s+t);if(!a){i++;continue}i&&(n+=i,i=0);let l=a.role==="knight"?"n":a.role[0];n+=a.color==="w"?l.toUpperCase():l}i&&(n+=i),e.push(n)}return e.join("/")}function Ir(r,e){let t=[...r.querySelectorAll("square.last-move")];if(t.length<2)return;let n=t.map(i=>zt(i,r,e)).filter(i=>!!i);if(!(n.length<2))return{from:n[0],to:n[1]}}function Br(r,e){let t=r.querySelector("square.check");if(t)return zt(t,r,e)??void 0}function zt(r,e,t){let n=e.getBoundingClientRect();if(!n.width)return null;let i=Ht(r,n);if(!i)return null;let s=_e(Math.round(i.x/(n.width/8)),0,7),a=_e(Math.round(i.y/(n.height/8)),0,7);return Kt(s,a,t)}var Rr=/^(?:[NBRQK][a-h]?[1-8]?x?[a-h][1-8](?:=[NBRQ])?|[a-h]x?[a-h]?[1-8](?:=[NBRQ])?|O-O(?:-O)?)[+#]?$/;function Qt(r){let e=r.trim().replace(/[!?]+$/g,"");return e=e.replace(/^0-0-0/,"O-O-O").replace(/^0-0/,"O-O"),e=e.replace(/^P(?=[a-h])/,""),Rr.test(e)?e:null}function Gt(){let r=Ur();if(r)return r;let e=Dr();return e||null}function Ur(){let r=document.querySelectorAll(".tview2");for(let e of r){let t=[...e.querySelectorAll("move")];if(!t.length)continue;let n=[],i;if(t.forEach((s,a)=>{let l=Qt(s.querySelector("san")?.textContent??s.textContent??"");l&&((s.classList.contains("active")||s.classList.contains("current"))&&(i=a),n.push(l))}),n.length)return{sans:n,activePly:i,source:"analysis"}}return null}function Dr(){let r=[...document.querySelectorAll("z7yx, Z7yx")].filter(n=>!n.closest(".tview"));if(!r.length)return null;let e=[],t;return r.forEach(n=>{let i=Qt(n.textContent??"");i&&((n.classList.contains("a1t")||n.classList.contains("active"))&&(t=e.length),e.push(i))}),e.length?{sans:e,activePly:t,source:"round"}:null}function jt(r,e){let t=e?new F(e):new F,n=[Vt(t)],i=[t.fen()],s=[];for(let a of r){let l;try{l=t.move(a,{strict:!1})}catch{return null}if(!l)return null;s.push(l.from+l.to+(l.promotion??"")),n.push(Vt(t)),i.push(t.fen())}return{placements:n,fens:i,ucis:s}}function Vt(r){let e=[];for(let t of r.board()){let n="",i=0;for(let s of t){if(!s){i++;continue}i&&(n+=i,i=0);let a=s.type==="n"?"n":s.type;n+=s.color==="w"?a.toUpperCase():a}i&&(n+=i),e.push(n)}return e.join("/")}var Hr=/^([rnbqkpRNBQKP1-8]+\/){7}[rnbqkpRNBQKP1-8]+ [wb] (-|[KQkq]{1,4}) (-|[a-h][36]) \d+ \d+$/;function Wt(){let r=Dt();if(!r)return{position:null,reason:"board"};if(r.animating||!r.placement)return{position:null,reason:"animating"};let e=Vr(),t=Gt();if(t){let i=jt(t.sans);if(i){let s=Kr(i.placements,r.placement,t.activePly);if(s>=0){let a=i.fens[s],l=new F(a),f=s>0?i.ucis[s-1]:void 0;return{position:{fen:a,turn:l.turn(),whiteAtBottom:r.whiteAtBottom,view:r,source:"moves",lastMove:f?{from:f.slice(0,2),to:f.slice(2,4)}:r.lastMove,variant:e,gameOver:Qe(l)}}}}}let n=zr(r.placement);if(n){let i=new F(n);return{position:{fen:n,turn:i.turn(),whiteAtBottom:r.whiteAtBottom,view:r,source:"fen-input",lastMove:r.lastMove,variant:e,gameOver:Qe(i)}}}return{position:Qr(r,e)}}function Kr(r,e,t){if(t!=null&&t+1<r.length&&r[t+1]===e)return t+1;for(let n=r.length-1;n>=0;n--)if(r[n]===e)return n;return-1}function zr(r){let e=[...document.querySelectorAll("input.copyable, input.fen, textarea.fen")];for(let t of e){let n=(t.value||"").trim();if(Hr.test(n)&&n.split(" ")[0]===r)return n}return null}function Vr(){let r=document.querySelector(".round__app")??document.querySelector(".analyse__app")??document.querySelector(".cc-app");if(!r)return"standard";for(let e of r.classList){let t=/^variant-(.+)$/.exec(e);if(t)return t[1]}return document.querySelector(".cg-wrap .pocket")?"crazyhouse":"standard"}function Qe(r){return r.isCheckmate()?"checkmate":r.isStalemate()?"stalemate":r.isDraw()?"draw":null}function Qr(r,e){let t=r.placement,n=Gr(t);if(n&&n.b&&n.w)return{position:null,reason:"board"};let i=null;n&&n.w!==n.b&&(i=n.w?"w":"b"),i||(i=jr());let s=i?void 0:"turn-guess";i=i??"w";let a=Wr(r.squares),l=Yr(r),f=`${t} ${i} ${a} ${l} 0 1`;try{let h=new F(f);return{position:{fen:f,turn:i,whiteAtBottom:r.whiteAtBottom,view:r,source:"heuristic",lastMove:r.lastMove,variant:e,gameOver:Qe(h),warning:e==="standard"?s:"variant"}}}catch{return{position:null,reason:"board"}}}function Gr(r){try{let e=new F(`${r} w - - 0 1`).isCheck(),t=new F(`${r} b - - 0 1`).isCheck();return{w:e,b:t}}catch{return null}}function jr(){for(let r of document.querySelectorAll(".rclock"))if(!(!r.classList.contains("running")&&!r.classList.contains("rclock-turn"))){if(r.classList.contains("rclock-white"))return"w";if(r.classList.contains("rclock-black"))return"b"}return null}function Wr(r){let e="",t=(i,s)=>{let a=r.get(i);return a?.color===s&&a.role==="king"},n=(i,s)=>{let a=r.get(i);return a?.color===s&&a.role==="rook"};return t("e1","w")&&(n("h1","w")&&(e+="K"),n("a1","w")&&(e+="Q")),t("e8","b")&&(n("h8","b")&&(e+="k"),n("a8","b")&&(e+="q")),e||"-"}function Yr(r){let e=r.lastMove;if(!e)return"-";let t=r.squares.get(e.to);if(!t||t.role!=="pawn")return"-";let n=Number(e.from[1]),i=Number(e.to[1]);if(Math.abs(n-i)!==2)return"-";let s=e.to[0]+(n+i)/2,a=e.to.charCodeAt(0),l=e.to[1],f=!1;for(let h of[-1,1]){let g=r.squares.get(String.fromCharCode(a+h)+l);if(g&&g.color!==t.color&&g.role==="pawn"){f=!0;break}}return f?s:"-"}function Yt(r,e){if(!e)return null;let t=ie(e);if(!t)return null;try{return new F(r).move({from:t.from,to:t.to,promotion:t.promotion})?.san??null}catch{return null}}function Xt(r,e,t=7){try{let n=new F(r),i=[];for(let s of e.slice(0,t)){let a=ie(s);if(!a)break;let l=n.move({from:a.from,to:a.to,promotion:a.promotion});if(!l)break;i.push(l.san)}return i}catch{return[]}}var xe="http://www.w3.org/2000/svg",Xr="rgba(196,44,28,0.72)",ye=class{svg=null;host=null;fromEl=null;toEl=null;key="";attach(e){let t=e.boardEl;if(this.host===t&&this.svg?.isConnected)return;this.destroy(),this.host=t;let n=document.createElementNS(xe,"svg");n.setAttribute("viewBox","0 0 8 8"),n.setAttribute("preserveAspectRatio","none"),n.setAttribute("aria-hidden","true"),n.setAttribute("data-pawnlens","overlay"),n.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:9;overflow:visible;display:none;";let i=document.createElementNS(xe,"g");n.appendChild(i);let s=f=>{let h=document.createElementNS(xe,"g"),g=document.createElementNS(xe,"rect");return g.setAttribute("x","0"),g.setAttribute("y","0"),g.setAttribute("width","1"),g.setAttribute("height","1"),g.setAttribute("fill",Xr),g.setAttribute("data-pl-"+f,"true"),h.appendChild(g),h},a=s("from"),l=s("to");i.appendChild(a),i.appendChild(l),this.fromEl=a,this.toEl=l,this.svg=n,getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(n)}setMove(e,t){if(!this.svg||!this.fromEl||!this.toEl)return;if(!e||!t.squares){this.hide();return}let n=`${e.from}${e.to}${t.whiteAtBottom?"w":"b"}`;if(n===this.key){this.svg.style.display="";return}this.key=n;let i=Ve(e.from,t.whiteAtBottom),s=Ve(e.to,t.whiteAtBottom);this.fromEl.setAttribute("transform",`translate(${i.col} ${i.row})`),this.toEl.setAttribute("transform",`translate(${s.col} ${s.row})`),this.fromEl.style.display="",this.toEl.style.display=e.from===e.to?"none":"",this.svg.style.display=""}clear(){this.hide()}destroy(){this.svg?.remove(),this.svg=null,this.fromEl=null,this.toEl=null,this.host=null,this.key=""}hide(){this.key="",this.svg&&(this.svg.style.display="none")}};var Zt=`/* PawnLens panel \u2014 dark glass, warm gold accent, quiet motion. */

:host {
  all: initial;
}

.pl-root {
  --pl-bg-1: rgba(22, 25, 34, 0.92);
  --pl-bg-2: rgba(9, 10, 14, 0.96);
  --pl-line: rgba(255, 255, 255, 0.085);
  --pl-line-soft: rgba(255, 255, 255, 0.045);
  --pl-text: #EDEFF5;
  --pl-text-dim: #B7BDCC;
  --pl-muted: #868DA1;
  --pl-gold: #E9C77F;
  --pl-gold-soft: rgba(233, 199, 127, 0.16);
  --pl-good: #63DCB4;
  --pl-bad: #F07C9F;
  --pl-even: #C8CEDA;
  --pl-radius: 20px;
  --pl-font: 'PawnLens Inter', -apple-system, 'Segoe UI Variable', 'Segoe UI', system-ui, sans-serif;
  --pl-mono: 'PawnLens Inter', ui-monospace, 'Cascadia Mono', 'Segoe UI Mono', monospace;

  position: fixed;
  z-index: 2147483000;
  width: 336px;
  font-family: var(--pl-font);
  color: var(--pl-text);
  font-size: 13px;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  contain: layout style;
}

.pl-root *,
.pl-root *::before,
.pl-root *::after {
  box-sizing: border-box;
}

.pl-card {
  position: relative;
  border-radius: var(--pl-radius);
  background: linear-gradient(158deg, var(--pl-bg-1) 0%, var(--pl-bg-2) 100%);
  border: 1px solid var(--pl-line);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.45),
    0 24px 60px -18px rgba(0, 0, 0, 0.85),
    0 8px 20px -10px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.055);
  backdrop-filter: blur(26px) saturate(150%);
  -webkit-backdrop-filter: blur(26px) saturate(150%);
  overflow: hidden;
  isolation: isolate;
  animation: pl-rise 220ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

/* warm sheen in the top-left corner */
.pl-card::before {
  content: '';
  position: absolute;
  inset: -40% -20% auto -20%;
  height: 160px;
  background: radial-gradient(120px 80px at 18% 30%, rgba(233, 199, 127, 0.16), transparent 70%),
    radial-gradient(160px 90px at 85% 0%, rgba(103, 148, 255, 0.1), transparent 72%);
  pointer-events: none;
  z-index: 0;
}

.pl-card > * {
  position: relative;
  z-index: 1;
}

@keyframes pl-rise {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.985);
  }
}

/* ---------- header ---------- */

.pl-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 12px 10px 14px;
  cursor: grab;
  user-select: none;
  touch-action: none;
}

.pl-root.is-dragging .pl-head {
  cursor: grabbing;
}

.pl-mark {
  width: 26px;
  height: 26px;
  flex: 0 0 auto;
  filter: drop-shadow(0 2px 6px rgba(233, 199, 127, 0.25));
}

.pl-brand {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  flex: 1 1 auto;
}

.pl-name {
  font-size: 12.5px;
  font-weight: 650;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  background: linear-gradient(100deg, #F7E3B4, #D9AE62 70%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.pl-sub {
  font-size: 9.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--pl-muted);
}

.pl-head-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}

.pl-btn {
  all: unset;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 9px;
  color: var(--pl-muted);
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, transform 140ms ease;
}

.pl-btn:hover {
  background: rgba(255, 255, 255, 0.07);
  color: var(--pl-text);
}

.pl-btn:active {
  transform: scale(0.94);
}

.pl-btn:focus-visible,
.pl-mini:focus-visible,
.pl-seg button:focus-visible {
  outline: 2px solid rgba(233, 199, 127, 0.7);
  outline-offset: 2px;
}

.pl-btn svg {
  width: 15px;
  height: 15px;
}

.pl-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--pl-muted);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.04);
  margin-right: 6px;
  transition: background 200ms ease, box-shadow 200ms ease;
}

.pl-dot[data-status='analyzing'] {
  background: var(--pl-gold);
  box-shadow: 0 0 0 3px var(--pl-gold-soft), 0 0 12px rgba(233, 199, 127, 0.55);
  animation: pl-pulse 1.4s ease-in-out infinite;
}

.pl-dot[data-status='done'] {
  background: var(--pl-good);
  box-shadow: 0 0 0 3px rgba(99, 220, 180, 0.14);
}

.pl-dot[data-status='error'] {
  background: var(--pl-bad);
  box-shadow: 0 0 0 3px rgba(240, 124, 159, 0.16);
}

@keyframes pl-pulse {
  50% {
    opacity: 0.45;
  }
}

/* ---------- best move ---------- */

.pl-best {
  padding: 4px 14px 14px;
  border-bottom: 1px solid var(--pl-line-soft);
}

.pl-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--pl-muted);
  margin-bottom: 7px;
}

.pl-label::after {
  content: '';
  flex: 1 1 auto;
  height: 1px;
  background: linear-gradient(90deg, var(--pl-line), transparent);
}

.pl-bestrow {
  display: flex;
  align-items: baseline;
  gap: 9px;
}

.pl-piece {
  font-size: 22px;
  line-height: 1;
  color: var(--pl-gold);
  filter: drop-shadow(0 2px 5px rgba(233, 199, 127, 0.3));
  transform: translateY(1px);
}

.pl-move {
  font-size: 27px;
  font-weight: 640;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #FFF6E3;
  min-width: 62px;
}

.pl-move.is-swap {
  animation: pl-swap 260ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes pl-swap {
  from {
    opacity: 0;
    transform: translateY(6px);
    filter: blur(3px);
  }
}

.pl-eval {
  margin-left: auto;
  font-size: 15px;
  font-weight: 620;
  font-variant-numeric: tabular-nums;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--pl-line);
  background: rgba(255, 255, 255, 0.035);
  color: var(--pl-even);
  transition: color 200ms ease, border-color 200ms ease, background 200ms ease;
  white-space: nowrap;
}

.pl-eval[data-tone='good'] {
  color: var(--pl-good);
  border-color: rgba(99, 220, 180, 0.28);
  background: rgba(99, 220, 180, 0.09);
}

.pl-eval[data-tone='bad'] {
  color: var(--pl-bad);
  border-color: rgba(240, 124, 159, 0.26);
  background: rgba(240, 124, 159, 0.08);
}

.pl-bar {
  position: relative;
  height: 5px;
  margin: 11px 0 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
}

.pl-bar-fill {
  position: absolute;
  inset: 0 auto 0 0;
  width: 50%;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(247, 227, 180, 0.95), rgba(217, 174, 98, 0.9));
  box-shadow: 0 0 12px rgba(233, 199, 127, 0.35);
  transition: width 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.pl-bar-mid {
  position: absolute;
  left: 50%;
  top: -2px;
  bottom: -2px;
  width: 1px;
  background: rgba(255, 255, 255, 0.28);
}

.pl-pv {
  font-family: var(--pl-mono);
  font-size: 11px;
  letter-spacing: 0.01em;
  color: var(--pl-text-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-height: 15px;
}

/* ---------- metrics ---------- */

.pl-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--pl-line-soft);
  border-bottom: 1px solid var(--pl-line-soft);
}

.pl-metric {
  background: rgba(255, 255, 255, 0.012);
  padding: 9px 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.pl-metric-label {
  font-size: 9px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--pl-muted);
}

.pl-metric-value {
  font-size: 12.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--pl-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pl-metric-value.is-muted {
  color: var(--pl-muted);
}

.pl-depth {
  display: flex;
  align-items: baseline;
  gap: 3px;
}

.pl-depth b {
  font-size: 14px;
  font-weight: 680;
  color: var(--pl-gold);
}

.pl-progress {
  position: relative;
  height: 2px;
  margin-top: 4px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
}

.pl-progress-fill {
  height: 100%;
  width: 0%;
  border-radius: 2px;
  background: linear-gradient(90deg, rgba(233, 199, 127, 0.4), var(--pl-gold));
  transition: width 220ms ease;
}

.pl-progress.is-live .pl-progress-fill::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent);
  animation: pl-shimmer 1.2s linear infinite;
}

@keyframes pl-shimmer {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(100%);
  }
}

/* ---------- footer ---------- */

.pl-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 12px;
}

.pl-mini {
  all: unset;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 9px;
  border-radius: 8px;
  border: 1px solid var(--pl-line);
  background: rgba(255, 255, 255, 0.03);
  color: var(--pl-text-dim);
  font-family: var(--pl-font);
  font-size: 11px;
  font-weight: 520;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;
  white-space: nowrap;
}

.pl-mini:hover {
  background: rgba(255, 255, 255, 0.07);
  color: var(--pl-text);
}

.pl-mini[aria-pressed='true'] {
  color: var(--pl-gold);
  border-color: rgba(233, 199, 127, 0.32);
  background: var(--pl-gold-soft);
}

.pl-turn {
  margin-left: auto;
  font-size: 10.5px;
  color: var(--pl-muted);
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.pl-turn b {
  color: var(--pl-text-dim);
  font-weight: 600;
}

/* ---------- settings drawer ---------- */

.pl-drawer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 260ms cubic-bezier(0.22, 1, 0.36, 1);
  border-top: 1px solid transparent;
}

.pl-drawer.is-open {
  grid-template-rows: 1fr;
  border-top-color: var(--pl-line-soft);
}

.pl-drawer-inner {
  overflow: hidden;
}

.pl-drawer-body {
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.pl-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.pl-row-label {
  font-size: 11.5px;
  color: var(--pl-text-dim);
}

.pl-row-hint {
  font-size: 10px;
  color: var(--pl-muted);
  margin-top: 1px;
}

.pl-seg {
  display: inline-flex;
  padding: 2px;
  gap: 2px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--pl-line-soft);
}

.pl-seg button {
  all: unset;
  padding: 3px 8px;
  border-radius: 7px;
  font-family: var(--pl-font);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--pl-muted);
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.pl-seg button[aria-pressed='true'] {
  background: rgba(233, 199, 127, 0.16);
  color: var(--pl-gold);
  box-shadow: inset 0 0 0 1px rgba(233, 199, 127, 0.25);
}

.pl-switch {
  all: unset;
  position: relative;
  width: 34px;
  height: 19px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: background 180ms ease;
  flex: 0 0 auto;
}

.pl-switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #E7EAF1;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.pl-switch[aria-checked='true'] {
  background: linear-gradient(100deg, #D9AE62, #E9C77F);
}

.pl-switch[aria-checked='true']::after {
  transform: translateX(15px);
  background: #14161C;
}

.pl-notice {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(233, 199, 127, 0.08);
  border: 1px solid rgba(233, 199, 127, 0.18);
  color: #E9D9B6;
  font-size: 10.5px;
  line-height: 1.4;
}

.pl-notice[data-kind='error'] {
  background: rgba(240, 124, 159, 0.08);
  border-color: rgba(240, 124, 159, 0.22);
  color: #F4C4D3;
}

.pl-notice[hidden] {
  display: none;
}

/* ---------- analysing skeleton ---------- */

.pl-skeleton {
  position: relative;
  overflow: hidden;
  color: transparent;
  background: rgba(255, 255, 255, 0.07);
  border-radius: 6px;
}

.pl-skeleton::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.09), transparent);
  animation: pl-shimmer 1.1s linear infinite;
}

/* ---------- collapsed pill ---------- */

.pl-root[data-collapsed='true'] {
  width: auto;
}

.pl-pill {
  display: none;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 13px 0 10px;
  border-radius: 999px;
  background: linear-gradient(158deg, var(--pl-bg-1), var(--pl-bg-2));
  border: 1px solid var(--pl-line);
  box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  cursor: pointer;
  transition: transform 160ms cubic-bezier(0.16, 1, 0.3, 1), border-color 160ms ease;
}

.pl-pill:hover {
  transform: translateY(-1px);
  border-color: rgba(233, 199, 127, 0.3);
}

.pl-root[data-collapsed='true'] .pl-pill {
  display: inline-flex;
}

.pl-root[data-collapsed='true'] .pl-card {
  display: none;
}

.pl-pill .pl-mark {
  width: 20px;
  height: 20px;
}

.pl-pill-move {
  font-size: 13px;
  font-weight: 650;
  color: #FFF4DF;
  font-variant-numeric: tabular-nums;
}

.pl-pill-eval {
  font-size: 11.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--pl-muted);
}

.pl-pill-eval[data-tone='good'] {
  color: var(--pl-good);
}

.pl-pill-eval[data-tone='bad'] {
  color: var(--pl-bad);
}

/* ---------- reduced motion ---------- */

@media (prefers-reduced-motion: reduce) {
  .pl-card,
  .pl-move.is-swap,
  .pl-dot,
  .pl-progress.is-live .pl-progress-fill::after,
  .pl-skeleton::after {
    animation: none !important;
  }

  .pl-bar-fill,
  .pl-switch,
  .pl-switch::after,
  .pl-drawer {
    transition: none !important;
  }
}
`;var Jt=r=>`<svg class="pl-mark" viewBox="0 0 32 32" aria-hidden="true">
  <defs>
    <linearGradient id="${r}" x1="6" y1="4" x2="26" y2="29" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F9E7BD"/><stop offset="0.55" stop-color="#E1BC77"/><stop offset="1" stop-color="#BF9247"/>
    </linearGradient>
  </defs>
  <circle cx="16" cy="16" r="14.4" fill="url(#${r})" opacity="0.09"/>
  <circle cx="16" cy="16" r="14.4" stroke="url(#${r})" stroke-width="1.2" opacity="0.55"/>
  <circle cx="16" cy="11.4" r="3.1" fill="url(#${r})"/>
  <path d="M12.7 21.6c0-3.6 1.3-5.6 3.3-5.6s3.3 2 3.3 5.6z" fill="url(#${r})"/>
  <rect x="10.7" y="22.2" width="10.6" height="2.5" rx="1.25" fill="url(#${r})"/>
</svg>`,Ge={gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.64 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.64h.09a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.36 9v.09a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/></svg>',collapse:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'},we=class{host;root;settings;opts;collapsed=!1;x=0;y=0;view={status:"idle",san:"\u2014",evalText:"\u2014",tone:"even",bar:.5,pv:"",depth:0,targetDepth:15,nodes:"\u2014",speed:"\u2014",turnLabel:"",notice:null};lastSan="";constructor(e){this.opts=e,this.settings=e.settings,this.host=document.createElement("div"),this.host.setAttribute("data-pawnlens","panel"),this.build()}mount(){this.host.isConnected||document.documentElement.appendChild(this.host)}setPosition(e,t){this.x=e,this.y=t,this.applyPosition()}setCollapsed(e){this.collapsed=e,this.root.dataset.collapsed=String(e)}setSettings(e){this.settings=e,this.syncSettings()}getPosition(){return{x:this.x,y:this.y,collapsed:this.collapsed}}setNotice(e,t="info"){this.update({notice:e?{text:e,kind:t}:null})}update(e){Object.assign(this.view,e),this.render()}destroy(){this.host.remove()}build(){let e=this.host.attachShadow({mode:"open"}),t=chrome.runtime.getURL("fonts/"),n=document.createElement("style");n.textContent=`
      @font-face {
        font-family: 'PawnLens Inter';
        font-style: normal;
        font-weight: 100 900;
        font-display: swap;
        src: url('${t}inter-latin.woff2') format('woff2');
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }
      @font-face {
        font-family: 'PawnLens Inter';
        font-style: normal;
        font-weight: 100 900;
        font-display: swap;
        src: url('${t}inter-cyrillic.woff2') format('woff2');
        unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;
      }
      ${Zt}
    `,e.appendChild(n);let i=document.createElement("div");i.className="pl-root",i.dataset.collapsed="false",i.innerHTML=this.template(),e.appendChild(i),this.root=i,this.applyPosition(),this.bind(),this.syncSettings(),this.render()}template(){return`
      <div class="pl-pill" data-act="expand" role="button" tabindex="0" aria-label="\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C PawnLens">
        ${Jt("plg-pill")}
        <span class="pl-pill-move" data-f="pillMove">\u2014</span>
        <span class="pl-pill-eval" data-f="pillEval">\u2014</span>
      </div>
      <div class="pl-card" role="region" aria-label="PawnLens \u2014 \u0430\u043D\u0430\u043B\u0438\u0437 Stockfish">
        <header class="pl-head" data-drag>
          ${Jt("plg-head")}
          <div class="pl-brand">
            <span class="pl-name">PawnLens</span>
            <span class="pl-sub">Stockfish 10 \xB7 WASM</span>
          </div>
          <span class="pl-dot" data-f="dot" data-status="idle" aria-hidden="true"></span>
          <div class="pl-head-actions">
            <button class="pl-btn" data-act="settings" title="\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438" aria-label="\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438">${Ge.gear}</button>
            <button class="pl-btn" data-act="collapse" title="\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C" aria-label="\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C">${Ge.collapse}</button>
            <button class="pl-btn" data-act="close" title="\u0421\u043A\u0440\u044B\u0442\u044C" aria-label="\u0421\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C">${Ge.close}</button>
          </div>
        </header>

        <section class="pl-best">
          <div class="pl-label">\u041B\u0443\u0447\u0448\u0438\u0439 \u0445\u043E\u0434</div>
          <div class="pl-bestrow">
            <span class="pl-piece" data-f="glyph">\u265F</span>
            <span class="pl-move" data-f="move">\u2014</span>
            <span class="pl-eval" data-f="eval" data-tone="even">\u2014</span>
          </div>
          <div class="pl-bar" role="img" aria-label="\u041E\u0446\u0435\u043D\u043A\u0430 \u043F\u043E\u0437\u0438\u0446\u0438\u0438">
            <div class="pl-bar-fill" data-f="bar"></div>
            <div class="pl-bar-mid"></div>
          </div>
          <div class="pl-pv" data-f="pv"></div>
          <div class="pl-notice" data-f="notice" hidden></div>
        </section>

        <section class="pl-metrics">
          <div class="pl-metric">
            <span class="pl-metric-label">\u0413\u043B\u0443\u0431\u0438\u043D\u0430</span>
            <span class="pl-metric-value pl-depth"><b data-f="depth">0</b><span data-f="depthTarget">/15</span></span>
            <div class="pl-progress" data-f="progress"><div class="pl-progress-fill" data-f="progressFill"></div></div>
          </div>
          <div class="pl-metric">
            <span class="pl-metric-label">\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C</span>
            <span class="pl-metric-value" data-f="speed">\u2014</span>
          </div>
          <div class="pl-metric">
            <span class="pl-metric-label">\u0423\u0437\u043B\u044B</span>
            <span class="pl-metric-value" data-f="nodes">\u2014</span>
          </div>
        </section>

        <footer class="pl-foot">
          <button class="pl-mini" data-act="auto" aria-pressed="true">\u0410\u0432\u0442\u043E</button>
          <button class="pl-mini" data-act="settings" data-f="depthBtn">\u0413\u043B\u0443\u0431\u0438\u043D\u0430 15</button>
          <span class="pl-turn" data-f="turn"></span>
        </footer>

        <div class="pl-drawer" data-f="drawer">
          <div class="pl-drawer-inner">
            <div class="pl-drawer-body">
              <div class="pl-row">
                <div>
                  <div class="pl-row-label">\u0410\u0432\u0442\u043E\u0430\u043D\u0430\u043B\u0438\u0437</div>
                  <div class="pl-row-hint">\u0421\u0447\u0438\u0442\u0430\u0442\u044C \u043A\u0430\u0436\u0434\u0443\u044E \u043D\u043E\u0432\u0443\u044E \u043F\u043E\u0437\u0438\u0446\u0438\u044E</div>
                </div>
                <button class="pl-switch" role="switch" data-set="autoAnalyze" aria-checked="true" aria-label="\u0410\u0432\u0442\u043E\u0430\u043D\u0430\u043B\u0438\u0437"></button>
              </div>
              <div class="pl-row">
                <div>
                  <div class="pl-row-label">\u0413\u043B\u0443\u0431\u0438\u043D\u0430</div>
                  <div class="pl-row-hint">\u0422\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u0442\u0438\u0432 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438</div>
                </div>
                <div class="pl-seg" data-seg="depth">
                  ${[12,15,18,20].map(e=>`<button data-depth="${e}">${e}</button>`).join("")}
                </div>
              </div>
              <div class="pl-row">
                <div class="pl-row-label">\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u0445\u043E\u0434\u0430</div>
                <button class="pl-switch" role="switch" data-set="showSquareHints" aria-checked="true" aria-label="\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u0445\u043E\u0434\u0430"></button>
              </div>
              <div class="pl-row">
                <div class="pl-row-label">\u041E\u0446\u0435\u043D\u043A\u0430</div>
                <div class="pl-seg" data-seg="score">
                  <button data-score="side">\u041E\u0442 \u0445\u043E\u0434\u0430</button>
                  <button data-score="white">\u041E\u0442 \u0431\u0435\u043B\u044B\u0445</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}el(e){return this.root.querySelector(`[data-f="${e}"]`)}applyPosition(){let e=this.collapsed?150:336,t=window.innerWidth-e-10,n=window.innerHeight-120,i=Math.max(10,Math.min(this.x,Math.max(10,t))),s=Math.max(10,Math.min(this.y,Math.max(10,n)));this.root.style.left=`${i}px`,this.root.style.top=`${s}px`}bind(){this.host.shadowRoot.addEventListener("click",n=>{let i=n.target.closest("[data-act], [data-depth], [data-score], [data-set]");if(i){if(i.dataset.set){let s=i.dataset.set;this.opts.onSettings({[s]:!this.settings[s]});return}if(i.dataset.depth){this.opts.onSettings({depth:Number(i.dataset.depth)});return}if(i.dataset.score){this.opts.onSettings({scoreFormat:i.dataset.score});return}switch(i.dataset.act){case"close":this.opts.onClose();break;case"collapse":this.setCollapsed(!0),this.opts.onLayout(this.x,this.y,!0);break;case"expand":this.setCollapsed(!1),this.opts.onLayout(this.x,this.y,!1),this.applyPosition();break;case"settings":{this.el("drawer").classList.toggle("is-open");break}case"auto":this.opts.onSettings({autoAnalyze:!this.settings.autoAnalyze});break}}});let t=this.root.querySelector("[data-drag]");t.addEventListener("pointerdown",n=>{if(n.target.closest("button"))return;let i=n.clientX,s=n.clientY,a=this.root.getBoundingClientRect().left,l=this.root.getBoundingClientRect().top;t.setPointerCapture(n.pointerId),this.root.classList.add("is-dragging");let f=g=>{this.x=a+(g.clientX-i),this.y=l+(g.clientY-s),this.applyPosition()},h=()=>{t.removeEventListener("pointermove",f),t.removeEventListener("pointerup",h),this.root.classList.remove("is-dragging"),this.opts.onLayout(this.x,this.y,this.collapsed)};t.addEventListener("pointermove",f),t.addEventListener("pointerup",h)})}syncSettings(){for(let n of this.root.querySelectorAll("[data-set]")){let i=n.dataset.set;n.setAttribute("aria-checked",String(!!this.settings[i]))}for(let n of this.root.querySelectorAll("[data-depth]"))n.setAttribute("aria-pressed",String(Number(n.dataset.depth)===this.settings.depth));for(let n of this.root.querySelectorAll("[data-score]"))n.setAttribute("aria-pressed",String(n.dataset.score===this.settings.scoreFormat));this.root.querySelector('[data-act="auto"]')?.setAttribute("aria-pressed",String(this.settings.autoAnalyze));let t=this.el("depthBtn");t&&(t.textContent=`\u0413\u043B\u0443\u0431\u0438\u043D\u0430 ${this.settings.depth}`),this.el("depthTarget").textContent=`/${this.view.targetDepth||this.settings.depth}`}render(){let e=this.view;this.el("dot").dataset.status=e.status,this.el("eval").dataset.tone=e.tone,this.el("eval").textContent=e.evalText,this.el("bar").style.width=`${Math.round(Math.max(.02,Math.min(.98,e.bar))*100)}%`,this.el("pv").textContent=e.pv,this.el("depth").textContent=String(e.depth||0),this.el("depthTarget").textContent=`/${e.targetDepth||this.settings.depth}`,this.el("speed").textContent=e.speed,this.el("nodes").textContent=e.nodes,this.el("turn").innerHTML=e.turnLabel?`\u0425\u043E\u0434: <b>${e.turnLabel}</b>`:"",this.el("progress").classList.toggle("is-live",e.status==="analyzing"||e.status==="loading");let n=e.targetDepth?Math.min(1,e.depth/e.targetDepth):0;this.el("progressFill").style.width=`${Math.round(n*100)}%`;let i=this.el("move");i.textContent!==e.san&&(i.textContent=e.san,i.classList.remove("is-swap"),i.offsetWidth,i.classList.add("is-swap")),this.el("glyph").textContent=e.san&&e.san!=="\u2014"?ei(e.san):"\u265F";let s=this.el("pillMove"),a=this.el("pillEval");s.textContent=e.san,a.textContent=e.evalText,a.dataset.tone=e.tone;let l=this.el("notice");e.notice?(l.hidden=!1,l.textContent=e.notice.text,l.dataset.kind=e.notice.kind):l.hidden=!0;let f=e.status==="analyzing"||e.status==="loading";this.el("pv").style.opacity=f&&!e.pv?"0.5":"1"}},Jr={p:"\u265F",n:"\u265E",b:"\u265D",r:"\u265C",q:"\u265B",k:"\u265A"};function ei(r){return r?r.startsWith("O-O")?"\u265C":Jr[r[0].toLowerCase()]??"\u265F":"\u265F"}var ti=900,ni=130,je="cg-board, piece, cg-wrap, square, z7yx, rclock, tview2, move, rmoves",M,te={...he},q=null,Y=new ye,ke=null,Ye="",R=null,en=0,le=null,D=null,ri=8,Se="loading",Je=!1,Ce=!1,We=null,Xe={status:"idle",san:"\u2014",evalText:"\u2014",tone:"even",bar:.5,pv:"",depth:0,targetDepth:15,nodes:"\u2014",speed:"\u2014",turnLabel:"",notice:null};function ii(r,e,t){let n=M?.depth??15;if(!e)return{...Xe,targetDepth:n,status:Se==="error"?"error":"idle"};let i=e.turn,s=i==="w"?"\u0431\u0435\u043B\u044B\u0445":"\u0447\u0451\u0440\u043D\u044B\u0445",a=null;if(e.warning==="turn-guess"?a={text:"\u0427\u0435\u0439 \u0445\u043E\u0434 \u043D\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0451\u043D \u2014 \u043E\u0446\u0435\u043D\u043A\u0430 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043D\u0435\u0442\u043E\u0447\u043D\u043E\u0439.",kind:"info"}:e.warning==="variant"&&(a={text:`\u0412\u0430\u0440\u0438\u0430\u043D\u0442 \xAB${e.variant}\xBB \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u2014 \u043E\u0446\u0435\u043D\u043A\u0430 \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u043E\u0447\u043D\u0430\u044F.`,kind:"info"}),!r)return{...Xe,targetDepth:n,turnLabel:s,notice:a,status:Se==="loading"?"loading":Se==="error"?"error":"analyzing"};let l=Yt(r.fen,t?.uci??r.bestMove)??r.bestMove??"\u2014",f=t&&r.pv.length?[t.uci,...r.pv.slice(1)]:r.pv,h=Xt(r.fen,f,7),g=e.gameOver==="checkmate"?"\u041C\u0430\u0442":e.gameOver==="stalemate"?"\u041F\u0430\u0442":e.gameOver==="draw"?"\u041D\u0438\u0447\u044C\u044F":null;return{status:r.done?"done":"analyzing",san:g&&!r.bestMove?"\u041C\u0430\u0442":l,evalText:Tt(r.score,i,M.scoreFormat),tone:$t(r.score,i,M.scoreFormat),bar:Lt(r.score,i),pv:h.length?h.join(" "):"",depth:r.depth,targetDepth:r.targetDepth||n,nodes:Ot(r.nodes),speed:Nt(r.nps),turnLabel:g??s,notice:a}}function si(){let r=le,e=R;if(!r?.bestMove||!e||r.fen!==e.fen)return null;let t=ie(r.bestMove);return t?D&&D.fen===e.fen?D:(D=null,!r.done&&r.depth<ri?{uci:r.bestMove,...t}:(D={fen:e.fen,uci:r.bestMove,...t},D)):null}function X(){let r=si(),e=ii(le,R,r);q?.update(e),r&&R?Y.setMove({from:r.from,to:r.to},{squares:M?.showSquareHints??!0,whiteAtBottom:R.whiteAtBottom}):Y.clear()}function tn(r=!1){if(!R||!ke)return;let e=R.fen,t=M.depth;!r&&!M.autoAnalyze||((!D||D.fen!==e||r)&&(D=null),le=null,X(),en=ke.analyze(e,t,M.timeCapMs||void 0))}function oi(r,e){r===en&&(le=e,e.done&&e.stoppedEarly&&q?.setNotice(`\u041F\u043E\u0438\u0441\u043A \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u043D\u0430 \u0433\u043B\u0443\u0431\u0438\u043D\u0435 ${e.depth} \u0438\u0437 ${e.targetDepth}.`,"info"),X())}function ai(r,e){Se=r,r==="error"&&q&&q.setNotice(e?`\u0414\u0432\u0438\u0436\u043E\u043A \u043D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u0441\u044F: ${e}`:"\u0414\u0432\u0438\u0436\u043E\u043A \u043D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u0441\u044F.","error"),X()}function nn(){if(!M?.enabled)return;let r=Wt();if(!r.position){if(r.reason==="animating")return;Je&&(R=null,q?.update({...Xe,targetDepth:M.depth,status:"idle"})),D=null,Y.clear();return}let e=r.position;if(R=e,Y.attach(e.view),rn(e),e.fen===Ye){X();return}if(Ye=e.fen,e.gameOver){le=null,D=null,Y.clear(),X();return}tn()}function rn(r){if(!M.showPanel){Ze();return}q||(q=new we({settings:M,onSettings:e=>void Ne(e),onClose:()=>void Ne({showPanel:!1}),onLayout:(e,t,n)=>void Pt({x:e,y:t,collapsed:n})}),q.mount(),q.setCollapsed(te.collapsed),(te.x||te.y)&&(q.setPosition(te.x,te.y),Ce=!0),Je=!0),Ce||sn(r),X()}function sn(r){let e=r.view.wrap.getBoundingClientRect(),t=336,n=e.right+24;n+t>window.innerWidth-12&&(n=e.left-t-24);let i=e.top;n<12&&(n=Math.max(12,window.innerWidth-t-16)),i<12&&(i=12),i+380>window.innerHeight&&(i=Math.max(12,window.innerHeight-400)),q?.setPosition(n,i),Ce=!0}function Ze(){q?.destroy(),q=null,Je=!1}function Ee(){We||(We=setTimeout(()=>{We=null;try{nn()}catch(r){console.debug("[PawnLens] scan failed",r)}},ni))}function li(){new MutationObserver(e=>{for(let t of e){let n=t.target;if(n&&typeof n.closest=="function"&&n.closest(je)){Ee();return}if(t.type==="childList"){for(let i of t.addedNodes)if(i instanceof Element&&(i.matches(je)||i.querySelector(je))){Ee();return}}}}).observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["class","style"]}),setInterval(Ee,ti),window.addEventListener("resize",()=>{Ce&&R&&sn(R)}),window.addEventListener("popstate",Ee)}function ci(){if(!M.enabled){Ze(),Y.clear(),Y.destroy();return}M.showPanel||Ze(),M.showPanel&&R&&rn(R),q&&(q.setSettings(M),X())}async function ui(){M=await Oe(),te=await At(),ke=new de({onSnapshot:oi,onEngineState:ai}),ke.connect(),Ct(async r=>{let e=M;M=r,r.depth!==e.depth&&Ye&&M.autoAnalyze&&tn(!0),ci()}),li(),nn()}ui();})();
