import{connect as de}from"cloudflare:sockets";let v="86c50e3a-5b87-49dd-bd20-03c7f2735e40";const ne=["pyip.ygkkk.dpdns.org"],te=[""];let N="www.visa.com.sg",T="www.visa.com",S="cis.visa.com",P="africa.visa.com",H="www.visa.com.sg",R="www.visaeurope.at",z="www.visa.com.mt",U="qa.visamiddleeast.com",i="usa.visa.com",c="myanmar.visa.com",l="www.visa.com.tw",p="www.visaeurope.ch",$="www.visa.com.br",_="www.visasoutheasteurope.com",E="80",L="8080",W="8880",j="2052",O="2082",G="2086",M="2095",y="443",h="8443",f="2053",b="2083",w="2087",g="2096",F=ne[Math.floor(Math.random()*ne.length)],X=F.match(/:(\d+)$/)?F.match(/:(\d+)$/)[1]:"443";const ie="https://cloudflare-dns.com/dns-query";if(!oe(v))throw new Error("uuid is not valid");var Te={async fetch(t,e,C){try{const u=(t.method||"GET").toUpperCase(),V=(t.headers&&t.headers.get("Upgrade")||"").toLowerCase(),d=decodeURIComponent(new URL(t.url).pathname),r=!!(typeof v<"u"&&v&&d.indexOf(v)>=0)||!!(e.uuid&&d.indexOf(e.uuid)>=0);if((u==="GET"||u==="HEAD")&&V!=="websocket"&&!r&&e.ASSETS){const s=await e.ASSETS.fetch(t);if(s&&s.status!==404&&s.status!==410)return s}}catch{}try{const{proxyip:u}=e;if(v=e.uuid||v,u)if(u.includes("]:")){let r=u.lastIndexOf(":");X=u.slice(r+1),F=u.slice(0,r)}else!u.includes("]:")&&!u.includes("]")?[F,X="443"]=u.split(":"):(X="443",F=u);else if(F.includes("]:")){let r=F.lastIndexOf(":");X=F.slice(r+1),F=F.slice(0,r)}else{const r=F.match(/^(.*?)(?::(\d+))?$/);F=r[1];let s=r[2]||"443";console.log("IP:",F,"Port:",s)}console.log("ProxyIP:",F),console.log("ProxyPort:",X),N=e.cdnip||N,T=e.ip1||T,S=e.ip2||S,P=e.ip3||P,H=e.ip4||H,R=e.ip5||R,z=e.ip6||z,U=e.ip7||U,i=e.ip8||i,c=e.ip9||c,l=e.ip10||l,p=e.ip11||p,$=e.ip12||$,_=e.ip13||_,E=e.pt1||E,L=e.pt2||L,W=e.pt3||W,j=e.pt4||j,O=e.pt5||O,G=e.pt6||G,M=e.pt7||M,y=e.pt8||y,h=e.pt9||h,f=e.pt10||f,b=e.pt11||b,w=e.pt12||w,g=e.pt13||g;const V=t.headers.get("Upgrade"),d=new URL(t.url);if(!V||V!=="websocket"){const r=new URL(t.url),s=e.AUTH_KEY||e.authkey||"";if(s&&(r.searchParams.get("key")||"")!==s)return new Response("Forbidden: invalid key",{status:403,headers:{"Content-Type":"text/plain;charset=utf-8"}});switch(r.pathname){case`/${v}`:{const m=Fe(v,t.headers.get("Host"));return new Response(`${m}`,{status:200,headers:{"Content-Type":"text/html;charset=utf-8"}})}case`/${v}/ty`:{const m=Ce(v,t.headers.get("Host"));return new Response(`${m}`,{status:200,headers:{"Content-Type":"text/plain;charset=utf-8"}})}case`/${v}/cl`:{const m=Ve(v,t.headers.get("Host"));return new Response(`${m}`,{status:200,headers:{"Content-Type":"text/plain;charset=utf-8"}})}case`/${v}/sb`:{const m=me(v,t.headers.get("Host"));return new Response(`${m}`,{status:200,headers:{"Content-Type":"application/json;charset=utf-8"}})}case`/${v}/pty`:{const m=ke(v,t.headers.get("Host"));return new Response(`${m}`,{status:200,headers:{"Content-Type":"text/plain;charset=utf-8"}})}case`/${v}/pcl`:{const m=ve(v,t.headers.get("Host"));return new Response(`${m}`,{status:200,headers:{"Content-Type":"text/plain;charset=utf-8"}})}case`/${v}/psb`:{const m=xe(v,t.headers.get("Host"));return new Response(`${m}`,{status:200,headers:{"Content-Type":"application/json;charset=utf-8"}})}default:if(te.includes(""))return new Response(JSON.stringify(t.cf,null,4),{status:200,headers:{"Content-Type":"application/json;charset=utf-8"}});const a=te[Math.floor(Math.random()*te.length)],n=new Headers(t.headers);n.set("cf-connecting-ip","1.2.3.4"),n.set("x-forwarded-for","1.2.3.4"),n.set("x-real-ip","1.2.3.4"),n.set("referer","https://www.google.com/search?q=edtunnel");const o="https://"+a+r.pathname+r.search;let x=new Request(o,{method:t.method,headers:n,body:t.body,redirect:"manual"});const k=await fetch(x,{redirect:"manual"});return[301,302].includes(k.status)?new Response(`Redirects to ${a} are not allowed.`,{status:403,statusText:"Forbidden"}):k}}else{if(d.pathname.includes("/pyip=")){const r=d.pathname.split("=")[1];if(ce(r))if(F=r,F.includes("]:")){let s=F.lastIndexOf(":");X=F.slice(s+1),F=F.slice(0,s)}else!F.includes("]:")&&!F.includes("]")?[F,X="443"]=F.split(":"):X="443"}return await le(t)}}catch(u){let V=u;return new Response(V.toString())}}};function ce(t){var e=/^[\s\S]*$/;return e.test(t)}async function le(t){const e=new WebSocketPair,[C,u]=Object.values(e);u.accept();let V="",d="";const r=(k,m)=>{console.log(`[${V}:${d}] ${k}`,m||"")},s=t.headers.get("sec-websocket-protocol")||"",a=_e(u,s,r);let n={value:null},o=null,x=!1;return a.pipeTo(new WritableStream({async write(k,m){if(x&&o)return o(k);if(n.value){const I=n.value.writable.getWriter();await I.write(k),I.releaseLock();return}const{hasError:K,message:ue,portRemote:J=443,addressRemote:Y="",rawDataIndex:B,cloudflareVersion:Q=new Uint8Array([0,0]),isUDP:Z}=await ye(k,v);if(V=Y,d=`${J}--${Math.random()} ${Z?"udp ":"tcp "} `,K)throw new Error(ue);if(Z)if(J===53)x=!0;else throw new Error("UDP proxy only enable for DNS which is port 53");const q=new Uint8Array([Q[0],0]),D=k.slice(B);if(x){const{write:I}=await ge(u,q,r);o=I,o(D);return}$e(n,Y,J,D,u,q,r)},close(){r("readableWebSocketStream is close")},abort(k){r("readableWebSocketStream is abort",JSON.stringify(k))}})).catch(k=>{r("readableWebSocketStream pipeTo error",k)}),new Response(null,{status:101,webSocket:C})}async function se(t){try{const e=await pe();return e?e.users.some(u=>u.uuid===t):!1}catch(e){return console.error("Error:",e),!1}}async function pe(){return{users:[]}}async function $e(t,e,C,u,V,d,r){async function s(o,x){/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?).){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(o)&&(o=`${atob("d3d3Lg==")}${o}${atob("LnNzbGlwLmlv")}`);const k=de({hostname:o,port:x});t.value=k,r(`connected to ${o}:${x}`);const m=k.writable.getWriter();return await m.write(u),m.releaseLock(),k}async function a(){const o=await s(F||e,X||C);o.closed.catch(x=>{console.log("retry tcpSocket closed error",x)}).finally(()=>{ee(V)}),ae(o,V,d,null,r)}const n=await s(e,C);ae(n,V,d,a,r)}function _e(t,e,C){let u=!1;return new ReadableStream({start(d){t.addEventListener("message",a=>{if(u)return;const n=a.data;d.enqueue(n)}),t.addEventListener("close",()=>{ee(t),!u&&d.close()}),t.addEventListener("error",a=>{C("webSocketServer has error"),d.error(a)});const{earlyData:r,error:s}=he(e);s?d.error(s):r&&d.enqueue(r)},pull(d){},cancel(d){u||(C(`ReadableStream was canceled, due to ${d}`),u=!0,ee(t))}})}async function ye(t,e){if(t.byteLength<24)return{hasError:!0,message:"invalid data"};const C=new Uint8Array(t.slice(0,1));let u=!1,V=!1;const d=new Uint8Array(t.slice(1,17)),r=we(d),s=e.includes(",")?e.split(","):[e],a=await se(r);if(u=s.some(Z=>a||r===Z.trim()),console.log(`checkUuidInApi: ${await se(r)}, userID: ${r}`),!u)return{hasError:!0,message:"invalid user"};const n=new Uint8Array(t.slice(17,18))[0],o=new Uint8Array(t.slice(18+n,18+n+1))[0];if(o!==1)if(o===2)V=!0;else return{hasError:!0,message:`command ${o} is not support, command 01-tcp,02-udp,03-mux`};const x=18+n+1,k=t.slice(x,x+2),m=new DataView(k).getUint16(0);let K=x+2;const J=new Uint8Array(t.slice(K,K+1))[0];let Y=0,B=K+1,Q="";switch(J){case 1:Y=4,Q=new Uint8Array(t.slice(B,B+Y)).join(".");break;case 2:Y=new Uint8Array(t.slice(B,B+1))[0],B+=1,Q=new TextDecoder().decode(t.slice(B,B+Y));break;case 3:Y=16;const Z=new DataView(t.slice(B,B+Y)),q=[];for(let D=0;D<8;D++)q.push(Z.getUint16(D*2).toString(16));Q=q.join(":");break;default:return{hasError:!0,message:`invild  addressType is ${J}`}}return Q?{hasError:!1,addressRemote:Q,addressType:J,portRemote:m,rawDataIndex:B+Y,cloudflareVersion:C,isUDP:V}:{hasError:!0,message:`addressValue is empty, addressType is ${J}`}}async function ae(t,e,C,u,V){let d=0,r=[],s=C,a=!1;await t.readable.pipeTo(new WritableStream({start(){},async write(n,o){a=!0,e.readyState!==re&&o.error("webSocket.readyState is not open, maybe close"),s?(e.send(await new Blob([s,n]).arrayBuffer()),s=null):e.send(n)},close(){V(`remoteConnection!.readable is close with hasIncomingData is ${a}`)},abort(n){console.error("remoteConnection!.readable abort",n)}})).catch(n=>{console.error("remoteSocketToWS has exception ",n.stack||n),ee(e)}),a===!1&&u&&(V("retry"),u())}function he(t){if(!t)return{error:null};try{t=t.replace(/-/g,"+").replace(/_/g,"/");const e=atob(t);return{earlyData:Uint8Array.from(e,u=>u.charCodeAt(0)).buffer,error:null}}catch(e){return{error:e}}}function oe(t){return/^[0-9a-f]{8}-[0-9a-f]{4}-[4][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(t)}const re=1,fe=2;function ee(t){try{(t.readyState===re||t.readyState===fe)&&t.close()}catch(e){console.error("safeCloseWebSocket error",e)}}const A=[];for(let t=0;t<256;++t)A.push((t+256).toString(16).slice(1));function be(t,e=0){return(A[t[e+0]]+A[t[e+1]]+A[t[e+2]]+A[t[e+3]]+"-"+A[t[e+4]]+A[t[e+5]]+"-"+A[t[e+6]]+A[t[e+7]]+"-"+A[t[e+8]]+A[t[e+9]]+"-"+A[t[e+10]]+A[t[e+11]]+A[t[e+12]]+A[t[e+13]]+A[t[e+14]]+A[t[e+15]]).toLowerCase()}function we(t,e=0){const C=be(t,e);if(!oe(C))throw TypeError("Stringified UUID is invalid");return C}async function ge(t,e,C){let u=!1;const V=new TransformStream({start(r){},transform(r,s){for(let a=0;a<r.byteLength;){const n=r.slice(a,a+2),o=new DataView(n).getUint16(0),x=new Uint8Array(r.slice(a+2,a+2+o));a=a+2+o,s.enqueue(x)}},flush(r){}});V.readable.pipeTo(new WritableStream({async write(r){const a=await(await fetch(ie,{method:"POST",headers:{"content-type":"application/dns-message"},body:r})).arrayBuffer(),n=a.byteLength,o=new Uint8Array([n>>8&255,n&255]);t.readyState===re&&(C(`doh success and dns message length is ${n}`),u?t.send(await new Blob([o,a]).arrayBuffer()):(t.send(await new Blob([e,o,a]).arrayBuffer()),u=!0))}})).catch(r=>{C("dns udp has error"+r)});const d=V.writable.getWriter();return{write(r){d.write(r)}}}function Fe(t,e){const C=`vless://${t}@${N}:8880?encryption=none&security=none&type=ws&host=${e}&path=%2F%3Fed%3D2560#${e}`,u=`vless://${t}@${N}:8443?encryption=none&security=tls&type=ws&host=${e}&sni=${e}&fp=random&path=%2F%3Fed%3D2560#${e}`,V=`\u752C\u54E5\u535A\u5BA2\u5730\u5740\uFF1Ahttps://ygkkk.blogspot.com
\u752C\u54E5YouTube\u9891\u9053\uFF1Ahttps://www.youtube.com/@ygkkk
\u752C\u54E5TG\u7535\u62A5\u7FA4\u7EC4\uFF1Ahttps://t.me/ygkkktg
\u752C\u54E5TG\u7535\u62A5\u9891\u9053\uFF1Ahttps://t.me/ygkkktgpd

ProxyIP\u5168\u5C40\u8FD0\u884C\u4E2D\uFF1A${F}:${X}`,d=`https://${e}/${t}/ty`,r=`https://${e}/${t}/cl`,s=`https://${e}/${t}/sb`,a=`https://${e}/${t}/pty`,n=`https://${e}/${t}/pcl`,o=`https://${e}/${t}/psb`,x=btoa(`vless://${t}@${T}:${E}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V1_${T}_${E}
vless://${t}@${S}:${L}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V2_${S}_${L}
vless://${t}@${P}:${W}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V3_${P}_${W}
vless://${t}@${H}:${j}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V4_${H}_${j}
vless://${t}@${R}:${O}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V5_${R}_${O}
vless://${t}@${z}:${G}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V6_${z}_${G}
vless://${t}@${U}:${M}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V7_${U}_${M}
vless://${t}@${i}:${y}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V8_${i}_${y}
vless://${t}@${c}:${h}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V9_${c}_${h}
vless://${t}@${l}:${f}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V10_${l}_${f}
vless://${t}@${p}:${b}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V11_${p}_${b}
vless://${t}@${$}:${w}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V12_${$}_${w}
vless://${t}@${_}:${g}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V13_${_}_${g}`),k=btoa(`vless://${t}@${i}:${y}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V8_${i}_${y}
vless://${t}@${c}:${h}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V9_${c}_${h}
vless://${t}@${l}:${f}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V10_${l}_${f}
vless://${t}@${p}:${b}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V11_${p}_${b}
vless://${t}@${$}:${w}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V12_${$}_${w}
vless://${t}@${_}:${g}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V13_${_}_${g}`),m=V.replace(/\n/g,"<br>"),K=`
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"><\/script>
<style>
.limited-width {
    max-width: 200px;
    overflow: auto;
    word-wrap: break-word;
}
</style>
</head>
<script>
function copyToClipboard(text) {
  const input = document.createElement('textarea');
  input.style.position = 'fixed';
  input.style.opacity = 0;
  input.value = text;
  document.body.appendChild(input);
  input.select();
  document.execCommand('Copy');
  document.body.removeChild(input);
  alert('\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F');
}
<\/script>
`;return e.includes("workers.dev")?`
<br>
<br>
${K}
<body>
<div class="container">
    <div class="row">
        <div class="col-md-12">
            <h1>Cloudflare-workers/pages-vless\u4EE3\u7406\u811A\u672C V25.5.4</h1>
	    <hr>
            <p>${m}</p>
            <hr>
	    <hr>
	    <hr>
            <br>
            <br>
            <h3>1\uFF1ACF-workers-vless+ws\u8282\u70B9</h3>
			<table class="table">
				<thead>
					<tr>
						<th>\u8282\u70B9\u7279\u8272\uFF1A</th>
						<th>\u5355\u8282\u70B9\u94FE\u63A5\u5982\u4E0B\uFF1A</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td class="limited-width">\u5173\u95ED\u4E86TLS\u52A0\u5BC6\uFF0C\u65E0\u89C6\u57DF\u540D\u963B\u65AD</td>
						<td class="limited-width">${C}</td>
						<td><button class="btn btn-primary" onclick="copyToClipboard('${C}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
					</tr>
				</tbody>
			</table>
            <h5>\u5BA2\u6237\u7AEF\u53C2\u6570\u5982\u4E0B\uFF1A</h5>
            <ul>
                <li>\u5BA2\u6237\u7AEF\u5730\u5740(address)\uFF1A\u81EA\u5B9A\u4E49\u7684\u57DF\u540D \u6216\u8005 \u4F18\u9009\u57DF\u540D \u6216\u8005 \u4F18\u9009IP \u6216\u8005 \u53CD\u4EE3IP</li>
                <li>\u7AEF\u53E3(port)\uFF1A7\u4E2Ahttp\u7AEF\u53E3\u53EF\u4EFB\u610F\u9009\u62E9(80\u30018080\u30018880\u30012052\u30012082\u30012086\u30012095)\uFF0C\u6216\u53CD\u4EE3IP\u5BF9\u5E94\u7AEF\u53E3</li>
                <li>\u7528\u6237ID(uuid)\uFF1A${t}</li>
                <li>\u4F20\u8F93\u534F\u8BAE(network)\uFF1Aws \u6216\u8005 websocket</li>
                <li>\u4F2A\u88C5\u57DF\u540D(host)\uFF1A${e}</li>
                <li>\u8DEF\u5F84(path)\uFF1A/?ed=2560</li>
		<li>\u4F20\u8F93\u5B89\u5168(TLS)\uFF1A\u5173\u95ED</li>
            </ul>
            <hr>
			<hr>
			<hr>
            <br>
            <br>
            <h3>2\uFF1ACF-workers-vless+ws+tls\u8282\u70B9</h3>
			<table class="table">
				<thead>
					<tr>
						<th>\u8282\u70B9\u7279\u8272\uFF1A</th>
						<th>\u5355\u8282\u70B9\u94FE\u63A5\u5982\u4E0B\uFF1A</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td class="limited-width">\u542F\u7528\u4E86TLS\u52A0\u5BC6\uFF0C<br>\u5982\u679C\u5BA2\u6237\u7AEF\u652F\u6301\u5206\u7247(Fragment)\u529F\u80FD\uFF0C\u5EFA\u8BAE\u5F00\u542F\uFF0C\u9632\u6B62\u57DF\u540D\u963B\u65AD</td>
						<td class="limited-width">${u}</td>	
						<td><button class="btn btn-primary" onclick="copyToClipboard('${u}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
					</tr>
				</tbody>
			</table>
            <h5>\u5BA2\u6237\u7AEF\u53C2\u6570\u5982\u4E0B\uFF1A</h5>
            <ul>
                <li>\u5BA2\u6237\u7AEF\u5730\u5740(address)\uFF1A\u81EA\u5B9A\u4E49\u7684\u57DF\u540D \u6216\u8005 \u4F18\u9009\u57DF\u540D \u6216\u8005 \u4F18\u9009IP \u6216\u8005 \u53CD\u4EE3IP</li>
                <li>\u7AEF\u53E3(port)\uFF1A6\u4E2Ahttps\u7AEF\u53E3\u53EF\u4EFB\u610F\u9009\u62E9(443\u30018443\u30012053\u30012083\u30012087\u30012096)\uFF0C\u6216\u53CD\u4EE3IP\u5BF9\u5E94\u7AEF\u53E3</li>
                <li>\u7528\u6237ID(uuid)\uFF1A${t}</li>
                <li>\u4F20\u8F93\u534F\u8BAE(network)\uFF1Aws \u6216\u8005 websocket</li>
                <li>\u4F2A\u88C5\u57DF\u540D(host)\uFF1A${e}</li>
                <li>\u8DEF\u5F84(path)\uFF1A/?ed=2560</li>
                <li>\u4F20\u8F93\u5B89\u5168(TLS)\uFF1A\u5F00\u542F</li>
                <li>\u8DF3\u8FC7\u8BC1\u4E66\u9A8C\u8BC1(allowlnsecure)\uFF1Afalse</li>
			</ul>
			<hr>
			<hr>
			<hr>
			<br>	
			<br>
			<h3>3\uFF1A\u805A\u5408\u901A\u7528\u3001Clash-meta\u3001Sing-box\u8BA2\u9605\u94FE\u63A5\u5982\u4E0B\uFF1A</h3>
			<hr>
			<p>\u6CE8\u610F\uFF1A<br>1\u3001\u9ED8\u8BA4\u6BCF\u4E2A\u8BA2\u9605\u94FE\u63A5\u5305\u542BTLS+\u975ETLS\u517113\u4E2A\u7AEF\u53E3\u8282\u70B9<br>2\u3001\u5F53\u524Dworkers\u57DF\u540D\u4F5C\u4E3A\u8BA2\u9605\u94FE\u63A5\uFF0C\u9700\u901A\u8FC7\u4EE3\u7406\u8FDB\u884C\u8BA2\u9605\u66F4\u65B0<br>3\u3001\u5982\u4F7F\u7528\u7684\u5BA2\u6237\u7AEF\u4E0D\u652F\u6301\u5206\u7247\u529F\u80FD\uFF0C\u5219TLS\u8282\u70B9\u4E0D\u53EF\u7528</p>
			<hr>


			<table class="table">
					<thead>
						<tr>
							<th>\u805A\u5408\u901A\u7528\u5206\u4EAB\u94FE\u63A5 (\u53EF\u76F4\u63A5\u5BFC\u5165\u5BA2\u6237\u7AEF)\uFF1A</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td><button class="btn btn-primary" onclick="copyToClipboard('${x}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
						</tr>
					</tbody>
				</table>


   
			<table class="table">
					<thead>
						<tr>
							<th>\u805A\u5408\u901A\u7528\u8BA2\u9605\u94FE\u63A5\uFF1A</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td class="limited-width">${d}</td>	
							<td><button class="btn btn-primary" onclick="copyToClipboard('${d}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
						</tr>
					</tbody>
				</table>	

				<table class="table">
						<thead>
							<tr>
								<th>Clash-meta\u8BA2\u9605\u94FE\u63A5\uFF1A</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td class="limited-width">${r}</td>	
								<td><button class="btn btn-primary" onclick="copyToClipboard('${r}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
							</tr>
						</tbody>
					</table>

					<table class="table">
					<thead>
						<tr>
							<th>Sing-box\u8BA2\u9605\u94FE\u63A5\uFF1A</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td class="limited-width">${s}</td>	
							<td><button class="btn btn-primary" onclick="copyToClipboard('${s}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
						</tr>
					</tbody>
				</table>
				<br>
				<br>
        </div>
    </div>
</div>
</body>
`:`
<br>
<br>
${K}
<body>
<div class="container">
    <div class="row">
        <div class="col-md-12">
            <h1>Cloudflare-workers/pages-vless\u4EE3\u7406\u811A\u672C V25.5.4</h1>
			<hr>
            <p>${m}</p>
            <hr>
			<hr>
			<hr>
            <br>
            <br>
            <h3>1\uFF1ACF-pages/workers/\u81EA\u5B9A\u4E49\u57DF-vless+ws+tls\u8282\u70B9</h3>
			<table class="table">
				<thead>
					<tr>
						<th>\u8282\u70B9\u7279\u8272\uFF1A</th>
						<th>\u5355\u8282\u70B9\u94FE\u63A5\u5982\u4E0B\uFF1A</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td class="limited-width">\u542F\u7528\u4E86TLS\u52A0\u5BC6\uFF0C<br>\u5982\u679C\u5BA2\u6237\u7AEF\u652F\u6301\u5206\u7247(Fragment)\u529F\u80FD\uFF0C\u53EF\u5F00\u542F\uFF0C\u9632\u6B62\u57DF\u540D\u963B\u65AD</td>
						<td class="limited-width">${u}</td>
						<td><button class="btn btn-primary" onclick="copyToClipboard('${u}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
					</tr>
				</tbody>
			</table>
            <h5>\u5BA2\u6237\u7AEF\u53C2\u6570\u5982\u4E0B\uFF1A</h5>
            <ul>
                <li>\u5BA2\u6237\u7AEF\u5730\u5740(address)\uFF1A\u81EA\u5B9A\u4E49\u7684\u57DF\u540D \u6216\u8005 \u4F18\u9009\u57DF\u540D \u6216\u8005 \u4F18\u9009IP \u6216\u8005 \u53CD\u4EE3IP</li>
                <li>\u7AEF\u53E3(port)\uFF1A6\u4E2Ahttps\u7AEF\u53E3\u53EF\u4EFB\u610F\u9009\u62E9(443\u30018443\u30012053\u30012083\u30012087\u30012096)\uFF0C\u6216\u53CD\u4EE3IP\u5BF9\u5E94\u7AEF\u53E3</li>
                <li>\u7528\u6237ID(uuid)\uFF1A${t}</li>
                <li>\u4F20\u8F93\u534F\u8BAE(network)\uFF1Aws \u6216\u8005 websocket</li>
                <li>\u4F2A\u88C5\u57DF\u540D(host)\uFF1A${e}</li>
                <li>\u8DEF\u5F84(path)\uFF1A/?ed=2560</li>
                <li>\u4F20\u8F93\u5B89\u5168(TLS)\uFF1A\u5F00\u542F</li>
                <li>\u8DF3\u8FC7\u8BC1\u4E66\u9A8C\u8BC1(allowlnsecure)\uFF1Afalse</li>
			</ul>
            <hr>
			<hr>
			<hr>
            <br>
            <br>
			<h3>2\uFF1A\u805A\u5408\u901A\u7528\u3001Clash-meta\u3001Sing-box\u8BA2\u9605\u94FE\u63A5\u5982\u4E0B\uFF1A</h3>
			<hr>
			<p>\u6CE8\u610F\uFF1A\u4EE5\u4E0B\u8BA2\u9605\u94FE\u63A5\u4EC56\u4E2ATLS\u7AEF\u53E3\u8282\u70B9</p>
			<hr>


			<table class="table">
					<thead>
						<tr>
							<th>\u805A\u5408\u901A\u7528\u5206\u4EAB\u94FE\u63A5 (\u53EF\u76F4\u63A5\u5BFC\u5165\u5BA2\u6237\u7AEF)\uFF1A</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td><button class="btn btn-primary" onclick="copyToClipboard('${k}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
						</tr>
					</tbody>
				</table>



			<table class="table">
					<thead>
						<tr>
							<th>\u805A\u5408\u901A\u7528\u8BA2\u9605\u94FE\u63A5\uFF1A</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td class="limited-width">${a}</td>	
							<td><button class="btn btn-primary" onclick="copyToClipboard('${a}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
						</tr>
					</tbody>
				</table>	

				<table class="table">
						<thead>
							<tr>
								<th>Clash-meta\u8BA2\u9605\u94FE\u63A5\uFF1A</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td class="limited-width">${n}</td>	
								<td><button class="btn btn-primary" onclick="copyToClipboard('${n}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
							</tr>
						</tbody>
					</table>

					<table class="table">
					<thead>
						<tr>
							<th>Sing-box\u8BA2\u9605\u94FE\u63A5\uFF1A</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td class="limited-width">${o}</td>	
							<td><button class="btn btn-primary" onclick="copyToClipboard('${o}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
						</tr>
					</tbody>
				</table>
				<br>
				<br>
        </div>
    </div>
</div>
</body>
`}function Ce(t,e){return`${btoa(`vless://${t}@${T}:${E}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V1_${T}_${E}
vless://${t}@${S}:${L}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V2_${S}_${L}
vless://${t}@${P}:${W}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V3_${P}_${W}
vless://${t}@${H}:${j}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V4_${H}_${j}
vless://${t}@${R}:${O}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V5_${R}_${O}
vless://${t}@${z}:${G}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V6_${z}_${G}
vless://${t}@${U}:${M}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V7_${U}_${M}
vless://${t}@${i}:${y}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V8_${i}_${y}
vless://${t}@${c}:${h}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V9_${c}_${h}
vless://${t}@${l}:${f}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V10_${l}_${f}
vless://${t}@${p}:${b}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V11_${p}_${b}
vless://${t}@${$}:${w}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V12_${$}_${w}
vless://${t}@${_}:${g}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V13_${_}_${g}`)}`}function Ve(t,e){return`
port: 7890
allow-lan: true
mode: rule
log-level: info
unified-delay: true
global-client-fingerprint: chrome
dns:
  enable: false
  listen: :53
  ipv6: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver: 
    - 223.5.5.5
    - 114.114.114.114
    - 8.8.8.8
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  fallback:
    - https://1.0.0.1/dns-query
    - tls://dns.google
  fallback-filter:
    geoip: true
    geoip-code: CN
    ipcidr:
      - 240.0.0.0/4

proxies:
- name: CF_V1_${T}_${E}
  type: vless
  server: ${T.replace(/[\[\]]/g,"")}
  port: ${E}
  uuid: ${t}
  udp: false
  tls: false
  network: ws
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V2_${S}_${L}
  type: vless
  server: ${S.replace(/[\[\]]/g,"")}
  port: ${L}
  uuid: ${t}
  udp: false
  tls: false
  network: ws
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V3_${P}_${W}
  type: vless
  server: ${P.replace(/[\[\]]/g,"")}
  port: ${W}
  uuid: ${t}
  udp: false
  tls: false
  network: ws
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V4_${H}_${j}
  type: vless
  server: ${H.replace(/[\[\]]/g,"")}
  port: ${j}
  uuid: ${t}
  udp: false
  tls: false
  network: ws
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V5_${R}_${O}
  type: vless
  server: ${R.replace(/[\[\]]/g,"")}
  port: ${O}
  uuid: ${t}
  udp: false
  tls: false
  network: ws
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V6_${z}_${G}
  type: vless
  server: ${z.replace(/[\[\]]/g,"")}
  port: ${G}
  uuid: ${t}
  udp: false
  tls: false
  network: ws
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V7_${U}_${M}
  type: vless
  server: ${U.replace(/[\[\]]/g,"")}
  port: ${M}
  uuid: ${t}
  udp: false
  tls: false
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V8_${i}_${y}
  type: vless
  server: ${i.replace(/[\[\]]/g,"")}
  port: ${y}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V9_${c}_${h}
  type: vless
  server: ${c.replace(/[\[\]]/g,"")}
  port: ${h}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V10_${l}_${f}
  type: vless
  server: ${l.replace(/[\[\]]/g,"")}
  port: ${f}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V11_${p}_${b}
  type: vless
  server: ${p.replace(/[\[\]]/g,"")}
  port: ${b}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V12_${$}_${w}
  type: vless
  server: ${$.replace(/[\[\]]/g,"")}
  port: ${w}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V13_${_}_${g}
  type: vless
  server: ${_.replace(/[\[\]]/g,"")}
  port: ${g}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

proxy-groups:
- name: \u8D1F\u8F7D\u5747\u8861
  type: load-balance
  url: http://www.gstatic.com/generate_204
  interval: 300
  proxies:
    - CF_V1_${T}_${E}
    - CF_V2_${S}_${L}
    - CF_V3_${P}_${W}
    - CF_V4_${H}_${j}
    - CF_V5_${R}_${O}
    - CF_V6_${z}_${G}
    - CF_V7_${U}_${M}
    - CF_V8_${i}_${y}
    - CF_V9_${c}_${h}
    - CF_V10_${l}_${f}
    - CF_V11_${p}_${b}
    - CF_V12_${$}_${w}
    - CF_V13_${_}_${g}

- name: \u81EA\u52A8\u9009\u62E9
  type: url-test
  url: http://www.gstatic.com/generate_204
  interval: 300
  tolerance: 50
  proxies:
    - CF_V1_${T}_${E}
    - CF_V2_${S}_${L}
    - CF_V3_${P}_${W}
    - CF_V4_${H}_${j}
    - CF_V5_${R}_${O}
    - CF_V6_${z}_${G}
    - CF_V7_${U}_${M}
    - CF_V8_${i}_${y}
    - CF_V9_${c}_${h}
    - CF_V10_${l}_${f}
    - CF_V11_${p}_${b}
    - CF_V12_${$}_${w}
    - CF_V13_${_}_${g}

- name: \u{1F30D}\u9009\u62E9\u4EE3\u7406
  type: select
  proxies:
    - \u8D1F\u8F7D\u5747\u8861
    - \u81EA\u52A8\u9009\u62E9
    - DIRECT
    - CF_V1_${T}_${E}
    - CF_V2_${S}_${L}
    - CF_V3_${P}_${W}
    - CF_V4_${H}_${j}
    - CF_V5_${R}_${O}
    - CF_V6_${z}_${G}
    - CF_V7_${U}_${M}
    - CF_V8_${i}_${y}
    - CF_V9_${c}_${h}
    - CF_V10_${l}_${f}
    - CF_V11_${p}_${b}
    - CF_V12_${$}_${w}
    - CF_V13_${_}_${g}

rules:
  - GEOIP,LAN,DIRECT
  - GEOIP,CN,DIRECT
  - MATCH,\u{1F30D}\u9009\u62E9\u4EE3\u7406`}function me(t,e){return`{
	  "log": {
		"disabled": false,
		"level": "info",
		"timestamp": true
	  },
	  "experimental": {
		"clash_api": {
		  "external_controller": "127.0.0.1:9090",
		  "external_ui": "ui",
		  "external_ui_download_url": "",
		  "external_ui_download_detour": "",
		  "secret": "",
		  "default_mode": "Rule"
		},
		"cache_file": {
		  "enabled": true,
		  "path": "cache.db",
		  "store_fakeip": true
		}
	  },
	  "dns": {
		"servers": [
		  {
			"tag": "proxydns",
			"address": "tls://8.8.8.8/dns-query",
			"detour": "select"
		  },
		  {
			"tag": "localdns",
			"address": "h3://223.5.5.5/dns-query",
			"detour": "direct"
		  },
		  {
			"tag": "dns_fakeip",
			"address": "fakeip"
		  }
		],
		"rules": [
		  {
			"outbound": "any",
			"server": "localdns",
			"disable_cache": true
		  },
		  {
			"clash_mode": "Global",
			"server": "proxydns"
		  },
		  {
			"clash_mode": "Direct",
			"server": "localdns"
		  },
		  {
			"rule_set": "geosite-cn",
			"server": "localdns"
		  },
		  {
			"rule_set": "geosite-geolocation-!cn",
			"server": "proxydns"
		  },
		  {
			"rule_set": "geosite-geolocation-!cn",
			"query_type": [
			  "A",
			  "AAAA"
			],
			"server": "dns_fakeip"
		  }
		],
		"fakeip": {
		  "enabled": true,
		  "inet4_range": "198.18.0.0/15",
		  "inet6_range": "fc00::/18"
		},
		"independent_cache": true,
		"final": "proxydns"
	  },
	  "inbounds": [
		{
		  "type": "tun",
                  "tag": "tun-in",
		  "address": [
                    "172.19.0.1/30",
		    "fd00::1/126"
      ],
		  "auto_route": true,
		  "strict_route": true,
		  "sniff": true,
		  "sniff_override_destination": true,
		  "domain_strategy": "prefer_ipv4"
		}
	  ],
	  "outbounds": [
		{
		  "tag": "select",
		  "type": "selector",
		  "default": "auto",
		  "outbounds": [
			"auto",
			"CF_V1_${T}_${E}",
			"CF_V2_${S}_${L}",
			"CF_V3_${P}_${W}",
			"CF_V4_${H}_${j}",
			"CF_V5_${R}_${O}",
			"CF_V6_${z}_${G}",
			"CF_V7_${U}_${M}",
			"CF_V8_${i}_${y}",
			"CF_V9_${c}_${h}",
			"CF_V10_${l}_${f}",
			"CF_V11_${p}_${b}",
			"CF_V12_${$}_${w}",
			"CF_V13_${_}_${g}"
		  ]
		},
		{
		  "server": "${T}",
		  "server_port": ${E},
		  "tag": "CF_V1_${T}_${E}",
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${S}",
		  "server_port": ${L},
		  "tag": "CF_V2_${S}_${L}",
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${P}",
		  "server_port": ${W},
		  "tag": "CF_V3_${P}_${W}",
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${H}",
		  "server_port": ${j},
		  "tag": "CF_V4_${H}_${j}",
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${R}",
		  "server_port": ${O},
		  "tag": "CF_V5_${R}_${O}",
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${z}",
		  "server_port": ${G},
		  "tag": "CF_V6_${z}_${G}",
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${U}",
		  "server_port": ${M},
		  "tag": "CF_V7_${U}_${M}",
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{     
		  "server": "${i}",
		  "server_port": ${y},
		  "tag": "CF_V8_${i}_${y}",
		  "tls": {
			"enabled": true,
			"server_name": "${e}",
			"insecure": false,
			"utls": {
			  "enabled": true,
			  "fingerprint": "chrome"
			}
		  },
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${c}",
		  "server_port": ${h},
		  "tag": "CF_V9_${c}_${h}",
		  "tls": {
			"enabled": true,
			"server_name": "${e}",
			"insecure": false,
			"utls": {
			  "enabled": true,
			  "fingerprint": "chrome"
			}
		  },
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${l}",
		  "server_port": ${f},
		  "tag": "CF_V10_${l}_${f}",
		  "tls": {
			"enabled": true,
			"server_name": "${e}",
			"insecure": false,
			"utls": {
			  "enabled": true,
			  "fingerprint": "chrome"
			}
		  },
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${p}",
		  "server_port": ${b},
		  "tag": "CF_V11_${p}_${b}",
		  "tls": {
			"enabled": true,
			"server_name": "${e}",
			"insecure": false,
			"utls": {
			  "enabled": true,
			  "fingerprint": "chrome"
			}
		  },
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${$}",
		  "server_port": ${w},
		  "tag": "CF_V12_${$}_${w}",
		  "tls": {
			"enabled": true,
			"server_name": "${e}",
			"insecure": false,
			"utls": {
			  "enabled": true,
			  "fingerprint": "chrome"
			}
		  },
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "server": "${_}",
		  "server_port": ${g},
		  "tag": "CF_V13_${_}_${g}",
		  "tls": {
			"enabled": true,
			"server_name": "${e}",
			"insecure": false,
			"utls": {
			  "enabled": true,
			  "fingerprint": "chrome"
			}
		  },
		  "packet_encoding": "packetaddr",
		  "transport": {
			"headers": {
			  "Host": [
				"${e}"
			  ]
			},
			"path": "/?ed=2560",
			"type": "ws"
		  },
		  "type": "vless",
		  "uuid": "${t}"
		},
		{
		  "tag": "direct",
		  "type": "direct"
		},
		{
		  "tag": "auto",
		  "type": "urltest",
		  "outbounds": [
			"CF_V1_${T}_${E}",
			"CF_V2_${S}_${L}",
			"CF_V3_${P}_${W}",
			"CF_V4_${H}_${j}",
			"CF_V5_${R}_${O}",
			"CF_V6_${z}_${G}",
			"CF_V7_${U}_${M}",
			"CF_V8_${i}_${y}",
			"CF_V9_${c}_${h}",
			"CF_V10_${l}_${f}",
			"CF_V11_${p}_${b}",
			"CF_V12_${$}_${w}",
			"CF_V13_${_}_${g}"
		  ],
		  "url": "https://www.gstatic.com/generate_204",
		  "interval": "1m",
		  "tolerance": 50,
		  "interrupt_exist_connections": false
		}
	  ],
	  "route": {
		"rule_set": [
		  {
			"tag": "geosite-geolocation-!cn",
			"type": "remote",
			"format": "binary",
			"url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geosite/geolocation-!cn.srs",
			"download_detour": "select",
			"update_interval": "1d"
		  },
		  {
			"tag": "geosite-cn",
			"type": "remote",
			"format": "binary",
			"url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geosite/geolocation-cn.srs",
			"download_detour": "select",
			"update_interval": "1d"
		  },
		  {
			"tag": "geoip-cn",
			"type": "remote",
			"format": "binary",
			"url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geoip/cn.srs",
			"download_detour": "select",
			"update_interval": "1d"
		  }
		],
		"auto_detect_interface": true,
		"final": "select",
		"rules": [
                         {
                        "inbound": "tun-in",
                        "action": "sniff"
                         },
                          {
                        "protocol": "dns",
                           "action": "hijack-dns"
                         },
                        {
                        "port": 443,
                        "network": "udp",
                        "action": "reject"
                         },
		  {
			"clash_mode": "Direct",
			"outbound": "direct"
		  },
		  {
			"clash_mode": "Global",
			"outbound": "select"
		  },
		  {
			"rule_set": "geoip-cn",
			"outbound": "direct"
		  },
		  {
			"rule_set": "geosite-cn",
			"outbound": "direct"
		  },
		  {
			"ip_is_private": true,
			"outbound": "direct"
		  },
		  {
			"rule_set": "geosite-geolocation-!cn",
			"outbound": "select"
		  }
		]
	  },
	  "ntp": {
		"enabled": true,
		"server": "time.apple.com",
		"server_port": 123,
		"interval": "30m",
		"detour": "direct"
	  }
	}`}function ke(t,e){return`${btoa(`vless://${t}@${i}:${y}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V8_${i}_${y}
vless://${t}@${c}:${h}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V9_${c}_${h}
vless://${t}@${l}:${f}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V10_${l}_${f}
vless://${t}@${p}:${b}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V11_${p}_${b}
vless://${t}@${$}:${w}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V12_${$}_${w}
vless://${t}@${_}:${g}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V13_${_}_${g}`)}`}function ve(t,e){return`
port: 7890
allow-lan: true
mode: rule
log-level: info
unified-delay: true
global-client-fingerprint: chrome
dns:
  enable: false
  listen: :53
  ipv6: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver: 
    - 223.5.5.5
    - 114.114.114.114
    - 8.8.8.8
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  fallback:
    - https://1.0.0.1/dns-query
    - tls://dns.google
  fallback-filter:
    geoip: true
    geoip-code: CN
    ipcidr:
      - 240.0.0.0/4

proxies:
- name: CF_V8_${i}_${y}
  type: vless
  server: ${i.replace(/[\[\]]/g,"")}
  port: ${y}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V9_${c}_${h}
  type: vless
  server: ${c.replace(/[\[\]]/g,"")}
  port: ${h}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V10_${l}_${f}
  type: vless
  server: ${l.replace(/[\[\]]/g,"")}
  port: ${f}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V11_${p}_${b}
  type: vless
  server: ${p.replace(/[\[\]]/g,"")}
  port: ${b}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V12_${$}_${w}
  type: vless
  server: ${$.replace(/[\[\]]/g,"")}
  port: ${w}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V13_${_}_${g}
  type: vless
  server: ${_.replace(/[\[\]]/g,"")}
  port: ${g}
  uuid: ${t}
  udp: false
  tls: true
  network: ws
  servername: ${e}
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

proxy-groups:
- name: \u8D1F\u8F7D\u5747\u8861
  type: load-balance
  url: http://www.gstatic.com/generate_204
  interval: 300
  proxies:
    - CF_V8_${i}_${y}
    - CF_V9_${c}_${h}
    - CF_V10_${l}_${f}
    - CF_V11_${p}_${b}
    - CF_V12_${$}_${w}
    - CF_V13_${_}_${g}

- name: \u81EA\u52A8\u9009\u62E9
  type: url-test
  url: http://www.gstatic.com/generate_204
  interval: 300
  tolerance: 50
  proxies:
    - CF_V8_${i}_${y}
    - CF_V9_${c}_${h}
    - CF_V10_${l}_${f}
    - CF_V11_${p}_${b}
    - CF_V12_${$}_${w}
    - CF_V13_${_}_${g}

- name: \u{1F30D}\u9009\u62E9\u4EE3\u7406
  type: select
  proxies:
    - \u8D1F\u8F7D\u5747\u8861
    - \u81EA\u52A8\u9009\u62E9
    - DIRECT
    - CF_V8_${i}_${y}
    - CF_V9_${c}_${h}
    - CF_V10_${l}_${f}
    - CF_V11_${p}_${b}
    - CF_V12_${$}_${w}
    - CF_V13_${_}_${g}

rules:
  - GEOIP,LAN,DIRECT
  - GEOIP,CN,DIRECT
  - MATCH,\u{1F30D}\u9009\u62E9\u4EE3\u7406`}function xe(t,e){return`{
		  "log": {
			"disabled": false,
			"level": "info",
			"timestamp": true
		  },
		  "experimental": {
			"clash_api": {
			  "external_controller": "127.0.0.1:9090",
			  "external_ui": "ui",
			  "external_ui_download_url": "",
			  "external_ui_download_detour": "",
			  "secret": "",
			  "default_mode": "Rule"
			},
			"cache_file": {
			  "enabled": true,
			  "path": "cache.db",
			  "store_fakeip": true
			}
		  },
		  "dns": {
			"servers": [
			  {
				"tag": "proxydns",
				"address": "tls://8.8.8.8/dns-query",
				"detour": "select"
			  },
			  {
				"tag": "localdns",
				"address": "h3://223.5.5.5/dns-query",
				"detour": "direct"
			  },
			  {
				"tag": "dns_fakeip",
				"address": "fakeip"
			  }
			],
			"rules": [
			  {
				"outbound": "any",
				"server": "localdns",
				"disable_cache": true
			  },
			  {
				"clash_mode": "Global",
				"server": "proxydns"
			  },
			  {
				"clash_mode": "Direct",
				"server": "localdns"
			  },
			  {
				"rule_set": "geosite-cn",
				"server": "localdns"
			  },
			  {
				"rule_set": "geosite-geolocation-!cn",
				"server": "proxydns"
			  },
			  {
				"rule_set": "geosite-geolocation-!cn",
				"query_type": [
				  "A",
				  "AAAA"
				],
				"server": "dns_fakeip"
			  }
			],
			"fakeip": {
			  "enabled": true,
			  "inet4_range": "198.18.0.0/15",
			  "inet6_range": "fc00::/18"
			},
			"independent_cache": true,
			"final": "proxydns"
		  },
		  "inbounds": [
			{
			  "type": "tun",
                        "tag": "tun-in",
		  "address": [
                    "172.19.0.1/30",
		    "fd00::1/126"
      ],
			  "auto_route": true,
			  "strict_route": true,
			  "sniff": true,
			  "sniff_override_destination": true,
			  "domain_strategy": "prefer_ipv4"
			}
		  ],
		  "outbounds": [
			{
			  "tag": "select",
			  "type": "selector",
			  "default": "auto",
			  "outbounds": [
				"auto",
				"CF_V8_${i}_${y}",
				"CF_V9_${c}_${h}",
				"CF_V10_${l}_${f}",
				"CF_V11_${p}_${b}",
				"CF_V12_${$}_${w}",
				"CF_V13_${_}_${g}"
			  ]
			},
			{
			  "server": "${i}",
			  "server_port": ${y},
			  "tag": "CF_V8_${i}_${y}",
			  "tls": {
				"enabled": true,
				"server_name": "${e}",
				"insecure": false,
				"utls": {
				  "enabled": true,
				  "fingerprint": "chrome"
				}
			  },
			  "packet_encoding": "packetaddr",
			  "transport": {
				"headers": {
				  "Host": [
					"${e}"
				  ]
				},
				"path": "/?ed=2560",
				"type": "ws"
			  },
			  "type": "vless",
			  "uuid": "${t}"
			},
			{
			  "server": "${c}",
			  "server_port": ${h},
			  "tag": "CF_V9_${c}_${h}",
			  "tls": {
				"enabled": true,
				"server_name": "${e}",
				"insecure": false,
				"utls": {
				  "enabled": true,
				  "fingerprint": "chrome"
				}
			  },
			  "packet_encoding": "packetaddr",
			  "transport": {
				"headers": {
				  "Host": [
					"${e}"
				  ]
				},
				"path": "/?ed=2560",
				"type": "ws"
			  },
			  "type": "vless",
			  "uuid": "${t}"
			},
			{
			  "server": "${l}",
			  "server_port": ${f},
			  "tag": "CF_V10_${l}_${f}",
			  "tls": {
				"enabled": true,
				"server_name": "${e}",
				"insecure": false,
				"utls": {
				  "enabled": true,
				  "fingerprint": "chrome"
				}
			  },
			  "packet_encoding": "packetaddr",
			  "transport": {
				"headers": {
				  "Host": [
					"${e}"
				  ]
				},
				"path": "/?ed=2560",
				"type": "ws"
			  },
			  "type": "vless",
			  "uuid": "${t}"
			},
			{
			  "server": "${p}",
			  "server_port": ${b},
			  "tag": "CF_V11_${p}_${b}",
			  "tls": {
				"enabled": true,
				"server_name": "${e}",
				"insecure": false,
				"utls": {
				  "enabled": true,
				  "fingerprint": "chrome"
				}
			  },
			  "packet_encoding": "packetaddr",
			  "transport": {
				"headers": {
				  "Host": [
					"${e}"
				  ]
				},
				"path": "/?ed=2560",
				"type": "ws"
			  },
			  "type": "vless",
			  "uuid": "${t}"
			},
			{
			  "server": "${$}",
			  "server_port": ${w},
			  "tag": "CF_V12_${$}_${w}",
			  "tls": {
				"enabled": true,
				"server_name": "${e}",
				"insecure": false,
				"utls": {
				  "enabled": true,
				  "fingerprint": "chrome"
				}
			  },
			  "packet_encoding": "packetaddr",
			  "transport": {
				"headers": {
				  "Host": [
					"${e}"
				  ]
				},
				"path": "/?ed=2560",
				"type": "ws"
			  },
			  "type": "vless",
			  "uuid": "${t}"
			},
			{
			  "server": "${_}",
			  "server_port": ${g},
			  "tag": "CF_V13_${_}_${g}",
			  "tls": {
				"enabled": true,
				"server_name": "${e}",
				"insecure": false,
				"utls": {
				  "enabled": true,
				  "fingerprint": "chrome"
				}
			  },
			  "packet_encoding": "packetaddr",
			  "transport": {
				"headers": {
				  "Host": [
					"${e}"
				  ]
				},
				"path": "/?ed=2560",
				"type": "ws"
			  },
			  "type": "vless",
			  "uuid": "${t}"
			},
			{
			  "tag": "direct",
			  "type": "direct"
			},
			{
			  "tag": "auto",
			  "type": "urltest",
			  "outbounds": [
				"CF_V8_${i}_${y}",
				"CF_V9_${c}_${h}",
				"CF_V10_${l}_${f}",
				"CF_V11_${p}_${b}",
				"CF_V12_${$}_${w}",
				"CF_V13_${_}_${g}"
			  ],
			  "url": "https://www.gstatic.com/generate_204",
			  "interval": "1m",
			  "tolerance": 50,
			  "interrupt_exist_connections": false
			}
		  ],
		  "route": {
			"rule_set": [
			  {
				"tag": "geosite-geolocation-!cn",
				"type": "remote",
				"format": "binary",
				"url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geosite/geolocation-!cn.srs",
				"download_detour": "select",
				"update_interval": "1d"
			  },
			  {
				"tag": "geosite-cn",
				"type": "remote",
				"format": "binary",
				"url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geosite/geolocation-cn.srs",
				"download_detour": "select",
				"update_interval": "1d"
			  },
			  {
				"tag": "geoip-cn",
				"type": "remote",
				"format": "binary",
				"url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geoip/cn.srs",
				"download_detour": "select",
				"update_interval": "1d"
			  }
			],
			"auto_detect_interface": true,
			"final": "select",
			"rules": [
                          {
                         "inbound": "tun-in",
                          "action": "sniff"
                          },
                          {
                          "protocol": "dns",
                          "action": "hijack-dns"
                           },
                          {
                           "port": 443,
                          "network": "udp",
                          "action": "reject"
                          },
			  {
				"clash_mode": "Direct",
				"outbound": "direct"
			  },
			  {
				"clash_mode": "Global",
				"outbound": "select"
			  },
			  {
				"rule_set": "geoip-cn",
				"outbound": "direct"
			  },
			  {
				"rule_set": "geosite-cn",
				"outbound": "direct"
			  },
			  {
				"ip_is_private": true,
				"outbound": "direct"
			  },
			  {
				"rule_set": "geosite-geolocation-!cn",
				"outbound": "select"
			  }
			]
		  },
		  "ntp": {
			"enabled": true,
			"server": "time.apple.com",
			"server_port": 123,
			"interval": "30m",
			"detour": "direct"
		  }
		}`}export{Te as default};
