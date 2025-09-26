/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}", // Scans files in the app directory
    "./pages/**/*.{js,ts,jsx,tsx,mdx}", // Include if using pages directory
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // Include your components
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // Include if using src directory
  ],
  theme: {
    extend: {
      colors: {
        "primary-green": "#002B22",
        "secondary-green": "#DEE3DB",
        "tertiary-green": "#DAED94",
        "primary-orange": "#FEAC76",
        "secondary-orange": "#FE8E44",
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', "sans-serif"],
      },
    }, // Customize your theme here if needed
  },
  plugins: [], // Add Tailwind plugins here if needed
};
