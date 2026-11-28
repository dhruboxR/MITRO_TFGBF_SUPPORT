tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Noto Sans Bengali"', 'sans-serif'],
        condensed: ['"Barlow Condensed"', '"Noto Sans Bengali"', 'sans-serif'],
        body: ['"DM Sans"', '"Noto Sans Bengali"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        cream: '#F0EEE2',
        ink: '#191919',
        crimson: '#E51C23',
        amber: '#F8BE36',
        lime: '#D5EB72',
        skyice: '#DCECF1',
      },
      boxShadow: {
        editorial: '5px 5px 0px #191919',
        editorialSm: '3px 3px 0px #191919',
        editorialLg: '8px 8px 0px #191919',
      }
    }
  }
};