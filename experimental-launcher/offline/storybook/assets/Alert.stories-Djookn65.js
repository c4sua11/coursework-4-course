import{j as u}from"./iframe-JYef3VKo.js";import{A as r}from"./Alert-CFx2jovD.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DdwWbjLO.js";const y={title:"Компоненты/Alert",component:r,tags:["autodocs"],parameters:{docs:{description:{component:'Доступный компонент уведомлений (Alert). Реализует стандарты WAI-ARIA Live Regions: для ошибок и предупреждений используется role="alert" с aria-live="assertive", а для информационных и успешных статусов — role="status" с aria-live="polite".'}}},argTypes:{status:{control:"select",options:["info","success","warning","error"],description:"Семантический статус уведомления"},title:{control:"text",description:"Заголовок"},children:{control:"text",description:"Текст сообщения"},hideIcon:{control:"boolean",description:"Скрыть иконку"}}},e={args:{status:"info",title:"Доступно обновление",children:"Вышла новая версия дизайн-системы v1.2. Ознакомьтесь со списком изменений."}},s={args:{status:"success",title:"Изменения сохранены",children:"Все параметры темы оформления успешно применены к профилю."}},t={args:{status:"warning",title:"Низкий уровень контраста",children:"Выбранная пользовательская цветовая схема может затруднить чтение текста."}},n={args:{status:"error",title:"Ошибка аутентификации",children:"Не удалось проверить цифровую подпись сессии. Повторите попытку входа."}},o={args:{status:"info",title:"Временное уведомление",children:"Это сообщение можно закрыть нажатием на крестик или клавишей Enter/Space.",onClose:()=>alert("Уведомление закрыто!")}},a={render:()=>u.jsxs("div",{className:"space-y-4 max-w-xl",children:[u.jsx(r,{status:"info",title:"Информационное сообщение",onClose:()=>{},children:"Полезная подсказка о работе интерфейса."}),u.jsx(r,{status:"success",title:"Успешная операция",onClose:()=>{},children:"Транзакция успешно обработана."}),u.jsx(r,{status:"warning",title:"Предупреждение системы",onClose:()=>{},children:"Срок действия сессии истекает через 5 минут."}),u.jsx(r,{status:"error",title:"Критическая ошибка",onClose:()=>{},children:"Не удалось соединиться с сервером базы данных."})]})},R=["Info","Success","Warning","ErrorAlert","Closable","AllStatuses"];var c,l,i;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    status: 'info',
    title: 'Доступно обновление',
    children: 'Вышла новая версия дизайн-системы v1.2. Ознакомьтесь со списком изменений.'
  }
}`,...(i=(l=e.parameters)==null?void 0:l.docs)==null?void 0:i.source}}};var E,d,D;s.parameters={...s.parameters,docs:{...(E=s.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    status: 'success',
    title: 'Изменения сохранены',
    children: 'Все параметры темы оформления успешно применены к профилю.'
  }
}`,...(D=(d=s.parameters)==null?void 0:d.docs)==null?void 0:D.source}}};var p,C,A;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    status: 'warning',
    title: 'Низкий уровень контраста',
    children: 'Выбранная пользовательская цветовая схема может затруднить чтение текста.'
  }
}`,...(A=(C=t.parameters)==null?void 0:C.docs)==null?void 0:A.source}}};var m,F,g;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    status: 'error',
    title: 'Ошибка аутентификации',
    children: 'Не удалось проверить цифровую подпись сессии. Повторите попытку входа.'
  }
}`,...(g=(F=n.parameters)==null?void 0:F.docs)==null?void 0:g.source}}};var B,h,x;o.parameters={...o.parameters,docs:{...(B=o.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    status: 'info',
    title: 'Временное уведомление',
    children: 'Это сообщение можно закрыть нажатием на крестик или клавишей Enter/Space.',
    onClose: () => alert('Уведомление закрыто!')
  }
}`,...(x=(h=o.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var f,S,v;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <div className="space-y-4 max-w-xl">\r
      <Alert status="info" title="Информационное сообщение" onClose={() => {}}>\r
        Полезная подсказка о работе интерфейса.\r
      </Alert>\r
      <Alert status="success" title="Успешная операция" onClose={() => {}}>\r
        Транзакция успешно обработана.\r
      </Alert>\r
      <Alert status="warning" title="Предупреждение системы" onClose={() => {}}>\r
        Срок действия сессии истекает через 5 минут.\r
      </Alert>\r
      <Alert status="error" title="Критическая ошибка" onClose={() => {}}>\r
        Не удалось соединиться с сервером базы данных.\r
      </Alert>\r
    </div>
}`,...(v=(S=a.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};export{a as AllStatuses,o as Closable,n as ErrorAlert,e as Info,s as Success,t as Warning,R as __namedExportsOrder,y as default};
