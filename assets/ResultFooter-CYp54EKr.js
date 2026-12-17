import{w as F,x as E,r as N,y as U,_ as W,A as c,j as t,C as q,D as d,E as H,J as h,aa as R,ab as $,O as B,Q as G,u as K,S as O,l as P}from"./index-BOQX269C.js";import{d as V}from"./uiConfig-6gDqB-Bh.js";function A(r){return F("MuiCircularProgress",r)}E("MuiCircularProgress",["root","determinate","indeterminate","colorPrimary","colorSecondary","svg","circle","circleDeterminate","circleIndeterminate","circleDisableShrink"]);const J=["className","color","disableShrink","size","style","thickness","value","variant"];let p=r=>r,_,D,j,b;const a=44,L=$(_||(_=p`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`)),Q=$(D||(D=p`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
  }
`)),T=r=>{const{classes:e,variant:s,color:o,disableShrink:n}=r,i={root:["root",s,`color${d(o)}`],svg:["svg"],circle:["circle",`circle${d(s)}`,n&&"circleDisableShrink"]};return H(i,A,e)},Z=h("span",{name:"MuiCircularProgress",slot:"Root",overridesResolver:(r,e)=>{const{ownerState:s}=r;return[e.root,e[s.variant],e[`color${d(s.color)}`]]}})(({ownerState:r,theme:e})=>c({display:"inline-block"},r.variant==="determinate"&&{transition:e.transitions.create("transform")},r.color!=="inherit"&&{color:(e.vars||e).palette[r.color].main}),({ownerState:r})=>r.variant==="indeterminate"&&R(j||(j=p`
      animation: ${0} 1.4s linear infinite;
    `),L)),X=h("svg",{name:"MuiCircularProgress",slot:"Svg",overridesResolver:(r,e)=>e.svg})({display:"block"}),Y=h("circle",{name:"MuiCircularProgress",slot:"Circle",overridesResolver:(r,e)=>{const{ownerState:s}=r;return[e.circle,e[`circle${d(s.variant)}`],s.disableShrink&&e.circleDisableShrink]}})(({ownerState:r,theme:e})=>c({stroke:"currentColor"},r.variant==="determinate"&&{transition:e.transitions.create("stroke-dashoffset")},r.variant==="indeterminate"&&{strokeDasharray:"80px, 200px",strokeDashoffset:0}),({ownerState:r})=>r.variant==="indeterminate"&&!r.disableShrink&&R(b||(b=p`
      animation: ${0} 1.4s ease-in-out infinite;
    `),Q)),or=N.forwardRef(function(e,s){const o=U({props:e,name:"MuiCircularProgress"}),{className:n,color:i="primary",disableShrink:M=!1,size:f=40,style:w,thickness:l=3.6,value:m=0,variant:k="indeterminate"}=o,I=W(o,J),u=c({},o,{color:i,disableShrink:M,size:f,thickness:l,value:m,variant:k}),x=T(u),v={},y={},C={};if(k==="determinate"){const S=2*Math.PI*((a-l)/2);v.strokeDasharray=S.toFixed(3),C["aria-valuenow"]=Math.round(m),v.strokeDashoffset=`${((100-m)/100*S).toFixed(3)}px`,y.transform="rotate(-90deg)"}return t.jsx(Z,c({className:q(x.root,n),style:c({width:f,height:f},y,w),ownerState:u,ref:s,role:"progressbar"},C,I,{children:t.jsx(X,{className:x.svg,ownerState:u,viewBox:`${a/2} ${a/2} ${a} ${a}`,children:t.jsx(Y,{className:x.circle,style:v,ownerState:u,cx:a,cy:a,r:(a-l)/2,fill:"none",strokeWidth:l})})}))});var g={},rr=G;Object.defineProperty(g,"__esModule",{value:!0});var z=g.default=void 0,er=rr(B()),sr=t;z=g.default=(0,er.default)((0,sr.jsx)("path",{d:"M5 20h14v-2H5zM19 9h-4V3H9v6H5l7 7z"}),"Download");function ir({handleDownload:r,handleCopy:e,disabled:s,hideCopy:o,downloadLabel:n}){const{t:i}=K();return t.jsxs(O,{mt:1.25,direction:"row",spacing:1,flexWrap:"wrap",useFlexGap:!0,children:[t.jsx(P,{size:"small",variant:"contained",disabled:s,onClick:r,startIcon:t.jsx(z,{sx:{fontSize:"16px !important"}}),sx:{fontSize:"0.78rem",py:.55,px:1.5,fontWeight:600},children:n||i("resultFooter.download")}),!o&&t.jsx(P,{size:"small",variant:"outlined",disabled:s,onClick:e,startIcon:t.jsx(V,{sx:{fontSize:"15px !important"}}),sx:{fontSize:"0.78rem",py:.5,px:1.3},children:i("resultFooter.copy")})]})}export{or as C,ir as R};
