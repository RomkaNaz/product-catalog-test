# Product Catalog

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge)](https://product-catalog-test.vercel.app/)

A modern, responsive product catalog built with Next.js 15, Sanity CMS, and Tailwind CSS. This application provides a complete e-commerce product browsing experience with advanced filtering, search, and product management capabilities.

## 🚀 Features

- **Product Management**: Full CRUD operations through Sanity Studio
- **Advanced Filtering**: Filter products by category, price range, and availability
- **Search Functionality**: Real-time search across product titles and descriptions
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Product Details**: Detailed product pages with related products
- **Image Optimization**: Optimized images with Next.js Image component
- **SEO Optimized**: Meta tags and structured data for better search visibility
- **TypeScript**: Full type safety throughout the application

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **CMS**: Sanity 4.10.1
- **UI Components**: Custom React components
- **Image Handling**: Sanity Image URL builder
- **Development**: ESLint, Turbopack (dev only)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 18.0 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A [Sanity](https://www.sanity.io/) account

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd product-catalog-test
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory and add your Sanity configuration:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-09-26
```

**To get your Sanity credentials:**

1. Go to [sanity.io](https://www.sanity.io/) and create an account
2. Create a new project
3. Go to your project settings and copy the Project ID
4. Set your dataset name (usually "production" or "development")

### 4. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### 5. Access Sanity Studio

Navigate to [http://localhost:3000/studio](http://localhost:3000/studio) to manage your products through the Sanity Studio interface.

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint for code quality checks |

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── product/
│   │   └── [slug]/         # Dynamic product pages
│   └── studio/
│       └── [[...tool]]/    # Sanity Studio
├── components/             # React components
│   ├── CategoryFilter.tsx  # Category filtering
│   ├── Header.tsx          # Site header
│   ├── PriceRangeFilter.tsx # Price filtering
│   ├── ProductCard.tsx     # Product card component
│   ├── ProductDetail.tsx   # Product detail view
│   ├── ProductListing.tsx  # Product grid/list
│   ├── RelatedProducts.tsx # Related products
│   ├── SearchBar.tsx      # Search functionality
│   └── SortOptions.tsx    # Sorting options
├── interfaces/             # TypeScript interfaces
│   ├── product.interface.ts
│   └── sort-options.t.ts
├── lib/                    # Utility functions
│   └── products.ts         # Product data fetching
└── sanity/                 # Sanity configuration
    ├── env.ts              # Environment variables
    ├── lib/                 # Sanity utilities
    ├── schemaTypes/         # Content schemas
    └── structure.ts         # Studio structure
```

## 🎨 Content Management

### Adding Products

1. Navigate to `/studio` in your browser
2. Click "Create" → "Product"
3. Fill in the required fields:
   - **Title**: Product name
   - **Description**: Detailed product description
   - **Image**: Upload product image with alt text
   - **Category**: Select from predefined categories
   - **Price**: Set product price
   - **Availability**: Toggle product availability
   - **Slug**: URL-friendly identifier

### Product Categories

The application supports the following product categories:
- Electronics
- Clothing
- Home & Garden
- Sports
- Books
- Beauty
- Toys
- Other

## 🔧 Configuration

### Sanity Configuration

The Sanity configuration is located in `sanity.config.ts`. You can customize:
- Studio plugins
- Content schemas
- Studio structure
- API versioning

### Next.js Configuration

Configuration options in `next.config.ts`:
- Image domains for Sanity CDN
- Custom build settings
- Environment variables

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com/)
3. Add your environment variables in Vercel dashboard
4. Deploy!

### Deploy to Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🐛 Troubleshooting

### Common Issues

**Build Errors with Turbopack**
- The production build uses the standard Next.js bundler (not Turbopack)
- Development uses Turbopack for faster builds
- If you encounter Turbopack issues, they only affect development

**Sanity Connection Issues**
- Verify your environment variables are correct
- Check that your Sanity project is active
- Ensure your dataset exists

**Image Loading Issues**
- Verify Sanity CDN configuration
- Check image asset references
- Ensure proper image optimization settings

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID | Yes |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name | Yes |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version | No (defaults to 2025-09-26) |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Sanity](https://www.sanity.io/) for the powerful headless CMS
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Vercel](https://vercel.com/) for hosting and deployment platform

---

**Happy coding! 🎉**