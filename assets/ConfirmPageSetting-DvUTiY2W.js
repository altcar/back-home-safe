import{t as e}from"./Button-DHdXMTkQ.js";import{t}from"./head-DmkDB61I.js";import{C as n,S as r,_ as i,d as a,in as o,m as s,n as c,sn as l,x as u}from"./index-BqrMt7sF.js";import{t as d}from"./Header-C5ST5jrh.js";l();var f=r(),p=({confirmPageIcon:n,setConfirmPageIcon:r})=>{let{t:l}=o(`confirm_page_setting`);return(0,f.jsxs)(m,{children:[(0,f.jsx)(d,{backPath:`/`,name:l(`name`)}),(0,f.jsxs)(h,{children:[(0,f.jsxs)(g,{children:[(0,f.jsx)(`div`,{children:l(`form.custom_icon`)}),(0,f.jsx)(_,{type:`file`,name:`avatar`,accept:`image/png, image/jpeg`,onChange:e=>{let n=Array.from(e.target.files||[]),i=t(n);if(!i)r(null);else{let e=new FileReader;e.readAsDataURL(i),e.onload=()=>r(String(e.result))}}})]}),n&&(0,f.jsx)(v,{children:(0,f.jsx)(e,{variant:`contained`,size:`small`,onClick:()=>{r(null)},disabled:!n,children:l(`button.remove_icon`)})}),(0,f.jsx)(y,{children:(0,f.jsx)(c,{confirmPageIcon:n,travelRecord:{id:u(),nameEn:l(`message.test_place`),type:s.PLACE,inputType:a.MANUALLY,inTime:i().toISOString()},readOnly:!0})})]})]})},m=n.div`
  width: 100%;
  height: 100%;
  background-color: #fff;
  display: flex;
  flex-direction: column;
`,h=n.div`
  width: 100%;
  height: 100%;
  overflow: auto;
`,g=n.div`
  font-size: 12px;
  padding: 4px;
  color: rgba(0, 0, 0, 0.54);
`,_=n.input`
  padding: 4px 0;
`,v=n.div`
  margin-top: 16px;
  display: flex;
  justify-content: center;
`,y=n.div`
  background-color: #12b188;
  margin-top: 20px;
  height: 100vh;
  width: 100vw;
  transform: scale(0.7);
  transform-origin: 50% 0;
`;export{p as default};