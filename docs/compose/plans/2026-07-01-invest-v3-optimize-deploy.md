# Invest V3 全面优化与 GitHub Pages 部署计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use compose:subagent (recommended) or compose:execute to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 对投资学习平台进行全面优化（性能、SEO、代码质量）并部署到 GitHub Pages

**Architecture:** 保持现有 React + TypeScript + Vite 架构，添加代码质量工具、优化构建配置、完善 SEO 元数据，并配置 GitHub Actions 自动部署

**Tech Stack:** React 19, TypeScript 5.6, Vite 6, Tailwind CSS 4, ESLint, GitHub Actions

---

## Task 1: Git 初始化与项目配置

**Files:**
- Create: `.gitignore`
- Create: `eslint.config.js`
- Modify: `package.json`

**Steps:**

- [ ] **Step 1: 创建 .gitignore 文件**

```gitignore
# Dependencies
node_modules/

# Build output
dist/

# Environment variables
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# TypeScript
*.tsbuildinfo

# Vite
.vite/

# Uploads
.uploads/
```

- [ ] **Step 2: 创建 ESLint 配置文件**

```javascript
// eslint.config.js
import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist/', 'node_modules/', 'supabase/'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: {
        browser: true,
        es2020: true,
        node: true,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  }
);
```

- [ ] **Step 3: 更新 package.json 添加 lint 脚本**

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "devDependencies": {
    "@eslint/js": "^9.0.0",
    "eslint": "^9.0.0",
    "eslint-plugin-react-hooks": "^5.0.0",
    "eslint-plugin-react-refresh": "^0.4.0",
    "typescript-eslint": "^8.0.0"
  }
}
```

- [ ] **Step 4: 运行 npm install 安装依赖**

```bash
npm install
```

- [ ] **Step 5: 运行 lint 检查并修复问题**

```bash
npm run lint
```

- [ ] **Step 6: Git 初始化并提交**

```bash
git init
git add .
git commit -m "chore: initialize project with git and eslint"
```

---

## Task 2: 性能优化 - 构建配置

**Files:**
- Modify: `vite.config.ts`
- Modify: `index.html`

**Steps:**

- [ ] **Step 1: 优化 Vite 构建配置**

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import legacy from '@vitejs/plugin-legacy'
import { VitePWA } from 'vite-plugin-pwa'
import { compression } from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    compression({
      algorithm: 'gzip',
      ext: '.gz',
    }),
    compression({
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['pwa.svg'],
      manifest: {
        name: '价值投资启蒙导师',
        short_name: 'ValueMentor',
        description: '您的专属价值投资启蒙导师',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#0f1117',
        theme_color: '#c8956c',
        icons: [
          {
            src: 'pwa.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        navigateFallback: 'index.html',
        globPatterns: ['**/*.{js,css,html,svg,txt,woff,woff2,ttf,eot,png,jpg,jpeg,json,webmanifest}'],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages',
              networkTimeoutSeconds: 6,
              expiration: { maxEntries: 20, maxAgeSeconds: 7 * 24 * 60 * 60 },
            },
          },
          {
            urlPattern: ({ request }) =>
              request.destination === 'script' ||
              request.destination === 'style' ||
              request.destination === 'worker',
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'assets',
              expiration: { maxEntries: 200, maxAgeSeconds: 30 * 24 * 60 * 60 },
            },
          },
        ],
      },
    }),
    legacy({
      targets: ['defaults', 'Android >= 5', 'iOS >= 11', 'Chrome >= 49'],
    }),
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  build: {
    emptyOutDir: true,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'icons': ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 2000,
    cssCodeSplit: true,
    sourcemap: false,
  },
})
```

- [ ] **Step 2: 优化 index.html 添加性能提示**

