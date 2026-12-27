import{j as u}from"./iframe-JYef3VKo.js";import{C as e}from"./Checkbox-mxFazfwF.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DdwWbjLO.js";const v={title:"Компоненты/Checkbox",component:e,tags:["autodocs"],parameters:{docs:{description:{component:'Доступный флажок (Checkbox) с кастомной стилизацией и поддержкой состояний checked, indeterminate (aria-checked="mixed"), клавиатурного управления (Space) и контрастных тем.'}}},argTypes:{label:{control:"text",description:"Текст подписи"},description:{control:"text",description:"Поясняющий текст"},checked:{control:"boolean",description:"Состояние выбора"},isIndeterminate:{control:"boolean",description:"Промежуточное состояние"},disabled:{control:"boolean",description:"Блокировка чекбокса"},checkboxSize:{control:"select",options:["sm","md","lg"],description:"Размер"}}},r={args:{label:"Запомнить меня на этом устройстве"}},a={args:{label:"Получать ежемесячный дайджест",defaultChecked:!0}},s={args:{label:"Двухфакторная аутентификация",description:"Запрашивать код подтверждения из SMS при каждом входе с нового устройства.",defaultChecked:!0}},t={args:{label:"Выбрать все элементы (выбраны частично)",isIndeterminate:!0}},c={render:()=>u.jsxs("div",{className:"space-y-3",children:[u.jsx(e,{checkboxSize:"sm",label:"Размер Small (sm)",defaultChecked:!0}),u.jsx(e,{checkboxSize:"md",label:"Размер Medium (md)",defaultChecked:!0}),u.jsx(e,{checkboxSize:"lg",label:"Размер Large (lg)",defaultChecked:!0})]})},o={render:()=>u.jsxs("div",{className:"space-y-3",children:[u.jsx(e,{label:"Заблокировано (не активно)",disabled:!0}),u.jsx(e,{label:"Заблокировано (активно)",disabled:!0,defaultChecked:!0}),u.jsx(e,{label:"Заблокировано (indeterminate)",disabled:!0,isIndeterminate:!0})]})},y=["Default","Checked","WithDescription","IndeterminateState","Sizes","Disabled"];var d,n,l;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    label: 'Запомнить меня на этом устройстве'
  }
}`,...(l=(n=r.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var i,m,p;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    label: 'Получать ежемесячный дайджест',
    defaultChecked: true
  }
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var b,h,C;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: 'Двухфакторная аутентификация',
    description: 'Запрашивать код подтверждения из SMS при каждом входе с нового устройства.',
    defaultChecked: true
  }
}`,...(C=(h=s.parameters)==null?void 0:h.docs)==null?void 0:C.source}}};var k,x,E;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    label: 'Выбрать все элементы (выбраны частично)',
    isIndeterminate: true
  }
}`,...(E=(x=t.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};var D,S,g;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <div className="space-y-3">\r
      <Checkbox checkboxSize="sm" label="Размер Small (sm)" defaultChecked />\r
      <Checkbox checkboxSize="md" label="Размер Medium (md)" defaultChecked />\r
      <Checkbox checkboxSize="lg" label="Размер Large (lg)" defaultChecked />\r
    </div>
}`,...(g=(S=c.parameters)==null?void 0:S.docs)==null?void 0:g.source}}};var f,j,B;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div className="space-y-3">\r
      <Checkbox label="Заблокировано (не активно)" disabled />\r
      <Checkbox label="Заблокировано (активно)" disabled defaultChecked />\r
      <Checkbox label="Заблокировано (indeterminate)" disabled isIndeterminate />\r
    </div>
}`,...(B=(j=o.parameters)==null?void 0:j.docs)==null?void 0:B.source}}};export{a as Checked,r as Default,o as Disabled,t as IndeterminateState,c as Sizes,s as WithDescription,y as __namedExportsOrder,v as default};
