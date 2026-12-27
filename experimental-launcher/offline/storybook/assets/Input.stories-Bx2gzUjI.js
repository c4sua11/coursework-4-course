import{j as u}from"./iframe-JYef3VKo.js";import{I as e}from"./Input-BMx73V1_.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DdwWbjLO.js";const N={title:"Компоненты/Input",component:e,tags:["autodocs"],parameters:{docs:{description:{component:'Доступное поле ввода данных. Обеспечивает семантическую связку label, helperText и сообщений об ошибках через WAI-ARIA атрибуты (aria-describedby, aria-invalid, role="alert").'}}},argTypes:{label:{control:"text",description:"Текст подписи поля"},helperText:{control:"text",description:"Поясняющий текст"},error:{control:"text",description:"Текст ошибки валидации"},inputSize:{control:"select",options:["sm","md","lg"],description:"Размер поля ввода"},disabled:{control:"boolean",description:"Блокировка поля"},isRequired:{control:"boolean",description:"Обязательное поле"},fullWidth:{control:"boolean",description:"Растянуть по ширине"}}},r={args:{label:"Имя пользователя",placeholder:"Введите ваше имя"}},a={args:{label:"Электронная почта",placeholder:"example@domain.com",helperText:"Мы не передаем ваши данные третьим лицам."}},s={args:{label:"Пароль",type:"password",defaultValue:"123",error:"Пароль должен содержать не менее 8 символов"}},l={args:{label:"Номер телефона",placeholder:"+7 (999) 000-00-00",isRequired:!0}},o={render:()=>u.jsxs("div",{className:"space-y-4 max-w-sm",children:[u.jsx(e,{label:"Поиск по сайту",placeholder:"Поиск компонентов...",leftElement:u.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:u.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"})})}),u.jsx(e,{label:"Стоимость",placeholder:"0.00",rightElement:u.jsx("span",{className:"text-xs font-semibold",children:"₽/мес"})})]})},t={render:()=>u.jsxs("div",{className:"space-y-4 max-w-sm",children:[u.jsx(e,{label:"Размер Small (sm)",inputSize:"sm",placeholder:"Компактное поле"}),u.jsx(e,{label:"Размер Medium (md)",inputSize:"md",placeholder:"Стандартное поле"}),u.jsx(e,{label:"Размер Large (lg)",inputSize:"lg",placeholder:"Крупное поле"})]})},n={args:{label:"Заблокированное поле",value:"Значение нельзя изменить",disabled:!0}},R=["Default","WithHelperText","WithError","RequiredField","WithIcons","Sizes","Disabled"];var c,i,d;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: 'Имя пользователя',
    placeholder: 'Введите ваше имя'
  }
}`,...(d=(i=r.parameters)==null?void 0:i.docs)==null?void 0:d.source}}};var p,m,h;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    label: 'Электронная почта',
    placeholder: 'example@domain.com',
    helperText: 'Мы не передаем ваши данные третьим лицам.'
  }
}`,...(h=(m=a.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var E,x,b;s.parameters={...s.parameters,docs:{...(E=s.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    label: 'Пароль',
    type: 'password',
    defaultValue: '123',
    error: 'Пароль должен содержать не менее 8 символов'
  }
}`,...(b=(x=s.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var g,D,C;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: 'Номер телефона',
    placeholder: '+7 (999) 000-00-00',
    isRequired: true
  }
}`,...(C=(D=l.parameters)==null?void 0:D.docs)==null?void 0:C.source}}};var F,B,S;o.parameters={...o.parameters,docs:{...(F=o.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <div className="space-y-4 max-w-sm">\r
      <Input label="Поиск по сайту" placeholder="Поиск компонентов..." leftElement={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">\r
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />\r
          </svg>} />\r
      <Input label="Стоимость" placeholder="0.00" rightElement={<span className="text-xs font-semibold">₽/мес</span>} />\r
    </div>
}`,...(S=(B=o.parameters)==null?void 0:B.docs)==null?void 0:S.source}}};var f,j,v;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div className="space-y-4 max-w-sm">\r
      <Input label="Размер Small (sm)" inputSize="sm" placeholder="Компактное поле" />\r
      <Input label="Размер Medium (md)" inputSize="md" placeholder="Стандартное поле" />\r
      <Input label="Размер Large (lg)" inputSize="lg" placeholder="Крупное поле" />\r
    </div>
}`,...(v=(j=t.parameters)==null?void 0:j.docs)==null?void 0:v.source}}};var I,z,A;n.parameters={...n.parameters,docs:{...(I=n.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    label: 'Заблокированное поле',
    value: 'Значение нельзя изменить',
    disabled: true
  }
}`,...(A=(z=n.parameters)==null?void 0:z.docs)==null?void 0:A.source}}};export{r as Default,n as Disabled,l as RequiredField,t as Sizes,s as WithError,a as WithHelperText,o as WithIcons,R as __namedExportsOrder,N as default};
