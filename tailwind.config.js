/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '-apple-system', 'BlinkMacSystemFont', 'SF Pro Text',
          'Segoe UI', 'Noto Sans KR', 'sans-serif',
        ],
      },
      colors: {
        // Ant Design Blue (Primary)
        blue: {
          1: '#e6f4ff',
          2: '#bae0ff',
          3: '#91caff',
          5: '#4096ff',
          6: '#1677ff',
          7: '#0958d9',
          9: '#003eb3',
        },
        // Ant Design Green (Success)
        green: {
          1: '#f6ffed',
          3: '#b7eb8f',
          6: '#52c41a',
          7: '#389e0d',
          9: '#135200',
        },
        // Ant Design Gold (Warning)
        gold: {
          1: '#fffbe6',
          3: '#ffe58f',
          6: '#faad14',
          7: '#d48806',
        },
        // Ant Design Red (Error)
        red: {
          1: '#fff2f0',
          3: '#ffccc7',
          6: '#ff4d4f',
          7: '#d9363e',
        },
        // Neutral
        neutral: {
          text:        'rgba(0,0,0,0.88)',
          textSub:     'rgba(0,0,0,0.65)',
          textTert:    'rgba(0,0,0,0.45)',
          textDisabled:'rgba(0,0,0,0.25)',
          border:      '#d9d9d9',
          borderSub:   '#f0f0f0',
          bgLayout:    '#f5f5f5',
          bgContainer: '#ffffff',
          fill:        'rgba(0,0,0,0.15)',
          fillSub:     'rgba(0,0,0,0.06)',
          fillTert:    'rgba(0,0,0,0.04)',
        },
      },
      borderRadius: {
        xs:  '2px',
        sm:  '4px',
        DEFAULT: '6px',
        lg:  '8px',
      },
      fontSize: {
        sm:   ['12px', '20px'],
        base: ['14px', '22px'],
        lg:   ['16px', '24px'],
        xl:   ['20px', '28px'],
        '2xl':['24px', '32px'],
        '3xl':['30px', '38px'],
        '4xl':['38px', '46px'],
      },
      spacing: {
        xxs: '4px',
        xs:  '8px',
        sm:  '12px',
        md:  '16px',
        ms:  '16px',
        lg:  '24px',
        xl:  '32px',
        xxl: '48px',
      },
    },
  },
  plugins: [],
}
