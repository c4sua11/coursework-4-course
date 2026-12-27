import{j as u}from"./iframe-JYef3VKo.js";import{S as e}from"./Switch-BCNjvS6V.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DdwWbjLO.js";const j={title:"Компоненты/Switch",component:e,tags:["autodocs"],parameters:{docs:{description:{component:'Доступный переключатель-тумблер по стандарту WAI-ARIA (role="switch", aria-checked). Поддерживает управление клавиатурой (Space, Enter) и плавную анимацию переключения.'}}},argTypes:{label:{control:"text",description:"Текст подписи"},description:{control:"text",description:"Поясняющий текст"},checked:{control:"boolean",description:"Состояние тумблера"},disabled:{control:"boolean",description:"Блокировка тумблера"},switchSize:{control:"select",options:["sm","md","lg"],description:"Размер"}}},r={args:{label:"Включить автоматическое сохранение"}},s={args:{label:"Тёмная тема интерфейса",defaultChecked:!0}},a={args:{label:"Режим повышенной контрастности (WCAG AAA)",description:"Увеличивает контрастность всех элементов до коэффициента не менее 7:1.",defaultChecked:!0}},t={render:()=>u.jsxs("div",{className:"space-y-4",children:[u.jsx(e,{switchSize:"sm",label:"Размер Small (sm)",defaultChecked:!0}),u.jsx(e,{switchSize:"md",label:"Размер Medium (md)",defaultChecked:!0}),u.jsx(e,{switchSize:"lg",label:"Размер Large (lg)",defaultChecked:!0})]})},c={render:()=>u.jsxs("div",{className:"space-y-4",children:[u.jsx(e,{label:"Недоступная функция (выключено)",disabled:!0}),u.jsx(e,{label:"Недоступная функция (включено)",disabled:!0,defaultChecked:!0})]})},z=["Default","Active","WithDescription","Sizes","Disabled"];var d,l,o;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    label: 'Включить автоматическое сохранение'
  }
}`,...(o=(l=r.parameters)==null?void 0:l.docs)==null?void 0:o.source}}};var i,n,m;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    label: 'Тёмная тема интерфейса',
    defaultChecked: true
  }
}`,...(m=(n=s.parameters)==null?void 0:n.docs)==null?void 0:m.source}}};var p,h,D;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    label: 'Режим повышенной контрастности (WCAG AAA)',
    description: 'Увеличивает контрастность всех элементов до коэффициента не менее 7:1.',
    defaultChecked: true
  }
}`,...(D=(h=a.parameters)==null?void 0:h.docs)==null?void 0:D.source}}};var b,C,S;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <div className="space-y-4">\r
      <Switch switchSize="sm" label="Размер Small (sm)" defaultChecked />\r
      <Switch switchSize="md" label="Размер Medium (md)" defaultChecked />\r
      <Switch switchSize="lg" label="Размер Large (lg)" defaultChecked />\r
    </div>
}`,...(S=(C=t.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};var A,E,g;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <div className="space-y-4">\r
      <Switch label="Недоступная функция (выключено)" disabled />\r
      <Switch label="Недоступная функция (включено)" disabled defaultChecked />\r
    </div>
}`,...(g=(E=c.parameters)==null?void 0:E.docs)==null?void 0:g.source}}};export{s as Active,r as Default,c as Disabled,t as Sizes,a as WithDescription,z as __namedExportsOrder,j as default};
