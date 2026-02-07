# Tailwind CSS v3 থেকে v4 Migration Guide

## মূল পরিবর্তনগুলো

### 1. Configuration পদ্ধতি

**v3:** JavaScript-based config file (`tailwind.config.js`)
**v4:** CSS-based config using `@theme` directive

### 2. Setup পরিবর্তন

#### v3 এ যা ছিল:

```javascript
// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        lwsGreen: "#00D991",
        deepDark: "#17181C",
        mediumDark: "#1E1F24",
        lighterDark: "#27292F",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
```

```css
/* index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### v4 এ যা হবে:

```css
/* index.css */
@import "tailwindcss";

@theme {
  /* Custom Colors */
  --color-lwsGreen: #00d991;
  --color-deepDark: #17181c;
  --color-mediumDark: #1e1f24;
  --color-lighterDark: #27292f;

  /* Font Family */
  --font-family-inter: "Inter", sans-serif;

  /* Container */
  --container-center: true;
  --container-padding: 1rem;
}
```

### 3. Dependencies

```json
{
  "dependencies": {
    "tailwindcss": "^4.1.18",
    "@tailwindcss/vite": "^4.1.18",
    "@tailwindcss/typography": "github:tailwindcss/typography"
  }
}
```

### 4. Vite Configuration

```javascript
// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

## CSS Variable Naming Convention

v4 এ theme values define করার জন্য CSS variables ব্যবহার করতে হয়:

- **Colors:** `--color-{name}`
- **Font Family:** `--font-family-{name}`
- **Font Size:** `--font-size-{name}`
- **Spacing:** `--spacing-{name}`
- **Container:** `--container-{property}`

## Migration Checklist

✅ `tailwind.config.js` file মুছে ফেলুন (v4 এ আর দরকার নেই)
✅ `index.css` এ `@tailwind` directives এর পরিবর্তে `@import "tailwindcss"` ব্যবহার করুন
✅ `@theme` directive এ custom theme values define করুন
✅ `package.json` এ Tailwind v4 এবং `@tailwindcss/vite` install করুন
✅ `vite.config.js` এ `@tailwindcss/vite` plugin add করুন

## আপনার Project এ যা করা হয়েছে

1. ✅ `index.css` file v4 format এ update করা হয়েছে
2. ✅ `@theme` directive দিয়ে custom colors এবং fonts configure করা হয়েছে
3. ✅ `package.json` এ already v4 dependencies আছে
4. ✅ `vite.config.js` এ already Tailwind Vite plugin configured আছে

## কোন পরিবর্তন দরকার নেই

- আপনার component files এ কোন পরিবর্তন করতে হবে না
- Utility classes একই ভাবে কাজ করবে
- `@layer` directives একই ভাবে কাজ করবে
- Custom component classes একই থাকবে

## Next Steps

এখন আপনি dev server run করতে পারেন:

```bash
npm run dev
```

সব কিছু আগের মতোই কাজ করবে, কিন্তু এখন Tailwind v4 এর নতুন features এবং performance improvements পাবেন!
