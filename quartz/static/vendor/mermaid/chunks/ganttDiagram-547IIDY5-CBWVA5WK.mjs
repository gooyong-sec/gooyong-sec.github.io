import{m as xe}from"./chunk-LKJ3UPS2.mjs";import{a as ve}from"./chunk-J3TAIPYL.mjs";import{L as Qt,M as Vt,Q as te,R as ee,S as ie,T as se,U as ae,V as re,W as ne,X as it,a as Ct,c as yt,ca as oe,da as le,ea as ce,fa as de,ga as kt,ha as ue,ja as he,ka as Et,la as Mt,ma as At,na as Yt,oa as Lt,pa as fe,qa as ye,ra as ke,sa as me,ta as pe,ua as ge,va as be,wa as It,xa as Ft,ya as Te}from"./chunk-M6AKYSWM.mjs";import"./chunk-ZRWQ3H55.mjs";import{a as l,b as xt,e as et}from"./chunk-TAERBNXV.mjs";var Ie=xt((e,i)=>{"use strict";(function(s,a){typeof e=="object"&&typeof i<"u"?i.exports=a():typeof define=="function"&&define.amd?define(a):(s=typeof globalThis<"u"?globalThis:s||self).dayjs_plugin_isoWeek=a()})(e,function(){"use strict";var s="day";return function(a,n,u){var y=l(function(S){return S.add(4-S.isoWeekday(),s)},"a"),D=n.prototype;D.isoWeekYear=function(){return y(this).year()},D.isoWeek=function(S){if(!this.$utils().u(S))return this.add(7*(S-this.isoWeek()),s);var x,E,F,j,z=y(this),C=(x=this.isoWeekYear(),E=this.$u,F=(E?u.utc:u)().year(x).startOf("year"),j=4-F.isoWeekday(),F.isoWeekday()>4&&(j+=7),F.add(j,s));return z.diff(C,"week")+1},D.isoWeekday=function(S){return this.$utils().u(S)?this.day()||7:this.day(this.day()%7?S:S-7)};var L=D.startOf;D.startOf=function(S,x){var E=this.$utils(),F=!!E.u(x)||x;return E.p(S)==="isoweek"?F?this.date(this.date()-(this.isoWeekday()-1)).startOf("day"):this.date(this.date()-1-(this.isoWeekday()-1)+7).endOf("day"):L.bind(this)(S,x)}}})}),Fe=xt((e,i)=>{"use strict";(function(s,a){typeof e=="object"&&typeof i<"u"?i.exports=a():typeof define=="function"&&define.amd?define(a):(s=typeof globalThis<"u"?globalThis:s||self).dayjs_plugin_customParseFormat=a()})(e,function(){"use strict";var s={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},a=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,n=/\d/,u=/\d\d/,y=/\d\d?/,D=/\d*[^-_:/,()\s\d]+/,L={},S=l(function(g){return(g=+g)+(g>68?1900:2e3)},"a"),x=l(function(g){return function($){this[g]=+$}},"f"),E=[/[+-]\d\d:?(\d\d)?|Z/,function(g){(this.zone||(this.zone={})).offset=(function($){if(!$||$==="Z")return 0;var M=$.match(/([+-]|\d\d)/g),Y=60*M[1]+(+M[2]||0);return Y===0?0:M[0]==="+"?-Y:Y})(g)}],F=l(function(g){var $=L[g];return $&&($.indexOf?$:$.s.concat($.f))},"u"),j=l(function(g,$){var M,Y=L.meridiem;if(Y){for(var G=1;G<=24;G+=1)if(g.indexOf(Y(G,0,$))>-1){M=G>12;break}}else M=g===($?"pm":"PM");return M},"d"),z={A:[D,function(g){this.afternoon=j(g,!1)}],a:[D,function(g){this.afternoon=j(g,!0)}],Q:[n,function(g){this.month=3*(g-1)+1}],S:[n,function(g){this.milliseconds=100*+g}],SS:[u,function(g){this.milliseconds=10*+g}],SSS:[/\d{3}/,function(g){this.milliseconds=+g}],s:[y,x("seconds")],ss:[y,x("seconds")],m:[y,x("minutes")],mm:[y,x("minutes")],H:[y,x("hours")],h:[y,x("hours")],HH:[y,x("hours")],hh:[y,x("hours")],D:[y,x("day")],DD:[u,x("day")],Do:[D,function(g){var $=L.ordinal,M=g.match(/\d+/);if(this.day=M[0],$)for(var Y=1;Y<=31;Y+=1)$(Y).replace(/\[|\]/g,"")===g&&(this.day=Y)}],w:[y,x("week")],ww:[u,x("week")],M:[y,x("month")],MM:[u,x("month")],MMM:[D,function(g){var $=F("months"),M=(F("monthsShort")||$.map(function(Y){return Y.slice(0,3)})).indexOf(g)+1;if(M<1)throw new Error;this.month=M%12||M}],MMMM:[D,function(g){var $=F("months").indexOf(g)+1;if($<1)throw new Error;this.month=$%12||$}],Y:[/[+-]?\d+/,x("year")],YY:[u,function(g){this.year=S(g)}],YYYY:[/\d{4}/,x("year")],Z:E,ZZ:E};function C(g){var $,M;$=g,M=L&&L.formats;for(var Y=(g=$.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,function(b,T,h){var m=h&&h.toUpperCase();return T||M[h]||s[h]||M[m].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,function(r,d,c){return d||c.slice(1)})})).match(a),G=Y.length,N=0;N<G;N+=1){var R=Y[N],U=z[R],k=U&&U[0],v=U&&U[1];Y[N]=v?{regex:k,parser:v}:R.replace(/^\[|\]$/g,"")}return function(b){for(var T={},h=0,m=0;h<G;h+=1){var r=Y[h];if(typeof r=="string")m+=r.length;else{var d=r.regex,c=r.parser,p=b.slice(m),t=d.exec(p)[0];c.call(T,t),b=b.replace(t,"")}}return(function(f){var o=f.afternoon;if(o!==void 0){var _=f.hours;o?_<12&&(f.hours+=12):_===12&&(f.hours=0),delete f.afternoon}})(T),T}}return l(C,"l"),function(g,$,M){M.p.customParseFormat=!0,g&&g.parseTwoDigitYear&&(S=g.parseTwoDigitYear);var Y=$.prototype,G=Y.parse;Y.parse=function(N){var R=N.date,U=N.utc,k=N.args;this.$u=U;var v=k[1];if(typeof v=="string"){var b=k[2]===!0,T=k[3]===!0,h=b||T,m=k[2];T&&(m=k[2]),L=this.$locale(),!b&&m&&(L=M.Ls[m]),this.$d=(function(p,t,f,o){try{if(["x","X"].indexOf(t)>-1)return new Date((t==="X"?1e3:1)*p);var _=C(t)(p),w=_.year,A=_.month,I=_.day,at=_.hours,ut=_.minutes,W=_.seconds,K=_.milliseconds,rt=_.zone,nt=_.week,ht=new Date,ft=I||(w||A?1:ht.getDate()),ot=w||ht.getFullYear(),O=0;w&&!A||(O=A>0?A-1:ht.getMonth());var V,H=at||0,B=ut||0,bt=W||0,tt=K||0;return rt?new Date(Date.UTC(ot,O,ft,H,B,bt,tt+60*rt.offset*1e3)):f?new Date(Date.UTC(ot,O,ft,H,B,bt,tt)):(V=new Date(ot,O,ft,H,B,bt,tt),nt&&(V=o(V).week(nt).toDate()),V)}catch{return new Date("")}})(R,v,U,M),this.init(),m&&m!==!0&&(this.$L=this.locale(m).$L),h&&R!=this.format(v)&&(this.$d=new Date("")),L={}}else if(v instanceof Array)for(var r=v.length,d=1;d<=r;d+=1){k[1]=v[d-1];var c=M.apply(this,k);if(c.isValid()){this.$d=c.$d,this.$L=c.$L,this.init();break}d===r&&(this.$d=new Date(""))}else G.call(this,N)}}})}),We=xt((e,i)=>{"use strict";(function(s,a){typeof e=="object"&&typeof i<"u"?i.exports=a():typeof define=="function"&&define.amd?define(a):(s=typeof globalThis<"u"?globalThis:s||self).dayjs_plugin_advancedFormat=a()})(e,function(){"use strict";return function(s,a){var n=a.prototype,u=n.format;n.format=function(y){var D=this,L=this.$locale();if(!this.isValid())return u.bind(this)(y);var S=this.$utils(),x=(y||"YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,function(E){switch(E){case"Q":return Math.ceil((D.$M+1)/3);case"Do":return L.ordinal(D.$D);case"gggg":return D.weekYear();case"GGGG":return D.isoWeekYear();case"wo":return L.ordinal(D.week(),"W");case"w":case"ww":return S.s(D.week(),E==="w"?1:2,"0");case"W":case"WW":return S.s(D.isoWeek(),E==="W"?1:2,"0");case"k":case"kk":return S.s(String(D.$H===0?24:D.$H),E==="k"?1:2,"0");case"X":return Math.floor(D.$d.getTime()/1e3);case"x":return D.$d.getTime();case"z":return"["+D.offsetName()+"]";case"zzz":return"["+D.offsetName("long")+"]";default:return E}});return u.bind(this)(x)}}})}),Ot=(function(){var e=l(function(m,r,d,c){for(d=d||{},c=m.length;c--;d[m[c]]=r);return d},"o"),i=[6,8,10,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,33,35,36,38,40],s=[1,26],a=[1,27],n=[1,28],u=[1,29],y=[1,30],D=[1,31],L=[1,32],S=[1,33],x=[1,34],E=[1,9],F=[1,10],j=[1,11],z=[1,12],C=[1,13],g=[1,14],$=[1,15],M=[1,16],Y=[1,19],G=[1,20],N=[1,21],R=[1,22],U=[1,23],k=[1,25],v=[1,35],b={trace:l(function(){},"trace"),yy:{},symbols_:{error:2,start:3,gantt:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NL:10,weekday:11,weekday_monday:12,weekday_tuesday:13,weekday_wednesday:14,weekday_thursday:15,weekday_friday:16,weekday_saturday:17,weekday_sunday:18,weekend:19,weekend_friday:20,weekend_saturday:21,dateFormat:22,inclusiveEndDates:23,topAxis:24,axisFormat:25,tickInterval:26,excludes:27,includes:28,todayMarker:29,title:30,acc_title:31,acc_title_value:32,acc_descr:33,acc_descr_value:34,acc_descr_multiline_value:35,section:36,clickStatement:37,taskTxt:38,taskData:39,click:40,callbackname:41,callbackargs:42,href:43,clickStatementDebug:44,$accept:0,$end:1},terminals_:{2:"error",4:"gantt",6:"EOF",8:"SPACE",10:"NL",12:"weekday_monday",13:"weekday_tuesday",14:"weekday_wednesday",15:"weekday_thursday",16:"weekday_friday",17:"weekday_saturday",18:"weekday_sunday",20:"weekend_friday",21:"weekend_saturday",22:"dateFormat",23:"inclusiveEndDates",24:"topAxis",25:"axisFormat",26:"tickInterval",27:"excludes",28:"includes",29:"todayMarker",30:"title",31:"acc_title",32:"acc_title_value",33:"acc_descr",34:"acc_descr_value",35:"acc_descr_multiline_value",36:"section",38:"taskTxt",39:"taskData",40:"click",41:"callbackname",42:"callbackargs",43:"href"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[19,1],[19,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,1],[9,2],[37,2],[37,3],[37,3],[37,4],[37,3],[37,4],[37,2],[44,2],[44,3],[44,3],[44,4],[44,3],[44,4],[44,2]],performAction:l(function(m,r,d,c,p,t,f){var o=t.length-1;switch(p){case 1:return t[o-1];case 2:this.$=[];break;case 3:t[o-1].push(t[o]),this.$=t[o-1];break;case 4:case 5:this.$=t[o];break;case 6:case 7:this.$=[];break;case 8:c.setWeekday("monday");break;case 9:c.setWeekday("tuesday");break;case 10:c.setWeekday("wednesday");break;case 11:c.setWeekday("thursday");break;case 12:c.setWeekday("friday");break;case 13:c.setWeekday("saturday");break;case 14:c.setWeekday("sunday");break;case 15:c.setWeekend("friday");break;case 16:c.setWeekend("saturday");break;case 17:c.setDateFormat(t[o].substr(11)),this.$=t[o].substr(11);break;case 18:c.enableInclusiveEndDates(),this.$=t[o].substr(18);break;case 19:c.TopAxis(),this.$=t[o].substr(8);break;case 20:c.setAxisFormat(t[o].substr(11)),this.$=t[o].substr(11);break;case 21:c.setTickInterval(t[o].substr(13)),this.$=t[o].substr(13);break;case 22:c.setExcludes(t[o].substr(9)),this.$=t[o].substr(9);break;case 23:c.setIncludes(t[o].substr(9)),this.$=t[o].substr(9);break;case 24:c.setTodayMarker(t[o].substr(12)),this.$=t[o].substr(12);break;case 27:c.setDiagramTitle(t[o].substr(6)),this.$=t[o].substr(6);break;case 28:this.$=t[o].trim(),c.setAccTitle(this.$);break;case 29:case 30:this.$=t[o].trim(),c.setAccDescription(this.$);break;case 31:c.addSection(t[o].substr(8)),this.$=t[o].substr(8);break;case 33:c.addTask(t[o-1],t[o]),this.$="task";break;case 34:this.$=t[o-1],c.setClickEvent(t[o-1],t[o],null);break;case 35:this.$=t[o-2],c.setClickEvent(t[o-2],t[o-1],t[o]);break;case 36:this.$=t[o-2],c.setClickEvent(t[o-2],t[o-1],null),c.setLink(t[o-2],t[o]);break;case 37:this.$=t[o-3],c.setClickEvent(t[o-3],t[o-2],t[o-1]),c.setLink(t[o-3],t[o]);break;case 38:this.$=t[o-2],c.setClickEvent(t[o-2],t[o],null),c.setLink(t[o-2],t[o-1]);break;case 39:this.$=t[o-3],c.setClickEvent(t[o-3],t[o-1],t[o]),c.setLink(t[o-3],t[o-2]);break;case 40:this.$=t[o-1],c.setLink(t[o-1],t[o]);break;case 41:case 47:this.$=t[o-1]+" "+t[o];break;case 42:case 43:case 45:this.$=t[o-2]+" "+t[o-1]+" "+t[o];break;case 44:case 46:this.$=t[o-3]+" "+t[o-2]+" "+t[o-1]+" "+t[o];break}},"anonymous"),table:[{3:1,4:[1,2]},{1:[3]},e(i,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:17,12:s,13:a,14:n,15:u,16:y,17:D,18:L,19:18,20:S,21:x,22:E,23:F,24:j,25:z,26:C,27:g,28:$,29:M,30:Y,31:G,33:N,35:R,36:U,37:24,38:k,40:v},e(i,[2,7],{1:[2,1]}),e(i,[2,3]),{9:36,11:17,12:s,13:a,14:n,15:u,16:y,17:D,18:L,19:18,20:S,21:x,22:E,23:F,24:j,25:z,26:C,27:g,28:$,29:M,30:Y,31:G,33:N,35:R,36:U,37:24,38:k,40:v},e(i,[2,5]),e(i,[2,6]),e(i,[2,17]),e(i,[2,18]),e(i,[2,19]),e(i,[2,20]),e(i,[2,21]),e(i,[2,22]),e(i,[2,23]),e(i,[2,24]),e(i,[2,25]),e(i,[2,26]),e(i,[2,27]),{32:[1,37]},{34:[1,38]},e(i,[2,30]),e(i,[2,31]),e(i,[2,32]),{39:[1,39]},e(i,[2,8]),e(i,[2,9]),e(i,[2,10]),e(i,[2,11]),e(i,[2,12]),e(i,[2,13]),e(i,[2,14]),e(i,[2,15]),e(i,[2,16]),{41:[1,40],43:[1,41]},e(i,[2,4]),e(i,[2,28]),e(i,[2,29]),e(i,[2,33]),e(i,[2,34],{42:[1,42],43:[1,43]}),e(i,[2,40],{41:[1,44]}),e(i,[2,35],{43:[1,45]}),e(i,[2,36]),e(i,[2,38],{42:[1,46]}),e(i,[2,37]),e(i,[2,39])],defaultActions:{},parseError:l(function(m,r){if(r.recoverable)this.trace(m);else{var d=new Error(m);throw d.hash=r,d}},"parseError"),parse:l(function(m){var r=this,d=[0],c=[],p=[null],t=[],f=this.table,o="",_=0,w=0,A=0,I=2,at=1,ut=t.slice.call(arguments,1),W=Object.create(this.lexer),K={yy:{}};for(var rt in this.yy)Object.prototype.hasOwnProperty.call(this.yy,rt)&&(K.yy[rt]=this.yy[rt]);W.setInput(m,K.yy),K.yy.lexer=W,K.yy.parser=this,typeof W.yylloc>"u"&&(W.yylloc={});var nt=W.yylloc;t.push(nt);var ht=W.options&&W.options.ranges;typeof K.yy.parseError=="function"?this.parseError=K.yy.parseError:this.parseError=Object.getPrototypeOf(this).parseError;function ft(q){d.length=d.length-2*q,p.length=p.length-q,t.length=t.length-q}l(ft,"popStack");function ot(){var q;return q=c.pop()||W.lex()||at,typeof q!="number"&&(q instanceof Array&&(c=q,q=c.pop()),q=r.symbols_[q]||q),q}l(ot,"lex");for(var O,V,H,B,bt,tt,lt={},Tt,J,Jt,vt;;){if(H=d[d.length-1],this.defaultActions[H]?B=this.defaultActions[H]:((O===null||typeof O>"u")&&(O=ot()),B=f[H]&&f[H][O]),typeof B>"u"||!B.length||!B[0]){var $t="";vt=[];for(Tt in f[H])this.terminals_[Tt]&&Tt>I&&vt.push("'"+this.terminals_[Tt]+"'");W.showPosition?$t="Parse error on line "+(_+1)+`:
`+W.showPosition()+`
Expecting `+vt.join(", ")+", got '"+(this.terminals_[O]||O)+"'":$t="Parse error on line "+(_+1)+": Unexpected "+(O==at?"end of input":"'"+(this.terminals_[O]||O)+"'"),this.parseError($t,{text:W.match,token:this.terminals_[O]||O,line:W.yylineno,loc:nt,expected:vt})}if(B[0]instanceof Array&&B.length>1)throw new Error("Parse Error: multiple actions possible at state: "+H+", token: "+O);switch(B[0]){case 1:d.push(O),p.push(W.yytext),t.push(W.yylloc),d.push(B[1]),O=null,V?(O=V,V=null):(w=W.yyleng,o=W.yytext,_=W.yylineno,nt=W.yylloc,A>0&&A--);break;case 2:if(J=this.productions_[B[1]][1],lt.$=p[p.length-J],lt._$={first_line:t[t.length-(J||1)].first_line,last_line:t[t.length-1].last_line,first_column:t[t.length-(J||1)].first_column,last_column:t[t.length-1].last_column},ht&&(lt._$.range=[t[t.length-(J||1)].range[0],t[t.length-1].range[1]]),tt=this.performAction.apply(lt,[o,w,_,K.yy,B[1],p,t].concat(ut)),typeof tt<"u")return tt;J&&(d=d.slice(0,-1*J*2),p=p.slice(0,-1*J),t=t.slice(0,-1*J)),d.push(this.productions_[B[1]][0]),p.push(lt.$),t.push(lt._$),Jt=f[d[d.length-2]][d[d.length-1]],d.push(Jt);break;case 3:return!0}}return!0},"parse")},T=(function(){var m={EOF:1,parseError:l(function(r,d){if(this.yy.parser)this.yy.parser.parseError(r,d);else throw new Error(r)},"parseError"),setInput:l(function(r,d){return this.yy=d||this.yy||{},this._input=r,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},"setInput"),input:l(function(){var r=this._input[0];this.yytext+=r,this.yyleng++,this.offset++,this.match+=r,this.matched+=r;var d=r.match(/(?:\r\n?|\n).*/g);return d?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),r},"input"),unput:l(function(r){var d=r.length,c=r.split(/(?:\r\n?|\n)/g);this._input=r+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-d),this.offset-=d;var p=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),c.length-1&&(this.yylineno-=c.length-1);var t=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:c?(c.length===p.length?this.yylloc.first_column:0)+p[p.length-c.length].length-c[0].length:this.yylloc.first_column-d},this.options.ranges&&(this.yylloc.range=[t[0],t[0]+this.yyleng-d]),this.yyleng=this.yytext.length,this},"unput"),more:l(function(){return this._more=!0,this},"more"),reject:l(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:l(function(r){this.unput(this.match.slice(r))},"less"),pastInput:l(function(){var r=this.matched.substr(0,this.matched.length-this.match.length);return(r.length>20?"...":"")+r.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:l(function(){var r=this.match;return r.length<20&&(r+=this._input.substr(0,20-r.length)),(r.substr(0,20)+(r.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:l(function(){var r=this.pastInput(),d=new Array(r.length+1).join("-");return r+this.upcomingInput()+`
`+d+"^"},"showPosition"),test_match:l(function(r,d){var c,p,t;if(this.options.backtrack_lexer&&(t={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges&&(t.yylloc.range=this.yylloc.range.slice(0))),p=r[0].match(/(?:\r\n?|\n).*/g),p&&(this.yylineno+=p.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:p?p[p.length-1].length-p[p.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+r[0].length},this.yytext+=r[0],this.match+=r[0],this.matches=r,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._backtrack=!1,this._input=this._input.slice(r[0].length),this.matched+=r[0],c=this.performAction.call(this,this.yy,this,d,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),c)return c;if(this._backtrack){for(var f in t)this[f]=t[f];return!1}return!1},"test_match"),next:l(function(){if(this.done)return this.EOF;this._input||(this.done=!0);var r,d,c,p;this._more||(this.yytext="",this.match="");for(var t=this._currentRules(),f=0;f<t.length;f++)if(c=this._input.match(this.rules[t[f]]),c&&(!d||c[0].length>d[0].length)){if(d=c,p=f,this.options.backtrack_lexer){if(r=this.test_match(c,t[f]),r!==!1)return r;if(this._backtrack){d=!1;continue}else return!1}else if(!this.options.flex)break}return d?(r=this.test_match(d,t[p]),r!==!1?r:!1):this._input===""?this.EOF:this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:l(function(){var r=this.next();return r||this.lex()},"lex"),begin:l(function(r){this.conditionStack.push(r)},"begin"),popState:l(function(){var r=this.conditionStack.length-1;return r>0?this.conditionStack.pop():this.conditionStack[0]},"popState"),_currentRules:l(function(){return this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1]?this.conditions[this.conditionStack[this.conditionStack.length-1]].rules:this.conditions.INITIAL.rules},"_currentRules"),topState:l(function(r){return r=this.conditionStack.length-1-Math.abs(r||0),r>=0?this.conditionStack[r]:"INITIAL"},"topState"),pushState:l(function(r){this.begin(r)},"pushState"),stateStackSize:l(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:l(function(r,d,c,p){var t=p;switch(c){case 0:return this.begin("open_directive"),"open_directive";case 1:return this.begin("acc_title"),31;case 2:return this.popState(),"acc_title_value";case 3:return this.begin("acc_descr"),33;case 4:return this.popState(),"acc_descr_value";case 5:this.begin("acc_descr_multiline");break;case 6:this.popState();break;case 7:return"acc_descr_multiline_value";case 8:break;case 9:break;case 10:break;case 11:return 10;case 12:break;case 13:break;case 14:this.begin("href");break;case 15:this.popState();break;case 16:return 43;case 17:this.begin("callbackname");break;case 18:this.popState();break;case 19:this.popState(),this.begin("callbackargs");break;case 20:return 41;case 21:this.popState();break;case 22:return 42;case 23:this.begin("click");break;case 24:this.popState();break;case 25:return 40;case 26:return 4;case 27:return 22;case 28:return 23;case 29:return 24;case 30:return 25;case 31:return 26;case 32:return 28;case 33:return 27;case 34:return 29;case 35:return 12;case 36:return 13;case 37:return 14;case 38:return 15;case 39:return 16;case 40:return 17;case 41:return 18;case 42:return 20;case 43:return 21;case 44:return"date";case 45:return 30;case 46:return"accDescription";case 47:return 36;case 48:return 38;case 49:return 39;case 50:return":";case 51:return 6;case 52:return"INVALID"}},"anonymous"),rules:[/^(?:%%\{)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:%%(?!\{)*[^\n]*)/i,/^(?:[^\}]%%*[^\n]*)/i,/^(?:%%*[^\n]*[\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:%[^\n]*)/i,/^(?:href[\s]+["])/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:call[\s]+)/i,/^(?:\([\s]*\))/i,/^(?:\()/i,/^(?:[^(]*)/i,/^(?:\))/i,/^(?:[^)]*)/i,/^(?:click[\s]+)/i,/^(?:[\s\n])/i,/^(?:[^\s\n]*)/i,/^(?:gantt\b)/i,/^(?:dateFormat\s[^#\n;]+)/i,/^(?:inclusiveEndDates\b)/i,/^(?:topAxis\b)/i,/^(?:axisFormat\s[^#\n;]+)/i,/^(?:tickInterval\s[^#\n;]+)/i,/^(?:includes\s[^#\n;]+)/i,/^(?:excludes\s[^#\n;]+)/i,/^(?:todayMarker\s[^\n;]+)/i,/^(?:weekday\s+monday\b)/i,/^(?:weekday\s+tuesday\b)/i,/^(?:weekday\s+wednesday\b)/i,/^(?:weekday\s+thursday\b)/i,/^(?:weekday\s+friday\b)/i,/^(?:weekday\s+saturday\b)/i,/^(?:weekday\s+sunday\b)/i,/^(?:weekend\s+friday\b)/i,/^(?:weekend\s+saturday\b)/i,/^(?:\d\d\d\d-\d\d-\d\d\b)/i,/^(?:title\s[^\n]+)/i,/^(?:accDescription\s[^#\n;]+)/i,/^(?:section\s[^\n]+)/i,/^(?:[^:\n]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[6,7],inclusive:!1},acc_descr:{rules:[4],inclusive:!1},acc_title:{rules:[2],inclusive:!1},callbackargs:{rules:[21,22],inclusive:!1},callbackname:{rules:[18,19,20],inclusive:!1},href:{rules:[15,16],inclusive:!1},click:{rules:[24,25],inclusive:!1},INITIAL:{rules:[0,1,3,5,8,9,10,11,12,13,14,17,23,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52],inclusive:!0}}};return m})();b.lexer=T;function h(){this.yy={}}return l(h,"Parser"),h.prototype=b,b.Parser=h,new h})();Ot.parser=Ot;var Oe=Ot,Pe=et(ve(),1),Z=et(Ct(),1),ze=et(Ie(),1),Be=et(Fe(),1),je=et(We(),1);Z.default.extend(ze.default);Z.default.extend(Be.default);Z.default.extend(je.default);var we={friday:5,saturday:6},X="",jt="",Gt,Nt="",mt=[],pt=[],Ut=new Map,qt=[],Dt=[],dt="",Zt="",Se=["active","done","crit","milestone"],Rt=[],gt=!1,Ht=!1,Xt="sunday",St="saturday",Pt=0,Ge=l(function(){qt=[],Dt=[],dt="",Rt=[],wt=0,Bt=void 0,_t=void 0,P=[],X="",jt="",Zt="",Gt=void 0,Nt="",mt=[],pt=[],gt=!1,Ht=!1,Pt=0,Ut=new Map,te(),Xt="sunday",St="saturday"},"clear"),Ne=l(function(e){jt=e},"setAxisFormat"),Ue=l(function(){return jt},"getAxisFormat"),qe=l(function(e){Gt=e},"setTickInterval"),Ze=l(function(){return Gt},"getTickInterval"),Re=l(function(e){Nt=e},"setTodayMarker"),He=l(function(){return Nt},"getTodayMarker"),Xe=l(function(e){X=e},"setDateFormat"),Ke=l(function(){gt=!0},"enableInclusiveEndDates"),Je=l(function(){return gt},"endDatesAreInclusive"),Qe=l(function(){Ht=!0},"enableTopAxis"),Ve=l(function(){return Ht},"topAxisEnabled"),ti=l(function(e){Zt=e},"setDisplayMode"),ei=l(function(){return Zt},"getDisplayMode"),ii=l(function(){return X},"getDateFormat"),si=l(function(e){mt=e.toLowerCase().split(/[\s,]+/)},"setIncludes"),ai=l(function(){return mt},"getIncludes"),ri=l(function(e){pt=e.toLowerCase().split(/[\s,]+/)},"setExcludes"),ni=l(function(){return pt},"getExcludes"),oi=l(function(){return Ut},"getLinks"),li=l(function(e){dt=e,qt.push(e)},"addSection"),ci=l(function(){return qt},"getSections"),di=l(function(){let e=_e(),i=10,s=0;for(;!e&&s<i;)e=_e(),s++;return Dt=P,Dt},"getTasks"),$e=l(function(e,i,s,a){return a.includes(e.format(i.trim()))?!1:s.includes("weekends")&&(e.isoWeekday()===we[St]||e.isoWeekday()===we[St]+1)||s.includes(e.format("dddd").toLowerCase())?!0:s.includes(e.format(i.trim()))},"isInvalidDate"),ui=l(function(e){Xt=e},"setWeekday"),hi=l(function(){return Xt},"getWeekday"),fi=l(function(e){St=e},"setWeekend"),Ce=l(function(e,i,s,a){if(!s.length||e.manualEndTime)return;let n;e.startTime instanceof Date?n=(0,Z.default)(e.startTime):n=(0,Z.default)(e.startTime,i,!0),n=n.add(1,"d");let u;e.endTime instanceof Date?u=(0,Z.default)(e.endTime):u=(0,Z.default)(e.endTime,i,!0);let[y,D]=yi(n,u,i,s,a);e.endTime=y.toDate(),e.renderEndTime=D},"checkTaskDates"),yi=l(function(e,i,s,a,n){let u=!1,y=null;for(;e<=i;)u||(y=i.toDate()),u=$e(e,s,a,n),u&&(i=i.add(1,"d")),e=e.add(1,"d");return[i,y]},"fixTaskDates"),zt=l(function(e,i,s){s=s.trim();let a=/^after\s+(?<ids>[\d\w- ]+)/.exec(s);if(a!==null){let u=null;for(let D of a.groups.ids.split(" ")){let L=st(D);L!==void 0&&(!u||L.endTime>u.endTime)&&(u=L)}if(u)return u.endTime;let y=new Date;return y.setHours(0,0,0,0),y}let n=(0,Z.default)(s,i.trim(),!0);if(n.isValid())return n.toDate();{yt.debug("Invalid date:"+s),yt.debug("With date format:"+i.trim());let u=new Date(s);if(u===void 0||isNaN(u.getTime())||u.getFullYear()<-1e4||u.getFullYear()>1e4)throw new Error("Invalid date:"+s);return u}},"getStartDate"),Ee=l(function(e){let i=/^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/.exec(e.trim());return i!==null?[Number.parseFloat(i[1]),i[2]]:[NaN,"ms"]},"parseDuration"),Me=l(function(e,i,s,a=!1){s=s.trim();let n=/^until\s+(?<ids>[\d\w- ]+)/.exec(s);if(n!==null){let S=null;for(let E of n.groups.ids.split(" ")){let F=st(E);F!==void 0&&(!S||F.startTime<S.startTime)&&(S=F)}if(S)return S.startTime;let x=new Date;return x.setHours(0,0,0,0),x}let u=(0,Z.default)(s,i.trim(),!0);if(u.isValid())return a&&(u=u.add(1,"d")),u.toDate();let y=(0,Z.default)(e),[D,L]=Ee(s);if(!Number.isNaN(D)){let S=y.add(D,L);S.isValid()&&(y=S)}return y.toDate()},"getEndDate"),wt=0,ct=l(function(e){return e===void 0?(wt=wt+1,"task"+wt):e},"parseId"),ki=l(function(e,i){let s;i.substr(0,1)===":"?s=i.substr(1,i.length):s=i;let a=s.split(","),n={};Kt(a,n,Se);for(let y=0;y<a.length;y++)a[y]=a[y].trim();let u="";switch(a.length){case 1:n.id=ct(),n.startTime=e.endTime,u=a[0];break;case 2:n.id=ct(),n.startTime=zt(void 0,X,a[0]),u=a[1];break;case 3:n.id=ct(a[0]),n.startTime=zt(void 0,X,a[1]),u=a[2];break;default:}return u&&(n.endTime=Me(n.startTime,X,u,gt),n.manualEndTime=(0,Z.default)(u,"YYYY-MM-DD",!0).isValid(),Ce(n,X,pt,mt)),n},"compileData"),mi=l(function(e,i){let s;i.substr(0,1)===":"?s=i.substr(1,i.length):s=i;let a=s.split(","),n={};Kt(a,n,Se);for(let u=0;u<a.length;u++)a[u]=a[u].trim();switch(a.length){case 1:n.id=ct(),n.startTime={type:"prevTaskEnd",id:e},n.endTime={data:a[0]};break;case 2:n.id=ct(),n.startTime={type:"getStartDate",startData:a[0]},n.endTime={data:a[1]};break;case 3:n.id=ct(a[0]),n.startTime={type:"getStartDate",startData:a[1]},n.endTime={data:a[2]};break;default:}return n},"parseData"),Bt,_t,P=[],Ae={},pi=l(function(e,i){let s={section:dt,type:dt,processed:!1,manualEndTime:!1,renderEndTime:null,raw:{data:i},task:e,classes:[]},a=mi(_t,i);s.raw.startTime=a.startTime,s.raw.endTime=a.endTime,s.id=a.id,s.prevTaskId=_t,s.active=a.active,s.done=a.done,s.crit=a.crit,s.milestone=a.milestone,s.order=Pt,Pt++;let n=P.push(s);_t=s.id,Ae[s.id]=n-1},"addTask"),st=l(function(e){let i=Ae[e];return P[i]},"findTaskById"),gi=l(function(e,i){let s={section:dt,type:dt,description:e,task:e,classes:[]},a=ki(Bt,i);s.startTime=a.startTime,s.endTime=a.endTime,s.id=a.id,s.active=a.active,s.done=a.done,s.crit=a.crit,s.milestone=a.milestone,Bt=s,Dt.push(s)},"addTaskOrg"),_e=l(function(){let e=l(function(s){let a=P[s],n="";switch(P[s].raw.startTime.type){case"prevTaskEnd":{let u=st(a.prevTaskId);a.startTime=u.endTime;break}case"getStartDate":n=zt(void 0,X,P[s].raw.startTime.startData),n&&(P[s].startTime=n);break}return P[s].startTime&&(P[s].endTime=Me(P[s].startTime,X,P[s].raw.endTime.data,gt),P[s].endTime&&(P[s].processed=!0,P[s].manualEndTime=(0,Z.default)(P[s].raw.endTime.data,"YYYY-MM-DD",!0).isValid(),Ce(P[s],X,pt,mt))),P[s].processed},"compileTask"),i=!0;for(let[s,a]of P.entries())e(s),i=i&&a.processed;return i},"compileTasks"),bi=l(function(e,i){let s=i;it().securityLevel!=="loose"&&(s=(0,Pe.sanitizeUrl)(i)),e.split(",").forEach(function(a){st(a)!==void 0&&(Le(a,()=>{window.open(s,"_self")}),Ut.set(a,s))}),Ye(e,"clickable")},"setLink"),Ye=l(function(e,i){e.split(",").forEach(function(s){let a=st(s);a!==void 0&&a.classes.push(i)})},"setClass"),Ti=l(function(e,i,s){if(it().securityLevel!=="loose"||i===void 0)return;let a=[];if(typeof s=="string"){a=s.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);for(let n=0;n<a.length;n++){let u=a[n].trim();u.startsWith('"')&&u.endsWith('"')&&(u=u.substr(1,u.length-2)),a[n]=u}}a.length===0&&a.push(e),st(e)!==void 0&&Le(e,()=>{xe.runFunc(i,...a)})},"setClickFun"),Le=l(function(e,i){Rt.push(function(){let s=document.querySelector(`[id="${e}"]`);s!==null&&s.addEventListener("click",function(){i()})},function(){let s=document.querySelector(`[id="${e}-text"]`);s!==null&&s.addEventListener("click",function(){i()})})},"pushFun"),vi=l(function(e,i,s){e.split(",").forEach(function(a){Ti(a,i,s)}),Ye(e,"clickable")},"setClickEvent"),xi=l(function(e){Rt.forEach(function(i){i(e)})},"bindFunctions"),wi={getConfig:l(()=>it().gantt,"getConfig"),clear:Ge,setDateFormat:Xe,getDateFormat:ii,enableInclusiveEndDates:Ke,endDatesAreInclusive:Je,enableTopAxis:Qe,topAxisEnabled:Ve,setAxisFormat:Ne,getAxisFormat:Ue,setTickInterval:qe,getTickInterval:Ze,setTodayMarker:Re,getTodayMarker:He,setAccTitle:ee,getAccTitle:ie,setDiagramTitle:re,getDiagramTitle:ne,setDisplayMode:ti,getDisplayMode:ei,setAccDescription:se,getAccDescription:ae,addSection:li,getSections:ci,getTasks:di,addTask:pi,findTaskById:st,addTaskOrg:gi,setIncludes:si,getIncludes:ai,setExcludes:ri,getExcludes:ni,setClickEvent:vi,setLink:bi,getLinks:oi,bindFunctions:xi,parseDuration:Ee,isInvalidDate:$e,setWeekday:ui,getWeekday:hi,setWeekend:fi};function Kt(e,i,s){let a=!0;for(;a;)a=!1,s.forEach(function(n){let u="^\\s*"+n+"\\s*$",y=new RegExp(u);e[0].match(y)&&(i[n]=!0,e.shift(1),a=!0)})}l(Kt,"getTaskTags");var Wt=et(Ct(),1),_i=l(function(){yt.debug("Something is calling, setConf, remove the call")},"setConf"),De={monday:ye,tuesday:ke,wednesday:me,thursday:pe,friday:ge,saturday:be,sunday:fe},Di=l((e,i)=>{let s=[...e].map(()=>-1/0),a=[...e].sort((u,y)=>u.startTime-y.startTime||u.order-y.order),n=0;for(let u of a)for(let y=0;y<s.length;y++)if(u.startTime>=s[y]){s[y]=u.endTime,u.order=y+i,y>n&&(n=y);break}return n},"getMaxIntersections"),Q,Si=l(function(e,i,s,a){let n=it().gantt,u=it().securityLevel,y;u==="sandbox"&&(y=kt("#i"+i));let D=u==="sandbox"?kt(y.nodes()[0].contentDocument.body):kt("body"),L=u==="sandbox"?y.nodes()[0].contentDocument:document,S=L.getElementById(i);Q=S.parentElement.offsetWidth,Q===void 0&&(Q=1200),n.useWidth!==void 0&&(Q=n.useWidth);let x=a.db.getTasks(),E=[];for(let k of x)E.push(k.type);E=U(E);let F={},j=2*n.topPadding;if(a.db.getDisplayMode()==="compact"||n.displayMode==="compact"){let k={};for(let b of x)k[b.section]===void 0?k[b.section]=[b]:k[b.section].push(b);let v=0;for(let b of Object.keys(k)){let T=Di(k[b],v)+1;v+=T,j+=T*(n.barHeight+n.barGap),F[b]=T}}else{j+=x.length*(n.barHeight+n.barGap);for(let k of E)F[k]=x.filter(v=>v.type===k).length}S.setAttribute("viewBox","0 0 "+Q+" "+j);let z=D.select(`[id="${i}"]`),C=Te().domain([le(x,function(k){return k.startTime}),oe(x,function(k){return k.endTime})]).rangeRound([0,Q-n.leftPadding-n.rightPadding]);function g(k,v){let b=k.startTime,T=v.startTime,h=0;return b>T?h=1:b<T&&(h=-1),h}l(g,"taskCompare"),x.sort(g),$(x,Q,j),Vt(z,j,Q,n.useMaxWidth),z.append("text").text(a.db.getDiagramTitle()).attr("x",Q/2).attr("y",n.titleTopMargin).attr("class","titleText");function $(k,v,b){let T=n.barHeight,h=T+n.barGap,m=n.topPadding,r=n.leftPadding,d=he().domain([0,E.length]).range(["#00B9FA","#F95002"]).interpolate(ue);Y(h,m,r,v,b,k,a.db.getExcludes(),a.db.getIncludes()),G(r,m,v,b),M(k,h,m,r,T,d,v,b),N(h,m,r,T,d),R(r,m,v,b)}l($,"makeGantt");function M(k,v,b,T,h,m,r){let d=[...new Set(k.map(t=>t.order))].map(t=>k.find(f=>f.order===t));z.append("g").selectAll("rect").data(d).enter().append("rect").attr("x",0).attr("y",function(t,f){return f=t.order,f*v+b-2}).attr("width",function(){return r-n.rightPadding/2}).attr("height",v).attr("class",function(t){for(let[f,o]of E.entries())if(t.type===o)return"section section"+f%n.numberSectionStyles;return"section section0"});let c=z.append("g").selectAll("rect").data(k).enter(),p=a.db.getLinks();if(c.append("rect").attr("id",function(t){return t.id}).attr("rx",3).attr("ry",3).attr("x",function(t){return t.milestone?C(t.startTime)+T+.5*(C(t.endTime)-C(t.startTime))-.5*h:C(t.startTime)+T}).attr("y",function(t,f){return f=t.order,f*v+b}).attr("width",function(t){return t.milestone?h:C(t.renderEndTime||t.endTime)-C(t.startTime)}).attr("height",h).attr("transform-origin",function(t,f){return f=t.order,(C(t.startTime)+T+.5*(C(t.endTime)-C(t.startTime))).toString()+"px "+(f*v+b+.5*h).toString()+"px"}).attr("class",function(t){let f="task",o="";t.classes.length>0&&(o=t.classes.join(" "));let _=0;for(let[A,I]of E.entries())t.type===I&&(_=A%n.numberSectionStyles);let w="";return t.active?t.crit?w+=" activeCrit":w=" active":t.done?t.crit?w=" doneCrit":w=" done":t.crit&&(w+=" crit"),w.length===0&&(w=" task"),t.milestone&&(w=" milestone "+w),w+=_,w+=" "+o,f+w}),c.append("text").attr("id",function(t){return t.id+"-text"}).text(function(t){return t.task}).attr("font-size",n.fontSize).attr("x",function(t){let f=C(t.startTime),o=C(t.renderEndTime||t.endTime);t.milestone&&(f+=.5*(C(t.endTime)-C(t.startTime))-.5*h),t.milestone&&(o=f+h);let _=this.getBBox().width;return _>o-f?o+_+1.5*n.leftPadding>r?f+T-5:o+T+5:(o-f)/2+f+T}).attr("y",function(t,f){return f=t.order,f*v+n.barHeight/2+(n.fontSize/2-2)+b}).attr("text-height",h).attr("class",function(t){let f=C(t.startTime),o=C(t.endTime);t.milestone&&(o=f+h);let _=this.getBBox().width,w="";t.classes.length>0&&(w=t.classes.join(" "));let A=0;for(let[at,ut]of E.entries())t.type===ut&&(A=at%n.numberSectionStyles);let I="";return t.active&&(t.crit?I="activeCritText"+A:I="activeText"+A),t.done?t.crit?I=I+" doneCritText"+A:I=I+" doneText"+A:t.crit&&(I=I+" critText"+A),t.milestone&&(I+=" milestoneText"),_>o-f?o+_+1.5*n.leftPadding>r?w+" taskTextOutsideLeft taskTextOutside"+A+" "+I:w+" taskTextOutsideRight taskTextOutside"+A+" "+I+" width-"+_:w+" taskText taskText"+A+" "+I+" width-"+_}),it().securityLevel==="sandbox"){let t;t=kt("#i"+i);let f=t.nodes()[0].contentDocument;c.filter(function(o){return p.has(o.id)}).each(function(o){var _=f.querySelector("#"+o.id),w=f.querySelector("#"+o.id+"-text");let A=_.parentNode;var I=f.createElement("a");I.setAttribute("xlink:href",p.get(o.id)),I.setAttribute("target","_top"),A.appendChild(I),I.appendChild(_),I.appendChild(w)})}}l(M,"drawRects");function Y(k,v,b,T,h,m,r,d){if(r.length===0&&d.length===0)return;let c,p;for(let{startTime:w,endTime:A}of m)(c===void 0||w<c)&&(c=w),(p===void 0||A>p)&&(p=A);if(!c||!p)return;if((0,Wt.default)(p).diff((0,Wt.default)(c),"year")>5){yt.warn("The difference between the min and max time is more than 5 years. This will cause performance issues. Skipping drawing exclude days.");return}let t=a.db.getDateFormat(),f=[],o=null,_=(0,Wt.default)(c);for(;_.valueOf()<=p;)a.db.isInvalidDate(_,t,r,d)?o?o.end=_:o={start:_,end:_}:o&&(f.push(o),o=null),_=_.add(1,"d");z.append("g").selectAll("rect").data(f).enter().append("rect").attr("id",function(w){return"exclude-"+w.start.format("YYYY-MM-DD")}).attr("x",function(w){return C(w.start)+b}).attr("y",n.gridLineStartPadding).attr("width",function(w){let A=w.end.add(1,"day");return C(A)-C(w.start)}).attr("height",h-v-n.gridLineStartPadding).attr("transform-origin",function(w,A){return(C(w.start)+b+.5*(C(w.end)-C(w.start))).toString()+"px "+(A*k+.5*h).toString()+"px"}).attr("class","exclude-range")}l(Y,"drawExcludeDays");function G(k,v,b,T){let h=de(C).tickSize(-T+v+n.gridLineStartPadding).tickFormat(Ft(a.db.getAxisFormat()||n.axisFormat||"%Y-%m-%d")),m=/^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/.exec(a.db.getTickInterval()||n.tickInterval);if(m!==null){let r=m[1],d=m[2],c=a.db.getWeekday()||n.weekday;switch(d){case"millisecond":h.ticks(Et.every(r));break;case"second":h.ticks(Mt.every(r));break;case"minute":h.ticks(At.every(r));break;case"hour":h.ticks(Yt.every(r));break;case"day":h.ticks(Lt.every(r));break;case"week":h.ticks(De[c].every(r));break;case"month":h.ticks(It.every(r));break}}if(z.append("g").attr("class","grid").attr("transform","translate("+k+", "+(T-50)+")").call(h).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10).attr("dy","1em"),a.db.topAxisEnabled()||n.topAxis){let r=ce(C).tickSize(-T+v+n.gridLineStartPadding).tickFormat(Ft(a.db.getAxisFormat()||n.axisFormat||"%Y-%m-%d"));if(m!==null){let d=m[1],c=m[2],p=a.db.getWeekday()||n.weekday;switch(c){case"millisecond":r.ticks(Et.every(d));break;case"second":r.ticks(Mt.every(d));break;case"minute":r.ticks(At.every(d));break;case"hour":r.ticks(Yt.every(d));break;case"day":r.ticks(Lt.every(d));break;case"week":r.ticks(De[p].every(d));break;case"month":r.ticks(It.every(d));break}}z.append("g").attr("class","grid").attr("transform","translate("+k+", "+v+")").call(r).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10)}}l(G,"makeGrid");function N(k,v){let b=0,T=Object.keys(F).map(h=>[h,F[h]]);z.append("g").selectAll("text").data(T).enter().append(function(h){let m=h[0].split(Qt.lineBreakRegex),r=-(m.length-1)/2,d=L.createElementNS("http://www.w3.org/2000/svg","text");d.setAttribute("dy",r+"em");for(let[c,p]of m.entries()){let t=L.createElementNS("http://www.w3.org/2000/svg","tspan");t.setAttribute("alignment-baseline","central"),t.setAttribute("x","10"),c>0&&t.setAttribute("dy","1em"),t.textContent=p,d.appendChild(t)}return d}).attr("x",10).attr("y",function(h,m){if(m>0)for(let r=0;r<m;r++)return b+=T[m-1][1],h[1]*k/2+b*k+v;else return h[1]*k/2+v}).attr("font-size",n.sectionFontSize).attr("class",function(h){for(let[m,r]of E.entries())if(h[0]===r)return"sectionTitle sectionTitle"+m%n.numberSectionStyles;return"sectionTitle"})}l(N,"vertLabels");function R(k,v,b,T){let h=a.db.getTodayMarker();if(h==="off")return;let m=z.append("g").attr("class","today"),r=new Date,d=m.append("line");d.attr("x1",C(r)+k).attr("x2",C(r)+k).attr("y1",n.titleTopMargin).attr("y2",T-n.titleTopMargin).attr("class","today"),h!==""&&d.attr("style",h.replace(/,/g,";"))}l(R,"drawToday");function U(k){let v={},b=[];for(let T=0,h=k.length;T<h;++T)Object.prototype.hasOwnProperty.call(v,k[T])||(v[k[T]]=!0,b.push(k[T]));return b}l(U,"checkUnique")},"draw"),$i={setConf:_i,draw:Si},Ci=l(e=>`
  .mermaid-main-font {
    font-family: var(--mermaid-font-family, "trebuchet ms", verdana, arial, sans-serif);
  }

  .exclude-range {
    fill: ${e.excludeBkgColor};
  }

  .section {
    stroke: none;
    opacity: 0.2;
  }

  .section0 {
    fill: ${e.sectionBkgColor};
  }

  .section2 {
    fill: ${e.sectionBkgColor2};
  }

  .section1,
  .section3 {
    fill: ${e.altSectionBkgColor};
    opacity: 0.2;
  }

  .sectionTitle0 {
    fill: ${e.titleColor};
  }

  .sectionTitle1 {
    fill: ${e.titleColor};
  }

  .sectionTitle2 {
    fill: ${e.titleColor};
  }

  .sectionTitle3 {
    fill: ${e.titleColor};
  }

  .sectionTitle {
    text-anchor: start;
    font-family: var(--mermaid-font-family, "trebuchet ms", verdana, arial, sans-serif);
  }


  /* Grid and axis */

  .grid .tick {
    stroke: ${e.gridColor};
    opacity: 0.8;
    shape-rendering: crispEdges;
  }

  .grid .tick text {
    font-family: ${e.fontFamily};
    fill: ${e.textColor};
  }

  .grid path {
    stroke-width: 0;
  }


  /* Today line */

  .today {
    fill: none;
    stroke: ${e.todayLineColor};
    stroke-width: 2px;
  }


  /* Task styling */

  /* Default task */

  .task {
    stroke-width: 2;
  }

  .taskText {
    text-anchor: middle;
    font-family: var(--mermaid-font-family, "trebuchet ms", verdana, arial, sans-serif);
  }

  .taskTextOutsideRight {
    fill: ${e.taskTextDarkColor};
    text-anchor: start;
    font-family: var(--mermaid-font-family, "trebuchet ms", verdana, arial, sans-serif);
  }

  .taskTextOutsideLeft {
    fill: ${e.taskTextDarkColor};
    text-anchor: end;
  }


  /* Special case clickable */

  .task.clickable {
    cursor: pointer;
  }

  .taskText.clickable {
    cursor: pointer;
    fill: ${e.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideLeft.clickable {
    cursor: pointer;
    fill: ${e.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideRight.clickable {
    cursor: pointer;
    fill: ${e.taskTextClickableColor} !important;
    font-weight: bold;
  }


  /* Specific task settings for the sections*/

  .taskText0,
  .taskText1,
  .taskText2,
  .taskText3 {
    fill: ${e.taskTextColor};
  }

  .task0,
  .task1,
  .task2,
  .task3 {
    fill: ${e.taskBkgColor};
    stroke: ${e.taskBorderColor};
  }

  .taskTextOutside0,
  .taskTextOutside2
  {
    fill: ${e.taskTextOutsideColor};
  }

  .taskTextOutside1,
  .taskTextOutside3 {
    fill: ${e.taskTextOutsideColor};
  }


  /* Active task */

  .active0,
  .active1,
  .active2,
  .active3 {
    fill: ${e.activeTaskBkgColor};
    stroke: ${e.activeTaskBorderColor};
  }

  .activeText0,
  .activeText1,
  .activeText2,
  .activeText3 {
    fill: ${e.taskTextDarkColor} !important;
  }


  /* Completed task */

  .done0,
  .done1,
  .done2,
  .done3 {
    stroke: ${e.doneTaskBorderColor};
    fill: ${e.doneTaskBkgColor};
    stroke-width: 2;
  }

  .doneText0,
  .doneText1,
  .doneText2,
  .doneText3 {
    fill: ${e.taskTextDarkColor} !important;
  }


  /* Tasks on the critical line */

  .crit0,
  .crit1,
  .crit2,
  .crit3 {
    stroke: ${e.critBorderColor};
    fill: ${e.critBkgColor};
    stroke-width: 2;
  }

  .activeCrit0,
  .activeCrit1,
  .activeCrit2,
  .activeCrit3 {
    stroke: ${e.critBorderColor};
    fill: ${e.activeTaskBkgColor};
    stroke-width: 2;
  }

  .doneCrit0,
  .doneCrit1,
  .doneCrit2,
  .doneCrit3 {
    stroke: ${e.critBorderColor};
    fill: ${e.doneTaskBkgColor};
    stroke-width: 2;
    cursor: pointer;
    shape-rendering: crispEdges;
  }

  .milestone {
    transform: rotate(45deg) scale(0.8,0.8);
  }

  .milestoneText {
    font-style: italic;
  }
  .doneCritText0,
  .doneCritText1,
  .doneCritText2,
  .doneCritText3 {
    fill: ${e.taskTextDarkColor} !important;
  }

  .activeCritText0,
  .activeCritText1,
  .activeCritText2,
  .activeCritText3 {
    fill: ${e.taskTextDarkColor} !important;
  }

  .titleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${e.titleColor||e.textColor};
    font-family: var(--mermaid-font-family, "trebuchet ms", verdana, arial, sans-serif);
  }
`,"getStyles"),Ei=Ci,Fi={parser:Oe,db:wi,renderer:$i,styles:Ei};export{Fi as diagram};
