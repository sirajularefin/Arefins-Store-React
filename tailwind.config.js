/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      sm: '576px',
      md: '768px',
      lg: '992px',
      xl: '1200px',
      xxl: '1400px', 
    },
    container: {
      center: true,
      padding: '1rem'
    },
    variants: {
      extend: {
        display: ['group-hover'],
        visibility: ['group-hover']
      }
    },
    daisyui: {
      themes: ["light", "dark", "cupcake"],
    },
    extend: {
      fontFamily: {
        poppins: " 'Poppins', sans-serif",
        roboto: "'Roboto', sans-serif"
      },
      colors: {
        primary: '#F03057',
        
      }
    },
  },
  plugins: [require("daisyui")],
}

