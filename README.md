# Premium Coral Beads - E-commerce Landing Website

A modern, elegant, and highly visual e-commerce landing website for a premium coral beads business. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern Luxury Design**: Clean, premium design with warm coral and gold color scheme
- 📱 **Fully Responsive**: Mobile-first design that works beautifully on all devices
- 💬 **WhatsApp Integration**: Seamless ordering via WhatsApp with pre-filled messages
- 🖼️ **Product Showcase**: Beautiful grid layout displaying coral bead collections
- ⚡ **Fast Performance**: Optimized images and code for fast loading
- 🔍 **SEO Optimized**: Complete metadata and semantic HTML for search engines
- ✨ **Smooth Animations**: Elegant scroll animations for a luxury feel

## Pages

- **Homepage**: Hero section, product showcase, why choose us, testimonials, and about us
- **Gallery**: Complete product collection page
- **Product Detail**: Individual product pages with full descriptions
- **Contact**: Contact information and FAQ section

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Update configuration:

Edit `config/constants.ts` to update:

- **WHATSAPP_NUMBER**: Your WhatsApp number in international format without the `+` sign (e.g., `919876543210` for an Nigerian number)
- **DEFAULT_WHATSAPP_MESSAGE**: Default message for WhatsApp orders
- **BUSINESS_NAME**: Your business name
- **BUSINESS_LOCATION**: Your business location
- **SOCIAL_LINKS**: Your social media links

All components automatically use these centralized constants, so you only need to update one file!

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme. The current theme uses:

- Coral colors (coral-50 to coral-900)
- Gold accents (gold-50 to gold-900)

### Products

Update the products array in:

- `components/ProductShowcase.tsx` - for the product grid
- `app/product/[id]/page.tsx` - for individual product details

### Images

Replace placeholder images with your actual product photos. Update image URLs in:

- `components/Hero.tsx`
- `components/ProductShowcase.tsx`
- `components/AboutUs.tsx`
- `app/product/[id]/page.tsx`

For local images, place them in the `public` folder and reference them as `/image-name.jpg`.

### Content

All text content can be easily updated in the respective component files:

- `components/Hero.tsx` - Hero section content
- `components/WhyChoose.tsx` - Features section
- `components/Testimonials.tsx` - Customer reviews
- `components/AboutUs.tsx` - About section
- `app/layout.tsx` - SEO metadata

## Building for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Then start the production server:

```bash
npm start
# or
yarn start
# or
pnpm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

This Next.js app can be deployed on any platform that supports Node.js:

- **Netlify**: Connect your GitHub repo and deploy
- **AWS Amplify**: Connect repository and deploy
- **DigitalOcean App Platform**: Create app from GitHub
- **Railway**: Deploy from GitHub

### Environment Variables

If you need to use environment variables, create a `.env.local` file:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=1234567890
```

Then update components to use `process.env.NEXT_PUBLIC_WHATSAPP_NUMBER`.

## Project Structure

```
coral_beads/
├── app/
│   ├── contact/          # Contact page
│   ├── gallery/          # Gallery page
│   ├── product/[id]/     # Dynamic product pages
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Homepage
├── components/
│   ├── AboutUs.tsx       # About section
│   ├── Footer.tsx        # Footer component
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Hero section
│   ├── ProductShowcase.tsx # Product grid
│   ├── Testimonials.tsx  # Customer reviews
│   ├── WhatsAppButton.tsx # Floating WhatsApp button
│   └── WhyChoose.tsx     # Features section
├── public/               # Static assets
├── package.json
├── tailwind.config.ts    # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Next/Image**: Optimized image component

## Support

For questions or support, please contact via WhatsApp using the contact information on the website.

## License

This project is private and proprietary.
