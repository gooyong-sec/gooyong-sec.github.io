import{a as I}from"./chunk-MNYXWZ5M.mjs";import{a as J}from"./chunk-6CXTM2FZ.mjs";import"./chunk-URSVBKCC.mjs";import"./chunk-UOZ3NFFA.mjs";import"./chunk-DCCSPEC7.mjs";import{a as q}from"./chunk-YERHFOVV.mjs";import{k as G,l as H}from"./chunk-LKJ3UPS2.mjs";import"./chunk-J3TAIPYL.mjs";import{Ba as D,Ea as j,M as W,Q as B,R as P,S as E,T as L,U as V,V as N,W as Q,X as U,c as u,ia as X,t as F}from"./chunk-M6AKYSWM.mjs";import"./chunk-WQKQBTIA.mjs";import"./chunk-UFKPVDU7.mjs";import"./chunk-X22IXBAB.mjs";import"./chunk-ZMG6VFC4.mjs";import"./chunk-JSEGGQS3.mjs";import"./chunk-ZRWQ3H55.mjs";import{a as r}from"./chunk-TAERBNXV.mjs";var K=F.pie,T={sections:new Map,showData:!1,config:K},h=T.sections,v=T.showData,le=structuredClone(K),oe=r(()=>structuredClone(le),"getConfig"),se=r(()=>{h=new Map,v=T.showData,B()},"clear"),pe=r(({label:e,value:t})=>{h.has(e)||(h.set(e,t),u.debug(`added new section: ${e}, with value: ${t}`))},"addSection"),ne=r(()=>h,"getSections"),de=r(e=>{v=e},"setShowData"),ce=r(()=>v,"getShowData"),Y={getConfig:oe,clear:se,setDiagramTitle:N,getDiagramTitle:Q,setAccTitle:P,getAccTitle:E,setAccDescription:L,getAccDescription:V,addSection:pe,getSections:ne,setShowData:de,getShowData:ce},me=r((e,t)=>{I(e,t),t.setShowData(e.showData),e.sections.map(t.addSection)},"populateDb"),ge={parse:r(async e=>{let t=await J("pie",e);u.debug(t),me(t,Y)},"parse")},fe=r(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,"getStyles"),ue=fe,he=r(e=>{let t=[...e.entries()].map(l=>({label:l[0],value:l[1]})).sort((l,x)=>x.value-l.value);return j().value(l=>l.value)(t)},"createPieArcs"),xe=r((e,t,l,x)=>{u.debug(`rendering pie chart
`+e);let d=x.db,C=U(),b=H(d.getConfig(),C.pie),k=40,o=18,c=4,s=450,S=s,w=q(t),p=w.append("g");p.attr("transform","translate("+S/2+","+s/2+")");let{themeVariables:a}=C,[A]=G(a.pieOuterStrokeWidth);A??=2;let z=b.textPosition,m=Math.min(S,s)/2-k,Z=D().innerRadius(0).outerRadius(m),_=D().innerRadius(m*z).outerRadius(m*z);p.append("circle").attr("cx",0).attr("cy",0).attr("r",m+A/2).attr("class","pieOuterCircle");let M=d.getSections(),y=he(M),ee=[a.pie1,a.pie2,a.pie3,a.pie4,a.pie5,a.pie6,a.pie7,a.pie8,a.pie9,a.pie10,a.pie11,a.pie12],n=X(ee);p.selectAll("mySlices").data(y).enter().append("path").attr("d",Z).attr("fill",i=>n(i.data.label)).attr("class","pieCircle");let O=0;M.forEach(i=>{O+=i}),p.selectAll("mySlices").data(y).enter().append("text").text(i=>(i.data.value/O*100).toFixed(0)+"%").attr("transform",i=>"translate("+_.centroid(i)+")").style("text-anchor","middle").attr("class","slice"),p.append("text").text(d.getDiagramTitle()).attr("x",0).attr("y",-(s-50)/2).attr("class","pieTitleText");let $=p.selectAll(".legend").data(n.domain()).enter().append("g").attr("class","legend").attr("transform",(i,g)=>{let f=o+c,ae=f*n.domain().length/2,ie=12*o,re=g*f-ae;return"translate("+ie+","+re+")"});$.append("rect").attr("width",o).attr("height",o).style("fill",n).style("stroke",n),$.data(y).append("text").attr("x",o+c).attr("y",o-c).text(i=>{let{label:g,value:f}=i.data;return d.getShowData()?`${g} [${f}]`:g});let te=Math.max(...$.selectAll("text").nodes().map(i=>i?.getBoundingClientRect().width??0)),R=S+k+o+c+te;w.attr("viewBox",`0 0 ${R} ${s}`),W(w,s,R,b.useMaxWidth)},"draw"),Se={draw:xe},Be={parser:ge,db:Y,renderer:Se,styles:ue};export{Be as diagram};
