import{u as m,j as r}from"./iframe-JYef3VKo.js";import{g as p,c as b,a as x}from"./contrast-ByuWlws0.js";import"./preload-helper-Dp1pzeXC.js";const h={name:"light",colors:{background:"#ffffff",foreground:"#0f172a",card:"#ffffff",cardForeground:"#0f172a",popover:"#ffffff",popoverForeground:"#0f172a",primary:"#1d4ed8",primaryForeground:"#ffffff",secondary:"#f1f5f9",secondaryForeground:"#0f172a",muted:"#f8fafc",mutedForeground:"#475569",accent:"#e0e7ff",accentForeground:"#1e1b4b",destructive:"#b91c1c",destructiveForeground:"#ffffff",success:"#15803d",successForeground:"#ffffff",warning:"#b45309",warningForeground:"#ffffff",border:"#cbd5e1",input:"#cbd5e1",ring:"#1d4ed8"},radii:{none:"0px",sm:"0.25rem",md:"0.5rem",lg:"0.75rem",full:"9999px"},focus:{outlineWidth:"2px",outlineStyle:"solid",outlineOffset:"2px"}},v={name:"dark",colors:{background:"#090d16",foreground:"#f8fafc",card:"#0f172a",cardForeground:"#f8fafc",popover:"#0f172a",popoverForeground:"#f8fafc",primary:"#3b82f6",primaryForeground:"#050811",secondary:"#1e293b",secondaryForeground:"#f8fafc",muted:"#1e293b",mutedForeground:"#94a3b8",accent:"#1e293b",accentForeground:"#f8fafc",destructive:"#ef4444",destructiveForeground:"#050811",success:"#22c55e",successForeground:"#050811",warning:"#f59e0b",warningForeground:"#050811",border:"#334155",input:"#334155",ring:"#60a5fa"},radii:{none:"0px",sm:"0.25rem",md:"0.5rem",lg:"0.75rem",full:"9999px"},focus:{outlineWidth:"2px",outlineStyle:"solid",outlineOffset:"2px"}},y={name:"high-contrast",colors:{background:"#000000",foreground:"#ffffff",card:"#000000",cardForeground:"#ffffff",popover:"#000000",popoverForeground:"#ffffff",primary:"#ffff00",primaryForeground:"#000000",secondary:"#000000",secondaryForeground:"#ffffff",muted:"#121212",mutedForeground:"#ffffff",accent:"#00ffff",accentForeground:"#000000",destructive:"#ff7575",destructiveForeground:"#000000",success:"#00ff66",successForeground:"#000000",warning:"#ffff00",warningForeground:"#000000",border:"#ffffff",input:"#ffffff",ring:"#ffff00"},radii:{none:"0px",sm:"2px",md:"2px",lg:"2px",full:"2px"},focus:{outlineWidth:"3px",outlineStyle:"solid",outlineOffset:"3px"}},c={light:h,dark:v,"high-contrast":y},w={title:"Дизайн-система/Токены и Контрастность",parameters:{docs:{description:{component:"Таблица семантических дизайн-токенов текущей темы с автоматическим расчетом контрастности по спецификации W3C WCAG 2.1."}}}},s={render:()=>{const{resolvedTheme:u,isHighContrast:i}=m(),e=c[u]||c.light,l=[{name:"Background & Foreground (Основной текст)",bg:e.colors.background,fg:e.colors.foreground,bgVar:"bg-background",fgVar:"text-foreground"},{name:"Card & Card Foreground (Контентные карточки)",bg:e.colors.card,fg:e.colors.cardForeground,bgVar:"bg-card",fgVar:"text-card-foreground"},{name:"Primary (Основное действие)",bg:e.colors.primary,fg:e.colors.primaryForeground,bgVar:"bg-primary",fgVar:"text-primary-foreground"},{name:"Secondary (Вторичное действие)",bg:e.colors.secondary,fg:e.colors.secondaryForeground,bgVar:"bg-secondary",fgVar:"text-secondary-foreground"},{name:"Destructive (Опасное действие / Ошибка)",bg:e.colors.destructive,fg:e.colors.destructiveForeground,bgVar:"bg-destructive",fgVar:"text-destructive-foreground"},{name:"Success (Успешное завершение)",bg:e.colors.success,fg:e.colors.successForeground,bgVar:"bg-success",fgVar:"text-success-foreground"},{name:"Warning (Предупреждение)",bg:e.colors.warning,fg:e.colors.warningForeground,bgVar:"bg-warning",fgVar:"text-warning-foreground"}];return r.jsxs("div",{className:"space-y-6",children:[r.jsxs("div",{children:[r.jsx("h2",{className:"text-2xl font-bold tracking-tight",children:"Палитра семантических токенов"}),r.jsxs("p",{className:"text-sm text-muted-foreground mt-1",children:["Активная тема: ",r.jsx("strong",{className:"text-foreground capitalize",children:u})," ",i&&" (WCAG AAA Compliance Mode)"]})]}),r.jsx("div",{className:"grid grid-cols-1 gap-4",children:l.map(n=>{const o=p(n.bg,n.fg),t=b(o),a=x(o);return r.jsxs("div",{className:"p-4 rounded-lg border flex flex-col md:flex-row md:items-center justify-between gap-4",style:{backgroundColor:n.bg,color:n.fg},children:[r.jsxs("div",{children:[r.jsx("div",{className:"font-semibold text-base",children:n.name}),r.jsxs("div",{className:"text-xs opacity-80 mt-1 font-mono",children:["Фон: ",n.bg," | Текст: ",n.fg]})]}),r.jsxs("div",{className:"flex items-center gap-2",children:[r.jsxs("span",{className:"font-mono font-bold text-sm px-2.5 py-1 rounded border bg-black/10 dark:bg-white/10",children:[o,":1"]}),r.jsxs("span",{className:`text-xs px-2 py-0.5 rounded font-semibold ${t?"bg-green-600 text-white":"bg-red-600 text-white"}`,children:["WCAG AA ",t?"✓":"✗"]}),r.jsxs("span",{className:`text-xs px-2 py-0.5 rounded font-semibold ${a?"bg-blue-600 text-white":"bg-gray-400 text-white opacity-60"}`,children:["WCAG AAA ",a?"✓":"✗"]})]})]},n.name)})}),r.jsxs("div",{className:"pt-4 border-t",children:[r.jsx("h3",{className:"text-lg font-semibold mb-3",children:"Радиусы скруглений (Radii)"}),r.jsx("div",{className:"flex flex-wrap gap-4 items-center",children:Object.entries(e.radii).map(([n,o])=>r.jsxs("div",{className:"w-24 h-16 border-2 border-primary bg-primary/10 flex flex-col items-center justify-center text-xs font-mono font-semibold",style:{borderRadius:o},children:[r.jsx("span",{children:n}),r.jsx("span",{className:"text-[10px] text-muted-foreground",children:o})]},n))})]})]})}},N=["PaletteOverview"];var d,f,g;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => {
    const {
      resolvedTheme,
      isHighContrast
    } = useTheme();
    const currentTokens = themes[resolvedTheme] || themes.light;
    const colorPairs = [{
      name: 'Background & Foreground (Основной текст)',
      bg: currentTokens.colors.background,
      fg: currentTokens.colors.foreground,
      bgVar: 'bg-background',
      fgVar: 'text-foreground'
    }, {
      name: 'Card & Card Foreground (Контентные карточки)',
      bg: currentTokens.colors.card,
      fg: currentTokens.colors.cardForeground,
      bgVar: 'bg-card',
      fgVar: 'text-card-foreground'
    }, {
      name: 'Primary (Основное действие)',
      bg: currentTokens.colors.primary,
      fg: currentTokens.colors.primaryForeground,
      bgVar: 'bg-primary',
      fgVar: 'text-primary-foreground'
    }, {
      name: 'Secondary (Вторичное действие)',
      bg: currentTokens.colors.secondary,
      fg: currentTokens.colors.secondaryForeground,
      bgVar: 'bg-secondary',
      fgVar: 'text-secondary-foreground'
    }, {
      name: 'Destructive (Опасное действие / Ошибка)',
      bg: currentTokens.colors.destructive,
      fg: currentTokens.colors.destructiveForeground,
      bgVar: 'bg-destructive',
      fgVar: 'text-destructive-foreground'
    }, {
      name: 'Success (Успешное завершение)',
      bg: currentTokens.colors.success,
      fg: currentTokens.colors.successForeground,
      bgVar: 'bg-success',
      fgVar: 'text-success-foreground'
    }, {
      name: 'Warning (Предупреждение)',
      bg: currentTokens.colors.warning,
      fg: currentTokens.colors.warningForeground,
      bgVar: 'bg-warning',
      fgVar: 'text-warning-foreground'
    }];
    return <div className="space-y-6">\r
        <div>\r
          <h2 className="text-2xl font-bold tracking-tight">Палитра семантических токенов</h2>\r
          <p className="text-sm text-muted-foreground mt-1">\r
            Активная тема: <strong className="text-foreground capitalize">{resolvedTheme}</strong>{' '}\r
            {isHighContrast && ' (WCAG AAA Compliance Mode)'}\r
          </p>\r
        </div>\r
\r
        <div className="grid grid-cols-1 gap-4">\r
          {colorPairs.map(pair => {
          const ratio = getContrastRatio(pair.bg, pair.fg);
          const passAA = checkWcagAA(ratio);
          const passAAA = checkWcagAAA(ratio);
          return <div key={pair.name} className="p-4 rounded-lg border flex flex-col md:flex-row md:items-center justify-between gap-4" style={{
            backgroundColor: pair.bg,
            color: pair.fg
          }}>\r
                <div>\r
                  <div className="font-semibold text-base">{pair.name}</div>\r
                  <div className="text-xs opacity-80 mt-1 font-mono">\r
                    Фон: {pair.bg} | Текст: {pair.fg}\r
                  </div>\r
                </div>\r
\r
                <div className="flex items-center gap-2">\r
                  <span className="font-mono font-bold text-sm px-2.5 py-1 rounded border bg-black/10 dark:bg-white/10">\r
                    {ratio}:1\r
                  </span>\r
\r
                  <span className={\`text-xs px-2 py-0.5 rounded font-semibold \${passAA ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}\`}>\r
                    WCAG AA {passAA ? '✓' : '✗'}\r
                  </span>\r
\r
                  <span className={\`text-xs px-2 py-0.5 rounded font-semibold \${passAAA ? 'bg-blue-600 text-white' : 'bg-gray-400 text-white opacity-60'}\`}>\r
                    WCAG AAA {passAAA ? '✓' : '✗'}\r
                  </span>\r
                </div>\r
              </div>;
        })}\r
        </div>\r
\r
        <div className="pt-4 border-t">\r
          <h3 className="text-lg font-semibold mb-3">Радиусы скруглений (Radii)</h3>\r
          <div className="flex flex-wrap gap-4 items-center">\r
            {Object.entries(currentTokens.radii).map(([name, value]) => <div key={name} className="w-24 h-16 border-2 border-primary bg-primary/10 flex flex-col items-center justify-center text-xs font-mono font-semibold" style={{
            borderRadius: value
          }}>\r
                <span>{name}</span>\r
                <span className="text-[10px] text-muted-foreground">{value}</span>\r
              </div>)}\r
          </div>\r
        </div>\r
      </div>;
  }
}`,...(g=(f=s.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};export{s as PaletteOverview,N as __namedExportsOrder,w as default};
