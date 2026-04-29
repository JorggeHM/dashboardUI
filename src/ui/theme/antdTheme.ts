import type { ThemeConfig } from 'antd'

// Tokens basados en la paleta bioh-* del index.css.
// Mantén ambos en sincronía: si cambia un token aquí, considera actualizar el CSS.
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: '#0071B3',
    colorInfo: '#0071B3',
    colorSuccess: '#05B89B',
    colorWarning: '#F26424',
    colorError: '#F26424',
    colorTextBase: '#231F20',
    colorBgLayout: '#E6E7E9',
    colorBorder: '#E6E7E9',
    fontFamily:
      'Montserrat, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    fontSize: 14,
    borderRadius: 10,
    controlHeight: 38,
  },
  components: {
    Layout: {
      headerBg: '#FFFFFF',
      siderBg: '#FFFFFF',
      bodyBg: '#E6E7E9',
      headerHeight: 64,
      headerPadding: '0 24px',
    },
    Menu: {
      itemBg: '#FFFFFF',
      itemHoverBg: '#DFEAF5',
      itemSelectedBg: '#DFEAF5',
      itemSelectedColor: '#0071B3',
      itemColor: '#3E3E3F',
      itemHeight: 48,
      itemMarginInline: 8,
      itemBorderRadius: 10,
    },
    Table: {
      headerBg: '#0071B3',
      headerColor: '#FFFFFF',
      headerSplitColor: '#2F92C8',
      rowHoverBg: '#DFEAF5',
      borderColor: '#E6E7E9',
    },
    Button: {
      fontWeight: 600,
      primaryShadow: 'none',
    },
    Tag: {
      borderRadiusSM: 6,
    },
    Card: {
      headerBg: '#FFFFFF',
      borderRadiusLG: 16,
    },
  },
}
