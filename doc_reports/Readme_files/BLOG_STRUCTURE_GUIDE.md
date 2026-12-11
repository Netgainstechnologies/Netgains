# Blog Layout Structure Guide

## Overview

The blog system has been redesigned with a professional, structured layout that includes:

1. **Prominent Header Section** - Clear display of blog title, category, author, date, and read time
2. **Well-Demarcated Sections** - Visual structure with proper spacing and backgrounds
3. **Dynamic Currency Display** - Automatic INR/USD switching based on visitor location
4. **Punchline Callout Section** - Branded closing message highlighting NetGains' value proposition

## BlogLayout Component

The `BlogLayout` component now provides:

- **Automatic header generation** with title, category badge, meta information
- **Currency detection** via timezone (India → ₹, Rest of World → $)
- **Structured article wrapper** with proper spacing
- **Built-in punchline section** with the exact copy:
  > "Email delivery is not a feature — it is a full-time operational responsibility. NetGains exists so your teams don't have to carry that risk."
- **Related articles CTA** at the bottom

## New Helper Components (`BlogSection.tsx`)

### 1. BlogSection
Create well-demarcated content sections:

```tsx
import { BlogSection } from '../BlogSection';

<BlogSection variant="default">
  {/* Your content */}
</BlogSection>

<BlogSection variant="highlight">
  {/* Highlighted content with blue background */}
</BlogSection>

<BlogSection variant="subtle">
  {/* Subtle gray background */}
</BlogSection>
```

### 2. SectionDivider
Visual break between major sections:

```tsx
import { SectionDivider } from '../BlogSection';

<SectionDivider />
```

### 3. PricingDisplay
Automatically shows correct currency:

```tsx
import { PricingDisplay } from '../BlogSection';

<PricingDisplay amount={99} period="month" />
// Shows: $99/month (USA) or ₹8,217/month (India)
```

### 4. KeyTakeaway
Highlight important points:

```tsx
import { KeyTakeaway } from '../BlogSection';
import { Lightbulb } from 'lucide-react';

<KeyTakeaway icon={<Lightbulb className="w-6 h-6" />}>
  <p>Important insight or key takeaway goes here</p>
</KeyTakeaway>
```

### 5. WarningCallout
Important warnings or cautions:

```tsx
import { WarningCallout } from '../BlogSection';
import { AlertCircle } from 'lucide-react';

<WarningCallout icon={<AlertCircle className="w-6 h-6" />}>
  <p>Critical warning or caution message</p>
</WarningCallout>
```

### 6. InfoCallout
Informational highlights:

```tsx
import { InfoCallout } from '../BlogSection';
import { Info } from 'lucide-react';

<InfoCallout icon={<Info className="w-6 h-6" />}>
  <p>Helpful information or tip</p>
</InfoCallout>
```

## Article Structure Best Practices

### 1. Start with Table of Contents
```tsx
<InfoCallout icon={<Info className="w-5 h-5" />}>
  <h2 className="mb-4">In This Article</h2>
  <ul className="space-y-2 text-gray-700">
    <li>• Topic 1</li>
    <li>• Topic 2</li>
    <li>• Topic 3</li>
  </ul>
</InfoCallout>
```

### 2. Use Sections for Major Topics
```tsx
<BlogSection variant="default">
  <h2 className="mb-6">Major Topic Title</h2>
  <p className="text-gray-700 mb-4">Content here...</p>
</BlogSection>

<SectionDivider />

<BlogSection variant="highlight">
  <h2 className="mb-6">Highlighted Section</h2>
  <p className="text-gray-700 mb-4">Important content...</p>
</BlogSection>
```

### 3. Add Visual Emphasis
```tsx
<KeyTakeaway icon={<CheckCircle className="w-6 h-6" />}>
  <h3 className="mb-3">Key Point</h3>
  <p>This is a crucial takeaway from this section</p>
</KeyTakeaway>

<WarningCallout icon={<AlertCircle className="w-6 h-6" />}>
  <h3 className="mb-3">Important Warning</h3>
  <p>Be careful about this specific issue</p>
</WarningCallout>
```

### 4. End with Section CTA (Optional)
```tsx
<section className="mb-12">
  <div className="bg-gradient-to-br from-[#0974B0] to-[#219E4A] text-white p-8 rounded-xl">
    <h2 className="text-white mb-4">Need Help?</h2>
    <p className="text-white/90 mb-6">
      Our experts can help you implement these strategies
    </p>
    <Button className="bg-white text-[#0974B0]">
      Contact Us
    </Button>
  </div>
</section>
```

## Complete Example

```tsx
import { BlogLayout } from '../BlogLayout';
import { BlogSection, SectionDivider, KeyTakeaway, InfoCallout, PricingDisplay } from '../BlogSection';
import { Info, CheckCircle, Lightbulb } from 'lucide-react';

export function MyBlogArticle({ onBack }: { onBack: () => void }) {
  return (
    <BlogLayout
      title="Your Blog Title Here"
      description="Brief description of the article"
      author="NetGains Team"
      date="December 30, 2025"
      readTime="8 min"
      category="Email Infrastructure"
      onBack={onBack}
    >
      {/* Table of Contents */}
      <InfoCallout icon={<Info className="w-5 h-5" />}>
        <h2 className="mb-4">In This Article</h2>
        <ul className="space-y-2">
          <li>• Introduction</li>
          <li>• Main Topic</li>
          <li>• Conclusion</li>
        </ul>
      </InfoCallout>

      {/* Introduction Section */}
      <BlogSection variant="default">
        <p className="text-lg text-gray-700">
          Introduction paragraph here...
        </p>
      </BlogSection>

      <SectionDivider />

      {/* Main Content */}
      <BlogSection variant="highlight">
        <h2 className="mb-6">Main Topic</h2>
        <p className="text-gray-700 mb-4">Content here...</p>
        
        <KeyTakeaway icon={<Lightbulb className="w-6 h-6" />}>
          <h3 className="mb-3">Key Insight</h3>
          <p>Important takeaway message</p>
        </KeyTakeaway>
      </BlogSection>

      {/* Pricing Example */}
      <BlogSection variant="subtle">
        <h2 className="mb-6">Pricing</h2>
        <p className="text-gray-700">
          Our solution starts at <PricingDisplay amount={99} period="month" />
        </p>
      </BlogSection>
    </BlogLayout>
  );
}
```

## What Happens Automatically

The BlogLayout component automatically provides:

1. ✅ Back to Blog navigation button
2. ✅ Prominent header with category badge
3. ✅ Title display (large, bold, prominent)
4. ✅ Author, date, and read time metadata
5. ✅ Proper article spacing and structure
6. ✅ Currency detection (INR for India, USD for others)
7. ✅ Section divider before punchline
8. ✅ Branded punchline callout section
9. ✅ Related articles CTA
10. ✅ Professional color palette matching brand guidelines

## Design Principles

- **Clean, professional look** - No excessive gradients or dark backgrounds
- **Strong typography hierarchy** - Clear heading levels
- **Generous white space** - Easy to read and scan
- **Visual emphasis** - Callouts, backgrounds, and borders for structure
- **Consistent spacing** - Predictable rhythm throughout
- **Brand colors** - Primary Blue (#0974B0), Security Green (#219E4A), Accent Red (#CE2232)

## Notes

- The punchline section is automatically added to ALL blog articles
- Currency conversion is approximate (1 USD ≈ 83 INR)
- All blog articles should use these components for consistency
- Keep content structure simple and scannable
- Use sections to break up long-form content
