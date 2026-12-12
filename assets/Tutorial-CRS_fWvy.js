import{t as e}from"./Button-DHdXMTkQ.js";import{C as t,Ct as n,E as r,Ft as i,It as a,Mt as o,Qt as s,S as c,St as l,Tt as u,Z as d,bn as f,cn as p,in as m,jt as h,ln as g,p as _,rn as v,sn as y,tn as b,wt as x,y as S}from"./index-BqrMt7sF.js";import{t as C}from"./Typography-HTmTcfG6.js";import{t as w}from"./Disclaimer-C9IQ3rTg.js";import{n as T,r as E,t as D}from"./RadioGroup-CRWEYSZt.js";import{t as O}from"./TextField-D0I7LNVK.js";g();var k=f(y());s(),a(),h();var ee={root:{},horizontal:{paddingLeft:8,paddingRight:8},vertical:{},alternativeLabel:{flex:1,position:`relative`},completed:{}},A=k.forwardRef(function(e,t){var n=e.active,r=n!==void 0&&n,a=e.alternativeLabel,o=e.children,s=e.classes,c=e.className,l=e.completed,u=l!==void 0&&l,d=e.connector,f=e.disabled,m=f!==void 0&&f,h=e.expanded,g=h!==void 0&&h,_=e.index,v=e.last,y=e.orientation,x=p(e,[`active`,`alternativeLabel`,`children`,`classes`,`className`,`completed`,`connector`,`disabled`,`expanded`,`index`,`last`,`orientation`]),S=d?k.cloneElement(d,{orientation:y,alternativeLabel:a,index:_,active:r,completed:u,disabled:m}):null,C=k.createElement(`div`,b({className:i(s.root,s[y],c,a&&s.alternativeLabel,u&&s.completed),ref:t},x),S&&a&&_!==0?S:null,k.Children.map(o,function(e){return k.isValidElement(e)?k.cloneElement(e,b({active:r,alternativeLabel:a,completed:u,disabled:m,expanded:g,last:v,icon:_+1,orientation:y},e.props)):null}));return S&&!a&&_!==0?k.createElement(k.Fragment,null,S,C):C}),j=o(ee,{name:`MuiStep`})(A);n();var M=l(k.createElement(`path`,{d:`M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z`}),`CheckCircle`);n();var N=l(k.createElement(`path`,{d:`M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z`}),`Warning`);a(),h(),x();var P=function(e){return{root:{display:`block`,color:e.palette.text.disabled,"&$completed":{color:e.palette.primary.main},"&$active":{color:e.palette.primary.main},"&$error":{color:e.palette.error.main}},text:{fill:e.palette.primary.contrastText,fontSize:e.typography.caption.fontSize,fontFamily:e.typography.fontFamily},active:{},completed:{},error:{}}},F=k.createElement(`circle`,{cx:`12`,cy:`12`,r:`12`}),I=k.forwardRef(function(e,t){var n=e.completed,r=n!==void 0&&n,a=e.icon,o=e.active,s=o!==void 0&&o,c=e.error,l=c!==void 0&&c,d=e.classes;if(typeof a==`number`||typeof a==`string`){var f=i(d.root,s&&d.active,l&&d.error,r&&d.completed);return l?k.createElement(N,{className:f,ref:t}):r?k.createElement(M,{className:f,ref:t}):k.createElement(u,{className:f,ref:t},F,k.createElement(`text`,{className:d.text,x:`12`,y:`16`,textAnchor:`middle`},a))}return a}),L=o(P,{name:`MuiStepIcon`})(I);g(),a(),h();var R=function(e){return{root:{display:`flex`,alignItems:`center`,"&$alternativeLabel":{flexDirection:`column`},"&$disabled":{cursor:`default`}},horizontal:{},vertical:{},label:{color:e.palette.text.secondary,"&$active":{color:e.palette.text.primary,fontWeight:500},"&$completed":{color:e.palette.text.primary,fontWeight:500},"&$alternativeLabel":{textAlign:`center`,marginTop:16},"&$error":{color:e.palette.error.main}},active:{},completed:{},error:{},disabled:{},iconContainer:{flexShrink:0,display:`flex`,paddingRight:8,"&$alternativeLabel":{paddingRight:0}},alternativeLabel:{},labelContainer:{width:`100%`}}},z=k.forwardRef(function(e,t){var n=e.active,r=n!==void 0&&n,a=e.alternativeLabel,o=a!==void 0&&a,s=e.children,c=e.classes,l=e.className,u=e.completed,d=u!==void 0&&u,f=e.disabled,m=f!==void 0&&f,h=e.error,g=h!==void 0&&h;e.expanded;var _=e.icon;e.last;var v=e.optional,y=e.orientation,x=y===void 0?`horizontal`:y,S=e.StepIconComponent,w=e.StepIconProps,T=p(e,[`active`,`alternativeLabel`,`children`,`classes`,`className`,`completed`,`disabled`,`error`,`expanded`,`icon`,`last`,`optional`,`orientation`,`StepIconComponent`,`StepIconProps`]),E=S;return _&&!E&&(E=L),k.createElement(`span`,b({className:i(c.root,c[x],l,m&&c.disabled,o&&c.alternativeLabel,g&&c.error),ref:t},T),_||E?k.createElement(`span`,{className:i(c.iconContainer,o&&c.alternativeLabel)},k.createElement(E,b({completed:d,active:r,error:g,icon:_},w))):null,k.createElement(`span`,{className:c.labelContainer},s?k.createElement(C,{variant:`body2`,component:`span`,display:`block`,className:i(c.label,o&&c.alternativeLabel,d&&c.completed,r&&c.active,g&&c.error)},s):null,v))});z.muiName=`StepLabel`;var B=o(R,{name:`MuiStepLabel`})(z);g(),a(),h();var V=function(e){return{root:{flex:`1 1 auto`},horizontal:{},vertical:{marginLeft:12,padding:`0 0 8px`},alternativeLabel:{position:`absolute`,top:12,left:`calc(-50% + 20px)`,right:`calc(50% + 20px)`},active:{},completed:{},disabled:{},line:{display:`block`,borderColor:e.palette.type===`light`?e.palette.grey[400]:e.palette.grey[600]},lineHorizontal:{borderTopStyle:`solid`,borderTopWidth:1},lineVertical:{borderLeftStyle:`solid`,borderLeftWidth:1,minHeight:24}}},H=k.forwardRef(function(e,t){var n=e.active,r=e.alternativeLabel,a=r!==void 0&&r,o=e.classes,s=e.className,c=e.completed,l=e.disabled;e.index;var u=e.orientation,d=u===void 0?`horizontal`:u,f=p(e,[`active`,`alternativeLabel`,`classes`,`className`,`completed`,`disabled`,`index`,`orientation`]);return k.createElement(`div`,b({className:i(o.root,o[d],s,a&&o.alternativeLabel,n&&o.active,c&&o.completed,l&&o.disabled),ref:t},f),k.createElement(`span`,{className:i(o.line,{horizontal:o.lineHorizontal,vertical:o.lineVertical}[d])}))}),U=o(V,{name:`MuiStepConnector`})(H);g(),a(),h();var W={root:{display:`flex`,padding:24},horizontal:{flexDirection:`row`,alignItems:`center`},vertical:{flexDirection:`column`},alternativeLabel:{alignItems:`flex-start`}},G=k.createElement(U,null),te=k.forwardRef(function(e,t){var n=e.activeStep,r=n===void 0?0:n,a=e.alternativeLabel,o=a!==void 0&&a,s=e.children,c=e.classes,l=e.className,u=e.connector,f=u===void 0?G:u,m=e.nonLinear,h=m!==void 0&&m,g=e.orientation,_=g===void 0?`horizontal`:g,v=p(e,[`activeStep`,`alternativeLabel`,`children`,`classes`,`className`,`connector`,`nonLinear`,`orientation`]),y=k.isValidElement(f)?k.cloneElement(f,{orientation:_}):null,x=k.Children.toArray(s),S=x.map(function(e,t){var n={index:t,active:!1,completed:!1,disabled:!1};return r===t?n.active=!0:!h&&r>t?n.completed=!0:!h&&r<t&&(n.disabled=!0),k.cloneElement(e,b({alternativeLabel:o,connector:y,last:t+1===x.length,orientation:_},n,e.props))});return k.createElement(d,b({square:!0,elevation:0,className:i(c.root,c[_],l,o&&c.alternativeLabel),ref:t},v),S)}),K=o(W,{name:`MuiStepper`})(te),q=`data:image/svg+xml,%3csvg%20height='512pt'%20viewBox='0%200%20512%20512'%20width='512pt'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m368%20272h-224c-8.832031%200-16-7.167969-16-16s7.167969-16%2016-16h224c8.832031%200%2016%207.167969%2016%2016s-7.167969%2016-16%2016zm0%200'/%3e%3cpath%20d='m256%20384c-8.832031%200-16-7.167969-16-16v-224c0-8.832031%207.167969-16%2016-16s16%207.167969%2016%2016v224c0%208.832031-7.167969%2016-16%2016zm0%200'/%3e%3cpath%20d='m453.332031%20512h-394.664062c-32.363281%200-58.667969-26.304688-58.667969-58.667969v-394.664062c0-32.363281%2026.304688-58.667969%2058.667969-58.667969h394.664062c32.363281%200%2058.667969%2026.304688%2058.667969%2058.667969v394.664062c0%2032.363281-26.304688%2058.667969-58.667969%2058.667969zm-394.664062-480c-14.699219%200-26.667969%2011.96875-26.667969%2026.667969v394.664062c0%2014.699219%2011.96875%2026.667969%2026.667969%2026.667969h394.664062c14.699219%200%2026.667969-11.96875%2026.667969-26.667969v-394.664062c0-14.699219-11.96875-26.667969-26.667969-26.667969zm0%200'/%3e%3c/svg%3e`,J=()=>window.matchMedia(`(display-mode: standalone)`).matches||/\bmode=standalone\b/.test(window.location.hash)||window.location.hostname===`localhost`,Y=()=>{let[e,t]=(0,k.useState)(null),[n]=(0,k.useState)(J());return(0,k.useEffect)(()=>{let e=e=>{e.preventDefault(),t(e)},n=e=>{e.preventDefault(),t(null)};return window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),{prompt:e,promptToInstall:()=>e?e.prompt():Promise.reject(Error(`Tried installing before browser sent "beforeinstallprompt" event`)),isInstalled:n}},X=c(),Z=()=>{let{t}=m(`tutorial`),{prompt:n,promptToInstall:r}=Y(),i=(0,k.useCallback)(()=>{n&&r()},[n,r]);return(0,X.jsxs)(Q,{children:[(0,X.jsx)(ne,{src:q}),(0,X.jsx)(`div`,{children:t(`add_to_home_screen.message.add_to_home_screen_first`)}),(0,X.jsx)(`div`,{children:t(`add_to_home_screen.message.to_act_as_an_app`)}),(0,X.jsxs)(ie,{children:[(0,X.jsx)(`div`,{children:`IOS`}),(0,X.jsx)(`div`,{children:t(`add_to_home_screen.step.ios`)}),(0,X.jsx)(`div`,{children:`Android`}),(0,X.jsx)(`div`,{children:t(`add_to_home_screen.step.android`)}),n&&(0,X.jsx)(re,{children:(0,X.jsx)(e,{variant:`contained`,onClick:i,children:t(`global:button.install`)})})]})]})},Q=t.div`
  display: flex;
  width: 100%;
  min-height: 100%;
  justify-content: center;
  vertical-align: middle;
  flex-direction: column;
  text-align: center;
`,ne=t.img`
  width: 100px;
  margin: 0 auto 32px auto;
`,re=t.div`
  margin-top: 12px;
`,ie=t.div`
  font-size: 12px;
  margin: 24px 0;
`,ae=()=>{let{t:e}=m(`tutorial`);return(0,X.jsxs)(oe,{children:[(0,X.jsx)(`h2`,{children:e(`disclaimer.name`)}),(0,X.jsx)(w,{})]})},oe=t.div`
  width: 100%;
  text-align: center;

  & p {
    padding: 0 16px;
    font-size: 12px;
  }
`,$=()=>{let{t:e}=m(`tutorial`),{language:t,setLanguage:n}=_();return(0,X.jsxs)(se,{children:[(0,X.jsx)(`h2`,{children:e(`language.name`)}),(0,X.jsxs)(ce,{"aria-label":`language`,name:`language`,value:t,onChange:e=>{n(e.target.value)},children:[(0,X.jsx)(E,{value:v[`ZH-HK`],control:(0,X.jsx)(T,{}),label:`繁體中文`}),(0,X.jsx)(E,{value:v.EN,control:(0,X.jsx)(T,{}),label:`English`})]})]})},se=t.div`
  width: 100%;
  text-align: center;

  & p {
    padding: 0 16px;
    font-size: 12px;
  }

  & input {
    text-align: center;
  }
`,ce=t(D)`
  &.MuiFormGroup-root {
    display: block;
  }
`,le=({value:e,onChange:t})=>{let{t:n}=m(`tutorial`);return(0,X.jsxs)(ue,{children:[(0,X.jsxs)(`h2`,{children:[n(`setup_password.name`),`(`,n(`global:form.optional`),`)`]}),(0,X.jsx)(`p`,{children:n(`setup_password.message.password_usage`)}),(0,X.jsx)(O,{type:`password`,autoComplete:`new-password`,value:e,onChange:e=>{t(e.target.value)}})]})},ue=t.div`
  width: 100%;
  text-align: center;

  & p {
    padding: 0 16px;
    font-size: 12px;
  }

  & input {
    text-align: center;
  }
`,de=({t:e,password:t,setPassword:n})=>[{key:`LANGUAGE`,name:e(`language.name`),nextButtonText:e(`global:button.next_page`),component:(0,X.jsx)($,{})},{key:`ADD_TO_HOME_SCREEN`,name:e(`add_to_home_screen.name`),nextButtonText:e(`global:button.complete`),component:(0,X.jsx)(Z,{})},{key:`DISCLAIMER`,name:e(`disclaimer.name`),nextButtonText:e(`disclaimer.accept`),component:(0,X.jsx)(ae,{})},{key:`SET_UP_PASSWORD`,name:e(`setup_password.name`),nextButtonText:r(t)?e(`global:button.skip`):e(`global:button.set`),component:(0,X.jsx)(le,{value:t,onChange:n})}],fe=({setFinishedTutorial:t})=>{let{t:n}=m(`tutorial`),{initPassword:i}=S(),[a,o]=(0,k.useState)(0),[s,c]=(0,k.useState)(``),{activeStepComponent:{component:l,nextButtonText:u},isLastStep:d,allStep:f}=(0,k.useMemo)(()=>{let e=de({password:s,setPassword:c,t:n});return{allStep:e,activeStepComponent:e[a]||{},isLastStep:a===e.length-1}},[a,s,c,n]);return(0,X.jsxs)(pe,{children:[(0,X.jsx)(K,{activeStep:a,alternativeLabel:!0,children:f.map(({key:e,name:t})=>(0,X.jsx)(j,{children:(0,X.jsx)(B,{children:t})},e))}),(0,X.jsx)(me,{children:l}),(0,X.jsxs)(he,{children:[(0,X.jsx)(e,{disabled:a===0,onClick:()=>{o(e=>e-1)},children:n(`global:button.last_page`)}),(0,X.jsx)(e,{variant:`contained`,color:`secondary`,onClick:()=>{d?(!r(s)&&i(s),t(!0)):o(e=>e+1)},children:u||n(d?`global:button.complete`:`global:button.next_page`)})]})]})},pe=t.div`
  width: 100%;
  height: 100%;
  background-color: #fff;
  display: flex;
  flex-direction: column;
`,me=t.div`
  height: 100%;
  overflow: auto;
`,he=t.div`
  flex-shrink: 0;
  padding: 32px 24px;
  display: flex;
  justify-content: space-between;
`;export{fe as default};