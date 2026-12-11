# Blog Article Quick Start Guide

## 🚀 Create a New Blog Article in 5 Minutes

### Step 1: Create Article File

Create a new file in `/src/app/components/blog/articles/YourArticleTitle.tsx`

### Step 2: Copy This Template

```tsx
import { BlogLayout } from '../BlogLayout';
import { 
  Introduction, 
  BlogSection, 
  SectionHeader, 
  SectionDivider,
  HighlightBox,
  KeyPointsList
} from '../BlogSection';
import { Shield } from 'lucide-react';

interface YourArticleTitleProps {
  onBack: () => void;
}

export function YourArticleTitle({ onBack }: YourArticleTitleProps) {
  return (
    <BlogLayout
      title="Your Article Title Goes Here"
      subtitle="Optional subtitle for additional context"
      author="NetGains Team"
      date="December 30, 2025"
      readTime="10 min read"
      category="Email Infrastructure"
      onBack={onBack}
    >
      {/* Introduction Section */}
      <Introduction>
        <p className="mb-4">
          Your opening paragraph with larger text goes here. Set the context
          and hook the reader.
        </p>
        <p>
          Second paragraph if needed.
        </p>
      </Introduction>

      {/* Main Content Section */}
      <BlogSection variant="white">
        <SectionHeader>First Main Topic</SectionHeader>
        
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          Your content paragraph here...
        </p>

        <KeyPointsList
          variant="check"
          points={[
            "Key point 1",
            "Key point 2",
            "Key point 3"
          ]}
        />
      </BlogSection>

      <SectionDivider />

      {/* Alternating Gray Section */}
      <BlogSection variant="gray">
        <SectionHeader>Second Main Topic</SectionHeader>
        
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          More content...
        </p>

        <HighlightBox 
          variant="blue" 
          icon={<Shield className="w-6 h-6" />}
          title="Important Note"
        >
          <p>Your highlighted content goes here.</p>
        </HighlightBox>
      </BlogSection>

      {/* Punchline automatically added by BlogLayout */}
    </BlogLayout>
  );
}
```

### Step 3: Add to Blog List

Edit `/src/app/components/blog/BlogListPage.tsx`:

```tsx
const blogPosts: BlogPost[] = [
  {
    id: 'your-article-slug',
    title: 'Your Article Title Goes Here',
    excerpt: 'Brief description of what the article covers...',
    category: 'Email Infrastructure',
    date: 'December 30, 2025',
    readTime: '10 min',
    author: 'NetGains Team'
  },
  // ... existing articles
];
```

### Step 4: Add to Router

Edit `/src/app/pages/BlogPage.tsx`:

**Add import at top:**
```tsx
import { YourArticleTitle } from '../components/blog/articles/YourArticleTitle';
```

**Add case in renderArticle():**
```tsx
case 'your-article-slug':
  return <YourArticleTitle onBack={handleBackToBlog} />;
```

### Step 5: Done! 🎉

Your article is now live and accessible.

---

## 🎨 Component Cheat Sheet

### BlogSection Variants
```tsx
<BlogSection variant="white">    {/* Default white */}
<BlogSection variant="gray">     {/* Alternating gray */}
<BlogSection variant="blue">     {/* Light blue tint */}
<BlogSection variant="highlight"> {/* Blue with left border */}
```

### HighlightBox Variants
```tsx
<HighlightBox variant="blue">   {/* Primary blue */}
<HighlightBox variant="green">  {/* Security green */}
<HighlightBox variant="yellow"> {/* Highlight yellow */}
<HighlightBox variant="red">    {/* Accent red */}
```

### List Variants
```tsx
<KeyPointsList variant="check">  {/* Green checkmarks */}
<KeyPointsList variant="bullet"> {/* Simple bullets */}
<KeyPointsList variant="number"> {/* Numbered items */}
```

### Currency Display
```tsx
<PricingDisplay amount={99} period="month" />
{/* Automatically shows $ or ₹ based on user location */}
```

---

## 📋 Best Practices

1. **Always start with Introduction** - Sets context with larger text
2. **Alternate section backgrounds** - white → gray → white → gray
3. **Use SectionDivider** between major topics
4. **Add visual emphasis** - HighlightBox for important points
5. **Keep paragraphs readable** - Use `text-lg` and `leading-relaxed`
6. **Break up text** - Use KeyPointsList for bullets
7. **Don't touch punchline** - It's automatic and mandatory

---

## 🔍 Common Patterns

### Introduction + 3 Sections
```tsx
<Introduction>...</Introduction>

<BlogSection variant="white">...</BlogSection>
<SectionDivider />
<BlogSection variant="gray">...</BlogSection>
<SectionDivider />
<BlogSection variant="white">...</BlogSection>
```

### With Pricing
```tsx
<BlogSection variant="white">
  <SectionHeader>Pricing</SectionHeader>
  
  <div className="grid md:grid-cols-2 gap-8">
    <PricingCard
      title="Basic"
      amount={99}
      features={["Feature 1", "Feature 2"]}
    />
    <PricingCard
      title="Pro"
      amount={299}
      features={["Feature 1", "Feature 2"]}
      highlighted={true}
    />
  </div>
</BlogSection>
```

### With Quote
```tsx
<QuoteCallout author="Sarah Chen" role="VP Engineering">
  This tool saved us months of development time.
</QuoteCallout>
```

### Two Column Layout
```tsx
<TwoColumnLayout
  left={
    <div>
      <h3>Text Content</h3>
      <p>Explanation...</p>
    </div>
  }
  right={
    <HighlightBox variant="blue" icon={<Shield />}>
      Visual emphasis
    </HighlightBox>
  }
/>
```

---

## ✅ Pre-Launch Checklist

- [ ] Article file created in `/articles/` folder
- [ ] Added to `blogPosts` array in BlogListPage.tsx
- [ ] Added import to BlogPage.tsx
- [ ] Added case statement to BlogPage.tsx router
- [ ] Uses Introduction component for opening
- [ ] Has clear SectionHeaders for main topics
- [ ] Includes visual emphasis (HighlightBox, etc.)
- [ ] Typography hierarchy is clear (H2 > Body)
- [ ] Tested on mobile (responsive)
- [ ] Punchline appears automatically at end

---

## 🆘 Troubleshooting

**Article not showing in list?**
- Check `id` in blogPosts array matches case statement

**Currency not switching?**
- Make sure you're inside BlogLayout (auto-detects)
- Use `<PricingDisplay amount={99} />` component

**Punchline missing?**
- It's automatic in BlogLayout - don't add manually

**Text too small?**
- Use `text-lg` for body paragraphs
- Use `leading-relaxed` for better readability

**Sections look wrong?**
- Wrap in `<BlogSection variant="...">` component
- Use `<SectionHeader>` for titles

---

## 📚 Full Documentation

See `/BLOG_REDESIGN_DOCUMENTATION.md` for complete details.

---

**Questions?** Check the example article: `/articles/EmailInfrastructureGuide.tsx`