```html
<!DOCTYPE html>
<html lang="zh-CN" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#0f1117" />
    <title>价值投资启蒙导师 — AI 驱动的投资学习平台</title>
    <meta name="description" content="装载45本投资经典著作的AI导师，苏格拉底式对话教学，12个实战案例，系统课程体系。帮你建立穿越周期的投资智慧。" />
    <meta name="keywords" content="价值投资,AI导师,投资学习,巴菲特,芒格,投资课程,投资案例" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="价值投资启蒙导师" />
    <meta property="og:description" content="装载45本投资经典著作的AI导师，陪你在案例中磨砺眼光，在对话中建立穿越周期的投资体系。" />
    <meta property="og:url" content="https://invest-v3.pages.dev" />
    <meta property="og:locale" content="zh_CN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="价值投资启蒙导师" />
    <meta name="twitter:description" content="装载45本投资经典著作的AI导师，苏格拉底式对话教学，12个实战案例。" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'><stop offset='0%25' style='stop-color:%23f59e0b'/><stop offset='100%25' style='stop-color:%23b45309'/></linearGradient></defs><rect width='100' height='100' rx='20' fill='url(%23g)'/><text x='50' y='68' font-size='52' font-weight='bold' font-family='serif' fill='white' text-anchor='middle'>V</text></svg>" />
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "价值投资启蒙导师",
      "description": "装载45本投资经典著作的AI导师，苏格拉底式对话教学，12个实战案例，系统课程体系。",
      "url": "https://invest-v3.pages.dev",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Web",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "CNY" }
    }
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preload" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Noto+Serif+SC:wght@400;600;700&display=swap" as="style" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Noto+Serif+SC:wght@400;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 3: 安装压缩插件**

```bash
npm install -D vite-plugin-compression
```

- [ ] **Step 4: 构建测试**

```bash
npm run build
```

- [ ] **Step 5: 提交更改**

```bash
git add .
git commit -m "perf: optimize build config and add compression"
```

---

## Task 3: SEO 优化 - 添加 Sitemap 和 robots.txt

**Files:**
- Create: `public/sitemap.xml`
- Create: `public/robots.txt`
- Create: `src/components/SEOHead.tsx`

**Steps:**

- [ ] **Step 1: 创建 public 目录**

```bash
mkdir -p public
```

- [ ] **Step 2: 创建 sitemap.xml**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://invest-v3.pages.dev/</loc>
    <lastmod>2026-07-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

- [ ] **Step 3: 创建 robots.txt**

```
User-agent: *
Allow: /

Sitemap: https://invest-v3.pages.dev/sitemap.xml
```

- [ ] **Step 4: 创建 SEOHead 组件**

```tsx
// src/components/SEOHead.tsx
import React from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
}

const SEOHead: React.FC<SEOProps> = ({
  title = '价值投资启蒙导师 — AI 驱动的投资学习平台',
  description = '装载45本投资经典著作的AI导师，陪你在案例中磨砺眼光，在对话中建立穿越周期的投资体系。',
  url = 'https://invest-v3.pages.dev',
  image,
}) => {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </>
  );
};

export default SEOHead;
```

- [ ] **Step 5: 提交更改**

```bash
git add .
git commit -m "feat: add SEO components and sitemap"
```

---

## Task 4: GitHub Pages 部署配置

**Files:**
- Create: `.github/workflows/deploy.yml`
- Modify: `vite.config.ts`

**Steps:**

- [ ] **Step 1: 创建 GitHub Actions 工作流目录**

```bash
mkdir -p .github/workflows
```

- [ ] **Step 2: 创建部署工作流**

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 3: 更新 vite.config.ts 添加 base 配置**

```typescript
// 在 vite.config.ts 中添加 base 配置
export default defineConfig({
  base: './',  // 添加这行
  plugins: [
    // ... 其他配置
  ],
  // ... 其他配置
})
```

- [ ] **Step 4: 提交更改**

```bash
git add .
git commit -m "ci: add GitHub Pages deployment workflow"
```

---

## Task 5: TypeScript 类型优化

**Files:**
- Modify: `tsconfig.json`

**Steps:**

- [ ] **Step 1: 更新 tsconfig.json 启用严格模式**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src", "types.ts"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 2: 修复 TypeScript 错误**

```bash
npx tsc --noEmit
```

- [ ] **Step 3: 提交更改**

```bash
git add .
git commit -m "chore: enable strict TypeScript checks"
```

---

## Task 6: 最终验证与推送

**Files:**
- None

**Steps:**

- [ ] **Step 1: 运行完整构建验证**

```bash
npm run build
```

- [ ] **Step 2: 运行 lint 检查**

```bash
npm run lint
```

- [ ] **Step 3: 检查 git 状态**

```bash
git status
```

- [ ] **Step 4: 创建 GitHub 仓库并推送**

```bash
# 注意：需要先在 GitHub 上创建仓库，然后执行以下命令
git remote add origin https://github.com/YOUR_USERNAME/invest-v3.git
git branch -M main
git push -u origin main
```

- [ ] **Step 5: 启用 GitHub Pages**

在 GitHub 仓库设置中：
1. 进入 Settings > Pages
2. Source 选择 "GitHub Actions"
3. 等待工作流完成部署

---

## 完成检查清单

- [ ] Git 仓库已初始化
- [ ] .gitignore 配置正确（排除 node_modules、.env、dist）
- [ ] ESLint 配置并运行无错误
- [ ] TypeScript 严格模式启用
- [ ] 构建优化（压缩、代码分割）
- [ ] SEO 元数据完善
- [ ] GitHub Actions 工作流配置
- [ ] 代码已推送到 GitHub
- [ ] GitHub Pages 部署成功
