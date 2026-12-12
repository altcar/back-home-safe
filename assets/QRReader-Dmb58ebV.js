import{C as e,E as t,H as n,S as r,T as i,_ as a,bn as o,c as s,d as c,f as l,in as u,l as d,m as f,p,sn as m,w as h,x as g}from"./index-BqrMt7sF.js";import{n as _,t as v}from"./QRCodeReader-Dm4Qs6JK.js";import{t as y}from"./Header-C5ST5jrh.js";var b=o(m()),x=r(),S=()=>{let{t:e}=u(`qr_reader`),[r,o]=(0,b.useState)(null),m=n(),{createTravelRecord:_}=l(),{language:S}=p();return(0,b.useEffect)(()=>{if(!r)return;let e=d(r);if(!e||!s(e,S))return;let t=h(i(``,`nameZh`,e)),n=h(i(``,`nameEn`,e)),o=g(),l=a(),u={id:g(),venueId:e.venueId,nameZh:t,nameEn:n,type:f.PLACE,inputType:c.SCAN,inTime:l.toISOString(),outTime:l.add(4,`hour`).toISOString(),originalData:e};_(u),m.push({pathname:`/confirm/${o}`,state:u})},[r,m]),(0,x.jsxs)(C,{children:[(0,x.jsx)(y,{backPath:`/`,name:e(`name`)}),(0,x.jsx)(E,{children:e(`message.scan_qr_code`)}),(0,x.jsxs)(w,{children:[(0,x.jsx)(T,{}),(0,x.jsx)(v,{onDecode:({data:e})=>{e&&!t(e)&&d(e)&&o(e)}})]})]})},C=e.div`
  width: 100%;
  height: 100%;
  text-shadow: 0px 1px 2px rgba(0, 0, 0, 0.8);
  display: flex;
  flex-direction: column;
`,w=e.div`
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
`,T=e.div`
  /* The image used */
  background-image: url("${_}");

  /* Full height */
  height: 100%;

  /* Center and scale the image nicely */
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  z-index: 50;
  position: relative;
`,E=e.div`
  position: absolute;
  z-index: 51;
  bottom: 20%;
  width: 100%;
  text-align: center;
  color: #ffffff;
  font-size: 16px;
`;export{S as default};