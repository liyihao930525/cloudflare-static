import{connect as de}from"cloudflare:sockets";let k="86c50e3a-5b87-49dd-bd20-03c7f2735e40";const ne=["pyip.ygkkk.dpdns.org"],te=[""];let N="www.visa.com.sg",A="www.visa.com",T="cis.visa.com",S="africa.visa.com",P="www.visa.com.sg",H="www.visaeurope.at",R="www.visa.com.mt",z="qa.visamiddleeast.com",i="usa.visa.com",c="myanmar.visa.com",l="www.visa.com.tw",p="www.visaeurope.ch",$="www.visa.com.br",_="www.visasoutheasteurope.com",U="80",E="8080",L="8880",W="2052",j="2082",O="2086",G="2095",y="443",h="8443",b="2053",f="2083",w="2087",g="2096",C=ne[Math.floor(Math.random()*ne.length)],X=C.match(/:(\d+)$/)?C.match(/:(\d+)$/)[1]:"443";const ie="https://cloudflare-dns.com/dns-query";if(!oe(k))throw new Error("uuid is not valid");var Te={async fetch(t,e,V){try{const u=(t.method||"GET").toUpperCase(),m=(t.headers&&t.headers.get("Upgrade")||"").toLowerCase(),F=decodeURIComponent(new URL(t.url).pathname),r=!!(typeof k<"u"&&k&&F.indexOf(k)>=0);if((u==="GET"||u==="HEAD")&&m!=="websocket"&&!r&&e.ASSETS){const s=await e.ASSETS.fetch(t);if(s&&s.status!==404&&s.status!==410)return s}}catch{}try{const{proxyip:u}=e;if(k=e.uuid||k,u)if(u.includes("]:")){let r=u.lastIndexOf(":");X=u.slice(r+1),C=u.slice(0,r)}else!u.includes("]:")&&!u.includes("]")?[C,X="443"]=u.split(":"):(X="443",C=u);else if(C.includes("]:")){let r=C.lastIndexOf(":");X=C.slice(r+1),C=C.slice(0,r)}else{const r=C.match(/^(.*?)(?::(\d+))?$/);C=r[1];let s=r[2]||"443";console.log("IP:",C,"Port:",s)}console.log("ProxyIP:",C),console.log("ProxyPort:",X),N=e.cdnip||N,A=e.ip1||A,T=e.ip2||T,S=e.ip3||S,P=e.ip4||P,H=e.ip5||H,R=e.ip6||R,z=e.ip7||z,i=e.ip8||i,c=e.ip9||c,l=e.ip10||l,p=e.ip11||p,$=e.ip12||$,_=e.ip13||_,U=e.pt1||U,E=e.pt2||E,L=e.pt3||L,W=e.pt4||W,j=e.pt5||j,O=e.pt6||O,G=e.pt7||G,y=e.pt8||y,h=e.pt9||h,b=e.pt10||b,f=e.pt11||f,w=e.pt12||w,g=e.pt13||g;const m=t.headers.get("Upgrade"),F=new URL(t.url);if(!m||m!=="websocket"){const r=new URL(t.url);switch(r.pathname){case`/${k}`:{const a=Fe(k,t.headers.get("Host"));return new Response(`${a}`,{status:200,headers:{"Content-Type":"text/html;charset=utf-8"}})}case`/${k}/ty`:{const a=Ce(k,t.headers.get("Host"));return new Response(`${a}`,{status:200,headers:{"Content-Type":"text/plain;charset=utf-8"}})}case`/${k}/cl`:{const a=Ve(k,t.headers.get("Host"));return new Response(`${a}`,{status:200,headers:{"Content-Type":"text/plain;charset=utf-8"}})}case`/${k}/sb`:{const a=me(k,t.headers.get("Host"));return new Response(`${a}`,{status:200,headers:{"Content-Type":"application/json;charset=utf-8"}})}case`/${k}/pty`:{const a=ke(k,t.headers.get("Host"));return new Response(`${a}`,{status:200,headers:{"Content-Type":"text/plain;charset=utf-8"}})}case`/${k}/pcl`:{const a=ve(k,t.headers.get("Host"));return new Response(`${a}`,{status:200,headers:{"Content-Type":"text/plain;charset=utf-8"}})}case`/${k}/psb`:{const a=xe(k,t.headers.get("Host"));return new Response(`${a}`,{status:200,headers:{"Content-Type":"application/json;charset=utf-8"}})}default:if(te.includes(""))return new Response(JSON.stringify(t.cf,null,4),{status:200,headers:{"Content-Type":"application/json;charset=utf-8"}});const s=te[Math.floor(Math.random()*te.length)],n=new Headers(t.headers);n.set("cf-connecting-ip","1.2.3.4"),n.set("x-forwarded-for","1.2.3.4"),n.set("x-real-ip","1.2.3.4"),n.set("referer","https://www.google.com/search?q=edtunnel");const o="https://"+s+r.pathname+r.search;let d=new Request(o,{method:t.method,headers:n,body:t.body,redirect:"manual"});const v=await fetch(d,{redirect:"manual"});return[301,302].includes(v.status)?new Response(`Redirects to ${s} are not allowed.`,{status:403,statusText:"Forbidden"}):v}}else{if(F.pathname.includes("/pyip=")){const r=F.pathname.split("=")[1];if(ce(r))if(C=r,C.includes("]:")){let s=C.lastIndexOf(":");X=C.slice(s+1),C=C.slice(0,s)}else!C.includes("]:")&&!C.includes("]")?[C,X="443"]=C.split(":"):X="443"}return await le(t)}}catch(u){let m=u;return new Response(m.toString())}}};function ce(t){var e=/^[\s\S]*$/;return e.test(t)}async function le(t){const e=new WebSocketPair,[V,u]=Object.values(e);u.accept();let m="",F="";const r=(a,B)=>{console.log(`[${m}:${F}] ${a}`,B||"")},s=t.headers.get("sec-websocket-protocol")||"",n=_e(u,s,r);let o={value:null},d=null,v=!1;return n.pipeTo(new WritableStream({async write(a,B){if(v&&d)return d(a);if(o.value){const I=o.value.writable.getWriter();await I.write(a),I.releaseLock();return}const{hasError:J,message:ue,portRemote:K=443,addressRemote:Y="",rawDataIndex:M,cloudflareVersion:Q=new Uint8Array([0,0]),isUDP:Z}=await ye(a,k);if(m=Y,F=`${K}--${Math.random()} ${Z?"udp ":"tcp "} `,J)throw new Error(ue);if(Z)if(K===53)v=!0;else throw new Error("UDP proxy only enable for DNS which is port 53");const q=new Uint8Array([Q[0],0]),D=a.slice(M);if(v){const{write:I}=await ge(u,q,r);d=I,d(D);return}$e(o,Y,K,D,u,q,r)},close(){r("readableWebSocketStream is close")},abort(a){r("readableWebSocketStream is abort",JSON.stringify(a))}})).catch(a=>{r("readableWebSocketStream pipeTo error",a)}),new Response(null,{status:101,webSocket:V})}async function se(t){try{const e=await pe();return e?e.users.some(u=>u.uuid===t):!1}catch(e){return console.error("Error:",e),!1}}async function pe(){return{users:[]}}async function $e(t,e,V,u,m,F,r){async function s(d,v){/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?).){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(d)&&(d=`${atob("d3d3Lg==")}${d}${atob("LnNzbGlwLmlv")}`);const a=de({hostname:d,port:v});t.value=a,r(`connected to ${d}:${v}`);const B=a.writable.getWriter();return await B.write(u),B.releaseLock(),a}async function n(){const d=await s(C||e,X||V);d.closed.catch(v=>{console.log("retry tcpSocket closed error",v)}).finally(()=>{ee(m)}),ae(d,m,F,null,r)}const o=await s(e,V);ae(o,m,F,n,r)}function _e(t,e,V){let u=!1;return new ReadableStream({start(F){t.addEventListener("message",n=>{if(u)return;const o=n.data;F.enqueue(o)}),t.addEventListener("close",()=>{ee(t),!u&&F.close()}),t.addEventListener("error",n=>{V("webSocketServer has error"),F.error(n)});const{earlyData:r,error:s}=he(e);s?F.error(s):r&&F.enqueue(r)},pull(F){},cancel(F){u||(V(`ReadableStream was canceled, due to ${F}`),u=!0,ee(t))}})}async function ye(t,e){if(t.byteLength<24)return{hasError:!0,message:"invalid data"};const V=new Uint8Array(t.slice(0,1));let u=!1,m=!1;const F=new Uint8Array(t.slice(1,17)),r=we(F),s=e.includes(",")?e.split(","):[e],n=await se(r);if(u=s.some(Z=>n||r===Z.trim()),console.log(`checkUuidInApi: ${await se(r)}, userID: ${r}`),!u)return{hasError:!0,message:"invalid user"};const o=new Uint8Array(t.slice(17,18))[0],d=new Uint8Array(t.slice(18+o,18+o+1))[0];if(d!==1)if(d===2)m=!0;else return{hasError:!0,message:`command ${d} is not support, command 01-tcp,02-udp,03-mux`};const v=18+o+1,a=t.slice(v,v+2),B=new DataView(a).getUint16(0);let J=v+2;const K=new Uint8Array(t.slice(J,J+1))[0];let Y=0,M=J+1,Q="";switch(K){case 1:Y=4,Q=new Uint8Array(t.slice(M,M+Y)).join(".");break;case 2:Y=new Uint8Array(t.slice(M,M+1))[0],M+=1,Q=new TextDecoder().decode(t.slice(M,M+Y));break;case 3:Y=16;const Z=new DataView(t.slice(M,M+Y)),q=[];for(let D=0;D<8;D++)q.push(Z.getUint16(D*2).toString(16));Q=q.join(":");break;default:return{hasError:!0,message:`invild  addressType is ${K}`}}return Q?{hasError:!1,addressRemote:Q,addressType:K,portRemote:B,rawDataIndex:M+Y,cloudflareVersion:V,isUDP:m}:{hasError:!0,message:`addressValue is empty, addressType is ${K}`}}async function ae(t,e,V,u,m){let F=0,r=[],s=V,n=!1;await t.readable.pipeTo(new WritableStream({start(){},async write(o,d){n=!0,e.readyState!==re&&d.error("webSocket.readyState is not open, maybe close"),s?(e.send(await new Blob([s,o]).arrayBuffer()),s=null):e.send(o)},close(){m(`remoteConnection!.readable is close with hasIncomingData is ${n}`)},abort(o){console.error("remoteConnection!.readable abort",o)}})).catch(o=>{console.error("remoteSocketToWS has exception ",o.stack||o),ee(e)}),n===!1&&u&&(m("retry"),u())}function he(t){if(!t)return{error:null};try{t=t.replace(/-/g,"+").replace(/_/g,"/");const e=atob(t);return{earlyData:Uint8Array.from(e,u=>u.charCodeAt(0)).buffer,error:null}}catch(e){return{error:e}}}function oe(t){return/^[0-9a-f]{8}-[0-9a-f]{4}-[4][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(t)}const re=1,be=2;function ee(t){try{(t.readyState===re||t.readyState===be)&&t.close()}catch(e){console.error("safeCloseWebSocket error",e)}}const x=[];for(let t=0;t<256;++t)x.push((t+256).toString(16).slice(1));function fe(t,e=0){return(x[t[e+0]]+x[t[e+1]]+x[t[e+2]]+x[t[e+3]]+"-"+x[t[e+4]]+x[t[e+5]]+"-"+x[t[e+6]]+x[t[e+7]]+"-"+x[t[e+8]]+x[t[e+9]]+"-"+x[t[e+10]]+x[t[e+11]]+x[t[e+12]]+x[t[e+13]]+x[t[e+14]]+x[t[e+15]]).toLowerCase()}function we(t,e=0){const V=fe(t,e);if(!oe(V))throw TypeError("Stringified UUID is invalid");return V}async function ge(t,e,V){let u=!1;const m=new TransformStream({start(r){},transform(r,s){for(let n=0;n<r.byteLength;){const o=r.slice(n,n+2),d=new DataView(o).getUint16(0),v=new Uint8Array(r.slice(n+2,n+2+d));n=n+2+d,s.enqueue(v)}},flush(r){}});m.readable.pipeTo(new WritableStream({async write(r){const n=await(await fetch(ie,{method:"POST",headers:{"content-type":"application/dns-message"},body:r})).arrayBuffer(),o=n.byteLength,d=new Uint8Array([o>>8&255,o&255]);t.readyState===re&&(V(`doh success and dns message length is ${o}`),u?t.send(await new Blob([d,n]).arrayBuffer()):(t.send(await new Blob([e,d,n]).arrayBuffer()),u=!0))}})).catch(r=>{V("dns udp has error"+r)});const F=m.writable.getWriter();return{write(r){F.write(r)}}}function Fe(t,e){const V=`vless://${t}@${N}:8880?encryption=none&security=none&type=ws&host=${e}&path=%2F%3Fed%3D2560#${e}`,u=`vless://${t}@${N}:8443?encryption=none&security=tls&type=ws&host=${e}&sni=${e}&fp=random&path=%2F%3Fed%3D2560#${e}`,m=`\u752C\u54E5\u535A\u5BA2\u5730\u5740\uFF1Ahttps://ygkkk.blogspot.com
\u752C\u54E5YouTube\u9891\u9053\uFF1Ahttps://www.youtube.com/@ygkkk
\u752C\u54E5TG\u7535\u62A5\u7FA4\u7EC4\uFF1Ahttps://t.me/ygkkktg
\u752C\u54E5TG\u7535\u62A5\u9891\u9053\uFF1Ahttps://t.me/ygkkktgpd

ProxyIP\u5168\u5C40\u8FD0\u884C\u4E2D\uFF1A${C}:${X}`,F=`https://${e}/${t}/ty`,r=`https://${e}/${t}/cl`,s=`https://${e}/${t}/sb`,n=`https://${e}/${t}/pty`,o=`https://${e}/${t}/pcl`,d=`https://${e}/${t}/psb`,v=btoa(`vless://${t}@${A}:${U}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V1_${A}_${U}
vless://${t}@${T}:${E}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V2_${T}_${E}
vless://${t}@${S}:${L}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V3_${S}_${L}
vless://${t}@${P}:${W}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V4_${P}_${W}
vless://${t}@${H}:${j}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V5_${H}_${j}
vless://${t}@${R}:${O}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V6_${R}_${O}
vless://${t}@${z}:${G}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V7_${z}_${G}
vless://${t}@${i}:${y}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V8_${i}_${y}
vless://${t}@${c}:${h}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V9_${c}_${h}
vless://${t}@${l}:${b}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V10_${l}_${b}
vless://${t}@${p}:${f}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V11_${p}_${f}
vless://${t}@${$}:${w}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V12_${$}_${w}
vless://${t}@${_}:${g}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V13_${_}_${g}`),a=btoa(`vless://${t}@${i}:${y}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V8_${i}_${y}
vless://${t}@${c}:${h}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V9_${c}_${h}
vless://${t}@${l}:${b}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V10_${l}_${b}
vless://${t}@${p}:${f}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V11_${p}_${f}
vless://${t}@${$}:${w}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V12_${$}_${w}
vless://${t}@${_}:${g}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V13_${_}_${g}`),B=m.replace(/\n/g,"<br>"),J=`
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
${J}
<body>
<div class="container">
    <div class="row">
        <div class="col-md-12">
            <h1>Cloudflare-workers/pages-vless\u4EE3\u7406\u811A\u672C V25.5.4</h1>
	    <hr>
            <p>${B}</p>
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
						<td class="limited-width">${V}</td>
						<td><button class="btn btn-primary" onclick="copyToClipboard('${V}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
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
							<td><button class="btn btn-primary" onclick="copyToClipboard('${v}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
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
							<td class="limited-width">${F}</td>	
							<td><button class="btn btn-primary" onclick="copyToClipboard('${F}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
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
${J}
<body>
<div class="container">
    <div class="row">
        <div class="col-md-12">
            <h1>Cloudflare-workers/pages-vless\u4EE3\u7406\u811A\u672C V25.5.4</h1>
			<hr>
            <p>${B}</p>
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
							<td><button class="btn btn-primary" onclick="copyToClipboard('${a}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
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
							<td class="limited-width">${n}</td>	
							<td><button class="btn btn-primary" onclick="copyToClipboard('${n}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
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
								<td class="limited-width">${o}</td>	
								<td><button class="btn btn-primary" onclick="copyToClipboard('${o}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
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
							<td class="limited-width">${d}</td>	
							<td><button class="btn btn-primary" onclick="copyToClipboard('${d}')">\u70B9\u51FB\u590D\u5236\u94FE\u63A5</button></td>
						</tr>
					</tbody>
				</table>
				<br>
				<br>
        </div>
    </div>
</div>
</body>
`}function Ce(t,e){return`${btoa(`vless://${t}@${A}:${U}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V1_${A}_${U}
vless://${t}@${T}:${E}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V2_${T}_${E}
vless://${t}@${S}:${L}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V3_${S}_${L}
vless://${t}@${P}:${W}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V4_${P}_${W}
vless://${t}@${H}:${j}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V5_${H}_${j}
vless://${t}@${R}:${O}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V6_${R}_${O}
vless://${t}@${z}:${G}?encryption=none&security=none&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V7_${z}_${G}
vless://${t}@${i}:${y}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V8_${i}_${y}
vless://${t}@${c}:${h}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V9_${c}_${h}
vless://${t}@${l}:${b}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V10_${l}_${b}
vless://${t}@${p}:${f}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V11_${p}_${f}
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
- name: CF_V1_${A}_${U}
  type: vless
  server: ${A.replace(/[\[\]]/g,"")}
  port: ${U}
  uuid: ${t}
  udp: false
  tls: false
  network: ws
  ws-opts:
    path: "/?ed=2560"
    headers:
      Host: ${e}

- name: CF_V2_${T}_${E}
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

- name: CF_V3_${S}_${L}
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

- name: CF_V4_${P}_${W}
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

- name: CF_V5_${H}_${j}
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

- name: CF_V6_${R}_${O}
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

- name: CF_V7_${z}_${G}
  type: vless
  server: ${z.replace(/[\[\]]/g,"")}
  port: ${G}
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

- name: CF_V10_${l}_${b}
  type: vless
  server: ${l.replace(/[\[\]]/g,"")}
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

- name: CF_V11_${p}_${f}
  type: vless
  server: ${p.replace(/[\[\]]/g,"")}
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
    - CF_V1_${A}_${U}
    - CF_V2_${T}_${E}
    - CF_V3_${S}_${L}
    - CF_V4_${P}_${W}
    - CF_V5_${H}_${j}
    - CF_V6_${R}_${O}
    - CF_V7_${z}_${G}
    - CF_V8_${i}_${y}
    - CF_V9_${c}_${h}
    - CF_V10_${l}_${b}
    - CF_V11_${p}_${f}
    - CF_V12_${$}_${w}
    - CF_V13_${_}_${g}

- name: \u81EA\u52A8\u9009\u62E9
  type: url-test
  url: http://www.gstatic.com/generate_204
  interval: 300
  tolerance: 50
  proxies:
    - CF_V1_${A}_${U}
    - CF_V2_${T}_${E}
    - CF_V3_${S}_${L}
    - CF_V4_${P}_${W}
    - CF_V5_${H}_${j}
    - CF_V6_${R}_${O}
    - CF_V7_${z}_${G}
    - CF_V8_${i}_${y}
    - CF_V9_${c}_${h}
    - CF_V10_${l}_${b}
    - CF_V11_${p}_${f}
    - CF_V12_${$}_${w}
    - CF_V13_${_}_${g}

- name: \u{1F30D}\u9009\u62E9\u4EE3\u7406
  type: select
  proxies:
    - \u8D1F\u8F7D\u5747\u8861
    - \u81EA\u52A8\u9009\u62E9
    - DIRECT
    - CF_V1_${A}_${U}
    - CF_V2_${T}_${E}
    - CF_V3_${S}_${L}
    - CF_V4_${P}_${W}
    - CF_V5_${H}_${j}
    - CF_V6_${R}_${O}
    - CF_V7_${z}_${G}
    - CF_V8_${i}_${y}
    - CF_V9_${c}_${h}
    - CF_V10_${l}_${b}
    - CF_V11_${p}_${f}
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
			"CF_V1_${A}_${U}",
			"CF_V2_${T}_${E}",
			"CF_V3_${S}_${L}",
			"CF_V4_${P}_${W}",
			"CF_V5_${H}_${j}",
			"CF_V6_${R}_${O}",
			"CF_V7_${z}_${G}",
			"CF_V8_${i}_${y}",
			"CF_V9_${c}_${h}",
			"CF_V10_${l}_${b}",
			"CF_V11_${p}_${f}",
			"CF_V12_${$}_${w}",
			"CF_V13_${_}_${g}"
		  ]
		},
		{
		  "server": "${A}",
		  "server_port": ${U},
		  "tag": "CF_V1_${A}_${U}",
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
		  "server": "${T}",
		  "server_port": ${E},
		  "tag": "CF_V2_${T}_${E}",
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
		  "tag": "CF_V3_${S}_${L}",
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
		  "tag": "CF_V4_${P}_${W}",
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
		  "tag": "CF_V5_${H}_${j}",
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
		  "tag": "CF_V6_${R}_${O}",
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
		  "tag": "CF_V7_${z}_${G}",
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
		  "server_port": ${b},
		  "tag": "CF_V10_${l}_${b}",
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
		  "server_port": ${f},
		  "tag": "CF_V11_${p}_${f}",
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
			"CF_V1_${A}_${U}",
			"CF_V2_${T}_${E}",
			"CF_V3_${S}_${L}",
			"CF_V4_${P}_${W}",
			"CF_V5_${H}_${j}",
			"CF_V6_${R}_${O}",
			"CF_V7_${z}_${G}",
			"CF_V8_${i}_${y}",
			"CF_V9_${c}_${h}",
			"CF_V10_${l}_${b}",
			"CF_V11_${p}_${f}",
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
vless://${t}@${l}:${b}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V10_${l}_${b}
vless://${t}@${p}:${f}?encryption=none&security=tls&sni=${e}&fp=randomized&type=ws&host=${e}&path=%2F%3Fed%3D2560#CF_V11_${p}_${f}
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

- name: CF_V10_${l}_${b}
  type: vless
  server: ${l.replace(/[\[\]]/g,"")}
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

- name: CF_V11_${p}_${f}
  type: vless
  server: ${p.replace(/[\[\]]/g,"")}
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
    - CF_V10_${l}_${b}
    - CF_V11_${p}_${f}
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
    - CF_V10_${l}_${b}
    - CF_V11_${p}_${f}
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
    - CF_V10_${l}_${b}
    - CF_V11_${p}_${f}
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
				"CF_V10_${l}_${b}",
				"CF_V11_${p}_${f}",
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
			  "server_port": ${b},
			  "tag": "CF_V10_${l}_${b}",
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
			  "server_port": ${f},
			  "tag": "CF_V11_${p}_${f}",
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
				"CF_V10_${l}_${b}",
				"CF_V11_${p}_${f}",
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
