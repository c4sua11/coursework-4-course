import{S as f}from"./Select-7oboGBN7.js";import"./iframe-JYef3VKo.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DdwWbjLO.js";const n=[{value:"react",label:"React.js"},{value:"vue",label:"Vue.js"},{value:"svelte",label:"Svelte"},{value:"angular",label:"Angular",disabled:!0},{value:"solid",label:"Solid.js"}],q={title:"Компоненты/Select (Listbox)",component:f,tags:["autodocs"],parameters:{docs:{description:{component:"Доступный кастомный выпадающий список по стандарту W3C WAI-ARIA Listbox Pattern. Реализует навигацию стрелками вверх/вниз, Home/End, выбор клавишами Enter/Space, закрытие по Escape и клику снаружи."}}},argTypes:{label:{control:"text",description:"Подпись поля"},placeholder:{control:"text",description:"Текст плейсхолдера"},helperText:{control:"text",description:"Пояснение"},error:{control:"text",description:"Сообщение об ошибке"},disabled:{control:"boolean",description:"Блокировка компонента"},isRequired:{control:"boolean",description:"Обязательное поле"}}},e={args:{label:"Основной стек фронтенда",options:n,placeholder:"Выберите технологию..."}},r={args:{label:"Тема оформления",defaultValue:"vue",options:n}},a={args:{label:"Роль в команде",placeholder:"Выберите должность...",options:[{value:"dev",label:"Frontend Developer"},{value:"qa",label:"QA Engineer"},{value:"design",label:"UI/UX Designer"}],helperText:"Роль определяет уровень доступа к внутренним проектам."}},l={args:{label:"Регион доставки",placeholder:"Выберите город...",options:[{value:"msk",label:"Москва"},{value:"spb",label:"Санкт-Петербург"}],error:"Пожалуйста, выберите город из списка",isRequired:!0}},o={args:{label:"Часовой пояс",placeholder:"Выберите часовой пояс...",options:Array.from({length:20},(T,u)=>({value:`gmt-${u}`,label:`UTC ${u>=10?"+":"+0"}${u}:00 (Город ${u+1})`}))}},s={args:{label:"Заблокированный выбор",options:n,defaultValue:"react",disabled:!0}},O=["Default","WithPreselected","WithHelperText","WithError","LongList","Disabled"];var t,c,p;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    label: 'Основной стек фронтенда',
    options: sampleOptions,
    placeholder: 'Выберите технологию...'
  }
}`,...(p=(c=e.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var i,d,m;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    label: 'Тема оформления',
    defaultValue: 'vue',
    options: sampleOptions
  }
}`,...(m=(d=r.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var E,b,g;a.parameters={...a.parameters,docs:{...(E=a.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    label: 'Роль в команде',
    placeholder: 'Выберите должность...',
    options: [{
      value: 'dev',
      label: 'Frontend Developer'
    }, {
      value: 'qa',
      label: 'QA Engineer'
    }, {
      value: 'design',
      label: 'UI/UX Designer'
    }],
    helperText: 'Роль определяет уровень доступа к внутренним проектам.'
  }
}`,...(g=(b=a.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var v,D,h;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: 'Регион доставки',
    placeholder: 'Выберите город...',
    options: [{
      value: 'msk',
      label: 'Москва'
    }, {
      value: 'spb',
      label: 'Санкт-Петербург'
    }],
    error: 'Пожалуйста, выберите город из списка',
    isRequired: true
  }
}`,...(h=(D=l.parameters)==null?void 0:D.docs)==null?void 0:h.source}}};var A,B,F;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    label: 'Часовой пояс',
    placeholder: 'Выберите часовой пояс...',
    options: Array.from({
      length: 20
    }, (_, i) => ({
      value: \`gmt-\${i}\`,
      label: \`UTC \${i >= 10 ? '+' : '+0'}\${i}:00 (Город \${i + 1})\`
    }))
  }
}`,...(F=(B=o.parameters)==null?void 0:B.docs)==null?void 0:F.source}}};var x,C,S;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: 'Заблокированный выбор',
    options: sampleOptions,
    defaultValue: 'react',
    disabled: true
  }
}`,...(S=(C=s.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};export{e as Default,s as Disabled,o as LongList,l as WithError,a as WithHelperText,r as WithPreselected,O as __namedExportsOrder,q as default};
