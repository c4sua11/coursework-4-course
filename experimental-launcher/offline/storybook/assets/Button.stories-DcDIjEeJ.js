import{j as r}from"./iframe-JYef3VKo.js";import{B as e}from"./Button-CvVyL176.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DdwWbjLO.js";const _={title:"Компоненты/Button",component:e,tags:["autodocs"],parameters:{docs:{description:{component:"Доступная кнопка с поддержкой тем, фокус-колец по стандарту WCAG 2.4.7, состояний загрузки (aria-busy) и вариантов оформления."}}},argTypes:{variant:{control:"select",options:["primary","secondary","outline","ghost","danger"],description:"Стилевой вариант кнопки"},size:{control:"select",options:["sm","md","lg"],description:"Размер кнопки"},isLoading:{control:"boolean",description:"Индикатор выполнения операции"},disabled:{control:"boolean",description:"Блокировка кнопки"},fullWidth:{control:"boolean",description:"Растянуть на всю ширину"}}},n={args:{children:"Основное действие",variant:"primary",size:"md"}},s={args:{children:"Вторичное действие",variant:"secondary",size:"md"}},u={args:{children:"Контурная кнопка",variant:"outline",size:"md"}},a={args:{children:"Прозрачная кнопка",variant:"ghost",size:"md"}},o={args:{children:"Удалить объект",variant:"danger",size:"md"}},t={render:()=>r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx(e,{size:"sm",children:"Small (sm)"}),r.jsx(e,{size:"md",children:"Medium (md)"}),r.jsx(e,{size:"lg",children:"Large (lg)"})]})},i={render:()=>r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx(e,{isLoading:!0,loadingText:"Сохранение данных...",children:"Сохранить"}),r.jsx(e,{isLoading:!0,variant:"secondary",children:"Загрузка"}),r.jsx(e,{isLoading:!0,variant:"danger",loadingText:"Удаление...",children:"Удалить"})]})},d={render:()=>r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx(e,{leftIcon:r.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:r.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 4v16m8-8H4"})}),children:"Создать проект"}),r.jsx(e,{variant:"secondary",rightIcon:r.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:r.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5l7 7-7 7"})}),children:"Далее"})]})},c={args:{children:"Неактивная кнопка",disabled:!0}},R=["Primary","Secondary","Outline","Ghost","Danger","Sizes","LoadingState","WithIcons","Disabled"];var l,m,p;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    children: 'Основное действие',
    variant: 'primary',
    size: 'md'
  }
}`,...(p=(m=n.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var g,h,v;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    children: 'Вторичное действие',
    variant: 'secondary',
    size: 'md'
  }
}`,...(v=(h=s.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var x,B,j;u.parameters={...u.parameters,docs:{...(x=u.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    children: 'Контурная кнопка',
    variant: 'outline',
    size: 'md'
  }
}`,...(j=(B=u.parameters)==null?void 0:B.docs)==null?void 0:j.source}}};var D,z,L;a.parameters={...a.parameters,docs:{...(D=a.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    children: 'Прозрачная кнопка',
    variant: 'ghost',
    size: 'md'
  }
}`,...(L=(z=a.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};var E,S,f;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    children: 'Удалить объект',
    variant: 'danger',
    size: 'md'
  }
}`,...(f=(S=o.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};var k,y,A;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-3">\r
      <Button size="sm">Small (sm)</Button>\r
      <Button size="md">Medium (md)</Button>\r
      <Button size="lg">Large (lg)</Button>\r
    </div>
}`,...(A=(y=t.parameters)==null?void 0:y.docs)==null?void 0:A.source}}};var N,b,C;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-3">\r
      <Button isLoading loadingText="Сохранение данных...">\r
        Сохранить\r
      </Button>\r
      <Button isLoading variant="secondary">\r
        Загрузка\r
      </Button>\r
      <Button isLoading variant="danger" loadingText="Удаление...">\r
        Удалить\r
      </Button>\r
    </div>
}`,...(C=(b=i.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var w,F,W;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-3">\r
      <Button leftIcon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">\r
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />\r
          </svg>}>\r
        Создать проект\r
      </Button>\r
      <Button variant="secondary" rightIcon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">\r
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />\r
          </svg>}>\r
        Далее\r
      </Button>\r
    </div>
}`,...(W=(F=d.parameters)==null?void 0:F.docs)==null?void 0:W.source}}};var I,M,T;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    children: 'Неактивная кнопка',
    disabled: true
  }
}`,...(T=(M=c.parameters)==null?void 0:M.docs)==null?void 0:T.source}}};export{o as Danger,c as Disabled,a as Ghost,i as LoadingState,u as Outline,n as Primary,s as Secondary,t as Sizes,d as WithIcons,R as __namedExportsOrder,_ as default};
