import{a as D}from"./chunk-MNYXWZ5M.mjs";import{a as A}from"./chunk-6CXTM2FZ.mjs";import"./chunk-URSVBKCC.mjs";import"./chunk-UOZ3NFFA.mjs";import"./chunk-DCCSPEC7.mjs";import{a as T}from"./chunk-YERHFOVV.mjs";import{l as x}from"./chunk-LKJ3UPS2.mjs";import"./chunk-J3TAIPYL.mjs";import{B as y,M as C,Q as B,R as P,S,T as W,U as v,V as z,W as F,c as u,t as w}from"./chunk-M6AKYSWM.mjs";import"./chunk-WQKQBTIA.mjs";import"./chunk-UFKPVDU7.mjs";import"./chunk-X22IXBAB.mjs";import"./chunk-ZMG6VFC4.mjs";import"./chunk-JSEGGQS3.mjs";import"./chunk-ZRWQ3H55.mjs";import{a as i}from"./chunk-TAERBNXV.mjs";var E={packet:[]},$=structuredClone(E),H=w.packet,L=i(()=>{let t=x({...H,...y().packet});return t.showBits&&(t.paddingY+=10),t},"getConfig"),M=i(()=>$.packet,"getPacket"),I=i(t=>{t.length>0&&$.packet.push(t)},"pushWord"),N=i(()=>{B(),$=structuredClone(E)},"clear"),h={pushWord:I,getPacket:M,getConfig:L,clear:N,setAccTitle:P,getAccTitle:S,setDiagramTitle:z,getDiagramTitle:F,getAccDescription:v,setAccDescription:W},U=1e4,V=i(t=>{D(t,h);let e=-1,o=[],s=1,{bitsPerRow:n}=h.getConfig();for(let{start:a,end:r,label:p}of t.blocks){if(r&&r<a)throw new Error(`Packet block ${a} - ${r} is invalid. End must be greater than start.`);if(a!==e+1)throw new Error(`Packet block ${a} - ${r??a} is not contiguous. It should start from ${e+1}.`);for(e=r??a,u.debug(`Packet block ${a} - ${e} with label ${p}`);o.length<=n+1&&h.getPacket().length<U;){let[m,d]=X({start:a,end:r,label:p},s,n);if(o.push(m),m.end+1===s*n&&(h.pushWord(o),o=[],s++),!d)break;({start:a,end:r,label:p}=d)}}h.pushWord(o)},"populate"),X=i((t,e,o)=>{if(t.end===void 0&&(t.end=t.start),t.start>t.end)throw new Error(`Block start ${t.start} is greater than block end ${t.end}.`);return t.end+1<=e*o?[t,void 0]:[{start:t.start,end:e*o-1,label:t.label},{start:e*o,end:t.end,label:t.label}]},"getNextFittingBlock"),j={parse:i(async t=>{let e=await A("packet",t);u.debug(e),V(e)},"parse")},q=i((t,e,o,s)=>{let n=s.db,a=n.getConfig(),{rowHeight:r,paddingY:p,bitWidth:m,bitsPerRow:d}=a,f=n.getPacket(),l=n.getDiagramTitle(),k=r+p,c=k*(f.length+1)-(l?0:r),b=m*d+2,g=T(e);g.attr("viewbox",`0 0 ${b} ${c}`),C(g,c,b,a.useMaxWidth);for(let[R,Y]of f.entries())G(g,Y,R,a);g.append("text").text(l).attr("x",b/2).attr("y",c-k/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),G=i((t,e,o,{rowHeight:s,paddingX:n,paddingY:a,bitWidth:r,bitsPerRow:p,showBits:m})=>{let d=t.append("g"),f=o*(s+a)+a;for(let l of e){let k=l.start%p*r+1,c=(l.end-l.start+1)*r-n;if(d.append("rect").attr("x",k).attr("y",f).attr("width",c).attr("height",s).attr("class","packetBlock"),d.append("text").attr("x",k+c/2).attr("y",f+s/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(l.label),!m)continue;let b=l.end===l.start,g=f-2;d.append("text").attr("x",k+(b?c/2:0)).attr("y",g).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",b?"middle":"start").text(l.start),b||d.append("text").attr("x",k+c).attr("y",g).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(l.end)}},"drawWord"),K={draw:q},O={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},Q=i(({packet:t}={})=>{let e=x(O,t);return`
	.packetByte {
		font-size: ${e.byteFontSize};
	}
	.packetByte.start {
		fill: ${e.startByteColor};
	}
	.packetByte.end {
		fill: ${e.endByteColor};
	}
	.packetLabel {
		fill: ${e.labelColor};
		font-size: ${e.labelFontSize};
	}
	.packetTitle {
		fill: ${e.titleColor};
		font-size: ${e.titleFontSize};
	}
	.packetBlock {
		stroke: ${e.blockStrokeColor};
		stroke-width: ${e.blockStrokeWidth};
		fill: ${e.blockFillColor};
	}
	`},"styles"),bt={parser:j,db:h,renderer:K,styles:Q};export{bt as diagram};
