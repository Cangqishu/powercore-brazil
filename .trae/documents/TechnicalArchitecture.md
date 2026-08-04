# 锂电池储能外贸独立站 技术架构

## 1. Architecture Design

```mermaid
graph LR
    A[Frontend] --> B[Vite + React + TypeScript]
    B --> C[Tailwind CSS]
    B --> D[React Router]
    B --> E[Zustand State]
    B --> F[Lucide Icons]
    
    G[Backend] --> H[Supabase]
    H --> I[(PostgreSQL Database)]
    H --> J[Authentication]
    H --> K[Storage]
    H --> L[Serverless Functions]
    
    B --> M[Google Analytics]
    B --> N[Google Search Console]
    B --> O[Hotjar]
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + TailwindCSS@3
- **Build Tool**: Vite@6
- **Routing**: React Router DOM@6
- **State Management**: Zustand
- **Icons**: Lucide React
- **Backend**: Supabase (Database, Auth, Storage)
- **Deployment**: Vercel / Netlify

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| `/` | 首页 - Hero、产品展示、技术亮点、案例 |
| `/products` | 产品列表页 - 所有储能产品展示 |
| `/products/:id` | 产品详情页 - 单个产品详细信息、规格、报价表单 |
| `/solutions` | 解决方案页 - 不同应用场景方案 |
| `/blog` | 博客列表页 - 技术文章列表、分类 |
| `/blog/:slug` | 博客详情页 - 文章内容、评论 |
| `/about` | 关于我们页 - 公司介绍、资质、联系方式 |
| `/whitepaper` | 白皮书下载页 - 技术白皮书下载表单 |

## 4. API Definitions

### 4.1 Supabase Client SDK

**Products API**：
```typescript
interface Product {
  id: string;
  name: string;
  model: string;
  capacity: string;
  voltage: string;
  maxOutput: string;
  cycleLife: number;
  weight: number;
  dimensions: string;
  price: number;
  imageUrl: string;
  description: string;
  specs: Record<string, string>;
  certifications: string[];
}

// 获取产品列表
const products = await supabase.from('products').select('*');

// 获取单个产品
const product = await supabase.from('products').select('*').eq('id', id).single();
```

**Blog API**：
```typescript
interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: number;
  imageUrl: string;
}

// 获取博客列表
const posts = await supabase.from('blog_posts').select('*').order('publishedAt', { ascending: false });

// 获取单个文章
const post = await supabase.from('blog_posts').select('*').eq('slug', slug).single();
```

**Quotes API**：
```typescript
interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  productType: string;
  capacity: string;
  quantity: number;
  message: string;
  createdAt: string;
}

// 提交询盘
const { data, error } = await supabase.from('quote_requests').insert([quoteData]);
```

## 5. Server Architecture Diagram

```mermaid
graph TD
    A[Client Browser] --> B[Vercel CDN]
    B --> C[React App]
    C --> D[Supabase Client]
    D --> E[Supabase Auth]
    D --> F[Supabase Database]
    D --> G[Supabase Storage]
    F --> H[products table]
    F --> I[blog_posts table]
    F --> J[quote_requests table]
    F --> K[case_studies table]
```

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
    PRODUCTS ||--o{ QUOTE_REQUESTS : receives
    BLOG_POSTS ||--o{ COMMENTS : has
    
    PRODUCTS {
        uuid id PK
        varchar name
        varchar model
        varchar capacity
        varchar voltage
        varchar max_output
        int cycle_life
        float weight
        varchar dimensions
        float price
        varchar image_url
        text description
        json specs
        varchar[] certifications
        timestamp created_at
    }
    
    BLOG_POSTS {
        uuid id PK
        varchar title
        varchar slug UK
        text content
        varchar excerpt
        varchar category
        varchar author
        timestamp published_at
        int read_time
        varchar image_url
        timestamp created_at
    }
    
    QUOTE_REQUESTS {
        uuid id PK
        varchar name
        varchar email
        varchar company
        varchar phone
        varchar country
        varchar product_type
        varchar capacity
        int quantity
        text message
        timestamp created_at
        uuid product_id FK
    }
    
    CASE_STUDIES {
        uuid id PK
        varchar title
        varchar location
        varchar industry
        text description
        text results
        varchar image_url
        timestamp created_at
    }
```

### 6.2 Data Definition Language

```sql
-- products table
CREATE TABLE products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    model VARCHAR(100) NOT NULL,
    capacity VARCHAR(50) NOT NULL,
    voltage VARCHAR(20) NOT NULL,
    max_output VARCHAR(50),
    cycle_life INT,
    weight FLOAT,
    dimensions VARCHAR(100),
    price FLOAT,
    image_url VARCHAR(500),
    description TEXT,
    specs JSONB,
    certifications TEXT[],
    created_at TIMESTAMP DEFAULT NOW()
);

-- blog_posts table
CREATE TABLE blog_posts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content TEXT NOT NULL,
    excerpt VARCHAR(500),
    category VARCHAR(100),
    author VARCHAR(100),
    published_at TIMESTAMP,
    read_time INT,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT NOW()
);

-- quote_requests table
CREATE TABLE quote_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    phone VARCHAR(50),
    country VARCHAR(100),
    product_type VARCHAR(100),
    capacity VARCHAR(50),
    quantity INT,
    message TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    product_id UUID REFERENCES products(id)
);

-- case_studies table
CREATE TABLE case_studies (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    location VARCHAR(100),
    industry VARCHAR(100),
    description TEXT,
    results TEXT,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT NOW()
);

-- indexes
CREATE INDEX idx_products_model ON products(model);
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);
CREATE INDEX idx_quote_requests_email ON quote_requests(email);
CREATE INDEX idx_case_studies_location ON case_studies(location);

-- permissions
GRANT SELECT ON products TO anon;
GRANT SELECT ON blog_posts TO anon;
GRANT SELECT ON case_studies TO anon;
GRANT INSERT ON quote_requests TO anon;
GRANT ALL PRIVILEGES ON products TO authenticated;
GRANT ALL PRIVILEGES ON blog_posts TO authenticated;
GRANT ALL PRIVILEGES ON quote_requests TO authenticated;
GRANT ALL PRIVILEGES ON case_studies TO authenticated;
```

## 7. SEO Technical Implementation

### 7.1 Meta Tags & Structured Data
- **Title Tags**: 50-60字符，包含核心关键词
- **Meta Description**: 150-160字符，吸引点击
- **Schema Markup**: Product、Article、Organization、FAQ
- **Open Graph**: 社交分享优化

### 7.2 Performance Optimization
- **Image Optimization**: WebP格式、响应式图片
- **Code Splitting**: 路由级别代码分割
- **Lazy Loading**: 图片和组件懒加载
- **CDN**: 静态资源CDN加速

### 7.3 Technical SEO
- **Sitemap**: XML sitemap自动生成
- **Robots.txt**: 正确配置
- **HTTPS**: 强制HTTPS
- **Canonical URLs**: 规范URL设置
- **404 Page**: 自定义404页面

### 7.4 Analytics Integration
- **Google Analytics 4**: 流量统计
- **Google Search Console**: 搜索数据
- **Hotjar**: 用户行为分析
- **Conversion Tracking**: 询盘转化追踪
