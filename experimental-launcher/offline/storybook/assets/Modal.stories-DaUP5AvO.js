import{r as o,j as u}from"./iframe-JYef3VKo.js";import{r as R}from"./index-jyHJLGyi.js";import{c as k}from"./utils-DdwWbjLO.js";import{B as a}from"./Button-CvVyL176.js";import{I as A}from"./Input-BMx73V1_.js";import{C as W}from"./Checkbox-mxFazfwF.js";import"./preload-helper-Dp1pzeXC.js";import"./index-7Kl7ZoE4.js";const I='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function q(n,{isOpen:e,initialFocusRef:r,finalFocusRef:s}){const m=o.useRef(null);o.useEffect(()=>{if(!e)return;typeof document<"u"&&(m.current=document.activeElement);const l=n.current;if(!l)return;const h=setTimeout(()=>{if(r!=null&&r.current){r.current.focus();return}const t=l.querySelectorAll(I);t.length>0?t[0].focus():l.focus()},16),d=t=>{if(t.key!=="Tab")return;const i=l.querySelectorAll(I);if(i.length===0){t.preventDefault();return}const f=i[0],p=i[i.length-1];t.shiftKey?(document.activeElement===f||document.activeElement===l)&&(t.preventDefault(),p.focus()):document.activeElement===p&&(t.preventDefault(),f.focus())};return document.addEventListener("keydown",d),()=>{clearTimeout(h),document.removeEventListener("keydown",d);const t=(s==null?void 0:s.current)||m.current;t&&typeof t.focus=="function"&&setTimeout(()=>t.focus(),16)}},[e,n,r,s])}const V={sm:"max-w-sm",md:"max-w-md",lg:"max-w-lg",xl:"max-w-2xl",full:"max-w-[calc(100vw-2rem)] min-h-[calc(100vh-2rem)]"},c=({isOpen:n,onClose:e,title:r,description:s,children:m,footer:l,size:C="md",closeOnOverlayClick:h=!0,closeOnEsc:d=!0,initialFocusRef:t,finalFocusRef:i,hideCloseButton:f=!1,className:p})=>{const B=o.useId(),b=r?`modal-title-${B}`:void 0,g=s?`modal-desc-${B}`:void 0,j=o.useRef(null);return q(j,{isOpen:n,initialFocusRef:t,finalFocusRef:i}),o.useEffect(()=>{if(!n||typeof document>"u")return;const E=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=E}},[n]),o.useEffect(()=>{if(!n||!d||typeof document>"u")return;const E=y=>{y.key==="Escape"&&(y.stopPropagation(),e())};return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[n,d,e]),!n||typeof document>"u"?null:R.createPortal(u.jsxs("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto","data-testid":"modal-portal",children:[u.jsx("div",{className:"fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-200 animate-in fade-in","aria-hidden":"true",onClick:h?e:void 0}),u.jsxs("div",{ref:j,role:"dialog","aria-modal":"true","aria-labelledby":b,"aria-describedby":g,tabIndex:-1,className:k("relative w-full rounded-[var(--radius)] bg-card text-card-foreground border border-border shadow-2xl","p-6 z-10 transition-all duration-200 animate-in zoom-in-95","focus:outline-none",V[C],p),children:[!f&&u.jsx("button",{type:"button",onClick:e,"aria-label":"Закрыть диалоговое окно",className:k("absolute right-4 top-4 p-1.5 rounded-[calc(var(--radius)-4px)] text-muted-foreground hover:text-foreground","hover:bg-muted transition-colors","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"),children:u.jsx("svg",{className:"w-4 h-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor","aria-hidden":"true",children:u.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})}),(r||s)&&u.jsxs("header",{className:"mb-4 pr-6",children:[r&&u.jsx("h3",{id:b,className:"text-lg font-bold tracking-tight text-foreground",children:r}),s&&u.jsx("p",{id:g,className:"text-sm text-muted-foreground mt-1 leading-relaxed",children:s})]}),u.jsx("div",{className:"text-sm text-foreground/90 leading-relaxed",children:m}),l&&u.jsx("footer",{className:"mt-6 flex items-center justify-end gap-3 pt-3 border-t",children:l})]})]}),document.body)};c.displayName="Modal";const Q={title:"Компоненты/Modal (Dialog)",component:c,tags:["autodocs"],parameters:{docs:{description:{component:'Доступный модальный диалог по спецификации W3C WAI-ARIA (role="dialog", aria-modal="true"). Реализует циклическую ловушку фокуса (FocusTrap), закрытие по Esc и бэкдропу, возврат фокуса на элемент-триггер и блокировку прокрутки страницы.'}}}},x={render:()=>{const[n,e]=o.useState(!1);return u.jsxs("div",{children:[u.jsx(a,{onClick:()=>e(!0),children:"Открыть модальное окно"}),u.jsx(c,{isOpen:n,onClose:()=>e(!1),title:"Справка по доступности",description:"Основные принципы работы с экранными дикторами и клавиатурой.",footer:u.jsxs(u.Fragment,{children:[u.jsx(a,{variant:"secondary",onClick:()=>e(!1),children:"Закрыть"}),u.jsx(a,{onClick:()=>e(!1),children:"Понятно"})]}),children:u.jsxs("div",{className:"space-y-3",children:[u.jsxs("p",{children:["Данное модальное окно удерживает фокус пользователя внутри своих границ. При нажатии клавиши ",u.jsx("code",{children:"Tab"})," на последней кнопке фокус переходит на кнопку закрытия."]}),u.jsxs("p",{children:["Нажатие клавиши ",u.jsx("code",{children:"Escape"})," мгновенно закрывает окно и возвращает фокус на исходную кнопку."]})]})})]})}},D={render:()=>{const[n,e]=o.useState(!1),r=o.useRef(null);return u.jsxs("div",{children:[u.jsx(a,{onClick:()=>e(!0),children:"Редактировать профиль"}),u.jsx(c,{isOpen:n,onClose:()=>e(!1),title:"Редактирование профиля",description:"Обновите контактную информацию вашей учетной записи.",initialFocusRef:r,footer:u.jsxs(u.Fragment,{children:[u.jsx(a,{variant:"secondary",onClick:()=>e(!1),children:"Отмена"}),u.jsx(a,{onClick:()=>e(!1),children:"Сохранить изменения"})]}),children:u.jsxs("form",{className:"space-y-4",onSubmit:s=>s.preventDefault(),children:[u.jsx(A,{ref:r,label:"Полное имя",defaultValue:"Иван Иванов",isRequired:!0}),u.jsx(A,{label:"Рабочий email",type:"email",defaultValue:"ivan@example.com",helperText:"На этот адрес будут приходить уведомления."}),u.jsx(W,{label:"Уведомлять о входах с новых устройств",defaultChecked:!0})]})})]})}},v={render:()=>{const[n,e]=o.useState(!1);return u.jsxs("div",{children:[u.jsx(a,{variant:"danger",onClick:()=>e(!0),children:"Удалить аккаунт"}),u.jsx(c,{isOpen:n,onClose:()=>e(!1),title:"Подтверждение удаления",size:"sm",footer:u.jsxs(u.Fragment,{children:[u.jsx(a,{variant:"secondary",onClick:()=>e(!1),children:"Отмена"}),u.jsx(a,{variant:"danger",onClick:()=>e(!1),children:"Да, удалить"})]}),children:u.jsx("p",{className:"text-muted-foreground",children:"Вы уверены? Все ваши сохраненные данные и настройки тем будут безвозвратно удалены."})})]})}},X=["Default","WithForm","ConfirmationDialog"];var F,O,w;x.parameters={...x.parameters,docs:{...(F=x.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return <div>\r
        <Button onClick={() => setIsOpen(true)}>Открыть модальное окно</Button>\r
