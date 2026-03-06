/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores Principais e UI
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          muted: "var(--color-primary-muted)",
        },
        background: "var(--color-background)",
        surface: {
          DEFAULT: "var(--color-surface)",
          elevated: "var(--color-surface-elevated)",
        },
        overlay: "var(--color-overlay)",

        // Texto e Bordas
        foreground: {
          DEFAULT: "var(--color-foreground)",
          muted: "var(--color-foreground-muted)",
          dim: "var(--color-foreground-dim)",
        },
        border: {
          DEFAULT: "var(--color-border)",
          focus: "var(--color-border-focus)",
        },
        link: "var(--color-link)",

        // Ícones e Estados
        icon: {
          DEFAULT: "var(--color-icon)",
          action: "var(--color-icon-action)",
        },
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        error: "var(--color-error)",
        info: "var(--color-info)",

        // Componentes específicos (Botões/Inputs)
        btn: {
          primary: "var(--btn-primary-bg)",
          secondary: "var(--btn-secondary-bg)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        medium: ["var(--font-medium)"],
        semibold: ["var(--font-semibold)"],
        bold: ["var(--font-bold)"],
        extrabold: ["var(--font-extrabold)"],
      },
      fontSize: {
        xs: "var(--text-xs)",
        sm: "var(--text-sm)",
        base: "var(--text-base)",
        md: "var(--text-md)",
        lg: "var(--text-lg)",
        xl: "var(--text-xl)",
        "2xl": "var(--text-2xl)",
        "3xl": "var(--text-3xl)",
      },
      spacing: {
        "screen-x": "var(--screen-padding-x)",
        "screen-t": "var(--screen-padding-top)",
        section: "var(--section-gap)",
        form: "var(--form-gap)",
      },
      borderRadius: {
        input: "var(--radius-md)",
        btn: "var(--radius-lg)",
        card: "var(--radius-xl)",
      },
      boxShadow: {
        primary: "var(--shadow-primary)",
        card: "var(--shadow-card)",
        focus: "var(--shadow-focus)",
      },
      transitionTimingFunction: {
        bounce: "var(--ease-bounce)",
      },
    },
  },
  plugins: [],
};
