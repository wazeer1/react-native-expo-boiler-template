/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./App.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#007AFF',
        secondary: '#5856D6',
        success: '#34C759',
        warning: '#FF9500',
        error: '#FF3B30',
        surface: {
          light: '#F2F2F7',
          dark: '#1C1C1E',
        },
        background: {
          light: '#FFFFFF',
          dark: '#000000',
        }
      },
    },
  },
  plugins: [],
}
