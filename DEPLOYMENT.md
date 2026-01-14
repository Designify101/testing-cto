# Deployment Guide

This guide covers deploying the AI IDE marketing site to production.

## Prerequisites

- GitHub account
- Vercel account (recommended) or other hosting platform
- PostHog account for analytics
- Domain name (optional)

## Deployment to Vercel (Recommended)

Vercel is the recommended platform for deploying Next.js applications.

### Step 1: Prepare Your Repository

1. Push your code to GitHub:
```bash
git add .
git commit -m "feat: initial marketing site setup"
git push origin main
```

2. Ensure `.env.local` is in `.gitignore` (already configured)

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js configuration

### Step 3: Configure Environment Variables

In Vercel project settings, add these environment variables:

**Required:**
```
NEXT_PUBLIC_POSTHOG_KEY=your_posthog_project_api_key
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

**Optional (for Phase 2):**
```
CONTENTFUL_SPACE_ID=your_contentful_space_id
CONTENTFUL_ACCESS_TOKEN=your_contentful_access_token
CONTENTFUL_PREVIEW_ACCESS_TOKEN=your_contentful_preview_token
```

### Step 4: Deploy

1. Click "Deploy"
2. Vercel will build and deploy your site
3. You'll receive a deployment URL (e.g., `your-project.vercel.app`)

### Step 5: Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_APP_URL` to your custom domain

## PostHog Setup

### 1. Create PostHog Account

1. Sign up at [posthog.com](https://posthog.com)
2. Create a new project
3. Copy your Project API Key

### 2. Configure Events

The following events are automatically tracked:

**Page Views:**
- Automatic tracking on all pages
- Includes pathname and referrer

**CTA Clicks:**
- Location: hero, header, bottom_cta
- Action: start_trial, view_demo, login, signup

**Navigation:**
- Click tracking on nav items
- Mobile menu interactions

**Form Submissions:**
- Newsletter subscriptions
- Sign-up form attempts and success

**Pricing:**
- Monthly/yearly toggle
- Tier selection clicks

### 3. Create Dashboards

Create these recommended dashboards in PostHog:

**Conversion Funnel:**
1. Page view: Homepage
2. CTA click: Any
3. Page view: Sign up page
4. Event: signup_success

**Engagement:**
- Page views by page
- Time on page
- Bounce rate
- Mobile vs. desktop

**Forms:**
- Newsletter subscriptions
- Sign-up attempts vs. success
- Error rates

## Performance Optimization

### 1. Image Optimization

All images should use Next.js Image component:
```tsx
import Image from "next/image";

<Image
  src="/hero.png"
  alt="Description"
  width={1200}
  height={600}
  priority // For above-fold images
/>
```

### 2. Lighthouse Scores

Target scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

Run Lighthouse audit:
```bash
npm install -g lighthouse
lighthouse https://yourdomain.com --view
```

### 3. Core Web Vitals

Monitor these metrics in Vercel Analytics or Google Search Console:

- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### 4. Caching Strategy

Vercel automatically configures optimal caching:
- Static assets: Cached with immutable headers
- API routes: Configurable per-route
- Pages: ISR or SSG based on configuration

## Security

### 1. Environment Variables

- Never commit `.env.local` to git
- Use Vercel's environment variable management
- Rotate API keys regularly

### 2. Security Headers

Already configured in `vercel.json`:
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection
- Referrer-Policy

### 3. HTTPS

- Automatically enabled on Vercel
- Free SSL certificates
- Automatic renewal

## Monitoring

### 1. Vercel Analytics

Enable in Project Settings:
- Real-time traffic
- Performance metrics
- Error tracking

### 2. PostHog

Monitor:
- User journeys
- Conversion funnels
- Feature usage
- A/B test results (Phase 2)

### 3. Error Tracking

Consider adding Sentry (optional):
```bash
npm install @sentry/nextjs
```

## Deployment Checklist

Before deploying to production:

- [ ] All environment variables set
- [ ] PostHog configured and tested
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Meta tags verified (Open Graph, Twitter)
- [ ] Sitemap accessible at /sitemap.xml
- [ ] Robots.txt accessible at /robots.txt
- [ ] 404 page tested
- [ ] Error boundary tested
- [ ] Mobile responsiveness verified
- [ ] Accessibility tested (WCAG AA)
- [ ] Performance audit passed (Lighthouse)
- [ ] Forms validated and tested
- [ ] Analytics events firing correctly
- [ ] SEO checklist completed

## SEO Checklist

- [ ] Unique title tags for all pages
- [ ] Meta descriptions (150-160 characters)
- [ ] Open Graph tags configured
- [ ] Twitter Card tags configured
- [ ] Structured data added (Phase 2)
- [ ] Canonical URLs set
- [ ] Alt text for all images
- [ ] Semantic HTML structure
- [ ] Mobile-friendly (Google test)
- [ ] Page speed optimized
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools

## Alternative Deployment Options

### Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables
5. Deploy

### AWS Amplify

1. Connect repository
2. Configure build settings:
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
```
3. Add environment variables
4. Deploy

### Self-Hosted (Docker)

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t ai-ide-marketing .
docker run -p 3000:3000 ai-ide-marketing
```

## Rollback Strategy

### Vercel

1. Go to Deployments tab
2. Find previous successful deployment
3. Click "..." menu
4. Select "Promote to Production"

### GitHub

Revert to previous commit:
```bash
git revert HEAD
git push origin main
```

## Monitoring Deployment Health

### 1. Automated Checks

Set up health checks:
- Homepage loads successfully
- All pages return 200 status
- Forms are functional
- Analytics tracking works

### 2. Manual Testing

After deployment:
- Test all page routes
- Submit test forms
- Verify mobile responsiveness
- Check analytics dashboard
- Test error pages

## Continuous Deployment

With Vercel and GitHub:
1. Push to `main` branch → Production deployment
2. Push to other branches → Preview deployment
3. Pull requests → Automatic preview URLs

### Branch Strategy

```
main (production)
  ↑
develop (staging)
  ↑
feature/* (feature branches)
```

## Support

For deployment issues:
- Check Vercel deployment logs
- Review build errors
- Verify environment variables
- Contact support team

## Post-Deployment

After successful deployment:
1. Submit sitemap to search engines
2. Set up monitoring alerts
3. Share with stakeholders
4. Monitor analytics
5. Plan Phase 2 features