\r
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Справка по доступности" description="Основные принципы работы с экранными дикторами и клавиатурой." footer={<>\r
              <Button variant="secondary" onClick={() => setIsOpen(false)}>\r
                Закрыть\r
              </Button>\r
              <Button onClick={() => setIsOpen(false)}>Понятно</Button>\r
            </>}>\r
          <div className="space-y-3">\r
            <p>\r
              Данное модальное окно удерживает фокус пользователя внутри своих границ. При нажатии\r
              клавиши <code>Tab</code> на последней кнопке фокус переходит на кнопку закрытия.\r
            </p>\r
            <p>\r
              Нажатие клавиши <code>Escape</code> мгновенно закрывает окно и возвращает фокус на\r
              исходную кнопку.\r
            </p>\r
          </div>\r
        </Modal>\r
      </div>;
  }
}`,...(w=(O=x.parameters)==null?void 0:O.docs)==null?void 0:w.source}}};var N,S,M;D.parameters={...D.parameters,docs:{...(N=D.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const initialInputRef = useRef<HTMLInputElement>(null);
    return <div>\r
        <Button onClick={() => setIsOpen(true)}>Редактировать профиль</Button>\r
\r
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Редактирование профиля" description="Обновите контактную информацию вашей учетной записи." initialFocusRef={initialInputRef} footer={<>\r
              <Button variant="secondary" onClick={() => setIsOpen(false)}>\r
                Отмена\r
              </Button>\r
              <Button onClick={() => setIsOpen(false)}>Сохранить изменения</Button>\r
            </>}>\r
          <form className="space-y-4" onSubmit={e => e.preventDefault()}>\r
            <Input ref={initialInputRef} label="Полное имя" defaultValue="Иван Иванов" isRequired />\r
            <Input label="Рабочий email" type="email" defaultValue="ivan@example.com" helperText="На этот адрес будут приходить уведомления." />\r
            <Checkbox label="Уведомлять о входах с новых устройств" defaultChecked />\r
          </form>\r
        </Modal>\r
      </div>;
  }
}`,...(M=(S=D.parameters)==null?void 0:S.docs)==null?void 0:M.source}}};var T,L,z;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return <div>\r
        <Button variant="danger" onClick={() => setIsOpen(true)}>\r
          Удалить аккаунт\r
        </Button>\r
\r
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Подтверждение удаления" size="sm" footer={<>\r
              <Button variant="secondary" onClick={() => setIsOpen(false)}>\r
                Отмена\r
              </Button>\r
              <Button variant="danger" onClick={() => setIsOpen(false)}>\r
                Да, удалить\r
              </Button>\r
            </>}>\r
          <p className="text-muted-foreground">\r
            Вы уверены? Все ваши сохраненные данные и настройки тем будут безвозвратно удалены.\r
          </p>\r
        </Modal>\r
      </div>;
  }
}`,...(z=(L=v.parameters)==null?void 0:L.docs)==null?void 0:z.source}}};export{v as ConfirmationDialog,x as Default,D as WithForm,X as __namedExportsOrder,Q as default};
