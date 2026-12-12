import{t as e}from"./Button-DHdXMTkQ.js";import{C as t,E as n,S as r,U as i,bn as a,in as o,s,sn as c,vn as l,y as u}from"./index-BqrMt7sF.js";import{t as d}from"./TextField-D0I7LNVK.js";import{n as f,r as p,t as m}from"./createSvgIcon-BceDeHps.js";import{t as h}from"./clearAllData-q3o7hu3a.js";var g=a(l((e=>{var t=p(),n=f();Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var r=n(c());e.default=(0,t(m()).default)(r.createElement(`path`,{d:`M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z`}),`Lock`)}))()),_=a(c()),v=r(),y=()=>{let{t}=o(`login`),[r,a]=(0,_.useState)(``),{unlockStore:c}=u(),[l,f]=(0,_.useState)(!1),p=()=>{c(r)||(f(!0),a(``))};return(0,v.jsxs)(b,{children:[(0,v.jsxs)(x,{children:[(0,v.jsx)(S,{}),(0,v.jsx)(`div`,{children:t(`message.please_input_password`)}),(0,v.jsxs)(w,{onSubmit:e=>{e.preventDefault(),p()},children:[(0,v.jsx)(d,{type:`password`,autoComplete:`current-password`,value:r,onChange:e=>{a(e.target.value)}}),(0,v.jsx)(C,{children:(0,v.jsx)(e,{variant:`contained`,color:`secondary`,disabled:n(r),type:`submit`,children:t(`global:button.unlock`)})})]}),(0,v.jsx)(e,{onClick:h,children:t(`button.reset`)})]}),(0,v.jsx)(i,{open:l,autoHideDuration:2e3,onClose:()=>{f(!1)},anchorOrigin:{vertical:`top`,horizontal:`center`},children:(0,v.jsx)(s,{elevation:6,variant:`filled`,severity:`error`,children:t(`message.wrong_password`)})})]})},b=t.div`
  width: 100%;
  height: 100%;
  background-color: #fff;
  display: flex;
  flex-direction: column;
`,x=t.div`
  display: flex;
  width: 100%;
  min-height: 100%;
  justify-content: center;
  vertical-align: middle;
  flex-direction: column;
  text-align: center;
`,S=t(g.default)`
  margin: 0 auto 32px auto;
`,C=t.div`
  margin-top: 12px;
`,w=t.form`
  font-size: 12px;
  margin: 24px 0;

  & input {
    text-align: center;
  }
`;export{y as default};