import{n as e,r as t,t as n}from"./InputLabel-DXAf8XfU.js";import{t as r}from"./MenuItem-O-vBq4fg.js";import{t as i}from"./Select-BpsaKV8L.js";import{C as a,E as o,S as s,in as c,k as l,t as u}from"./index-BqrMt7sF.js";import{t as d}from"./Header-C5ST5jrh.js";import{t as f}from"./MediaStream-hKLaw3QK.js";var p=s(),m=()=>{let{t}=c(`camera_setting`),{preferredCameraId:a,setPreferredCameraId:s,cameraList:m}=u();return(0,p.jsxs)(h,{children:[(0,p.jsx)(d,{backPath:`/`,name:t(`name`)}),(0,p.jsx)(_,{children:(0,p.jsxs)(v,{children:[(0,p.jsx)(n,{id:`cameraId`,children:t(`form.camera_choice.label`)}),(0,p.jsxs)(i,{labelId:`cameraId`,id:`demo-simple-select`,value:a,onChange:e=>{s(e.target.value||`AUTO`)},children:[(0,p.jsx)(r,{value:`AUTO`,children:t(`form.camera_choice.auto`)}),m.map(({deviceId:e,label:t})=>(0,p.jsx)(r,{value:e,children:l(t)||o(t)?e:t},`deviceId`))]}),(0,p.jsx)(e,{children:t(`form.camera_choice.explain`)})]})}),(0,p.jsx)(g,{children:(0,p.jsx)(f,{suppressError:!0})})]})},h=a.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #fff;
`,g=a.div`
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
`,_=a.div`
  width: 100%;
  display: flex;
`,v=a(t)`
  width: 100%;

  &.MuiFormControl-root {
    margin: 8px;
  }
`;export{m as default};