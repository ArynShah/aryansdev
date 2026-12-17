/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Mono"', "monospace"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      colors: {
        abyss: "#0F1B1F",
        canvas: "#142023",
        panel: "#1A292D",
        recess: "#223337",
        mist: "#C8D6D6",
        fog: "#8FA3A4",
        teal: {
          storms: "#16262B",   // Storms in Paris
          cascades: "#233635", // Cascades SW 7623
          river: "#2A3E3B",    // Deep River Green Valspar 5010-3
          pacific: "#2B4344",  // Pacific Sea Teal BM 2049-10
          mallard: "#264A45",  // Mallard Green BM 2053-10
          york: "#485D60",     // Yorktowne Green BM HC-133
          slate: "#5D7477",    // Creative neutral mist-teal lift
          haze: "#7C9496",     // Softest contour highlight
        },
      },
    },
  },
  plugins: [],
};