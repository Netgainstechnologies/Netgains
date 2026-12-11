# Contact Page Navigation Implementation Guide

## Overview
Your B2B SaaS website now has a **single, centralized Contact Page** that automatically preselects the correct product based on which product page the user came from.

---

## How It Works

### 1. **Single Contact Page**
- Location: `/src/app/components/contact/ContactPage.tsx`
- URL: `/contact` or `/contact?product=<productId>`
- One page serves ALL products

### 2. **Product Auto-Preselection**
When a user clicks "Contact Us" or "Request Demo" from any product page, the Contact page:
- ✅ Auto-selects the product in the dropdown
- ✅ Highlights the selection with a blue background
- ✅ Shows helper text: "We've selected this based on the page you came from. You can change it if needed."
- ✅ Allows users to manually change the selection

### 3. **Navigation Flow**

```
Product Page (e.g., M3C) 
    ↓ 
User clicks "Contact Us" / "Schedule Demo"
    ↓
Navigate to: /contact?product=m3c
    ↓
Contact Page loads with "M3C Quantum" pre-selected
```

---

## Product ID Mapping

| Product Name             | Product ID        | URL Parameter             |
|--------------------------|-------------------|---------------------------|
| OfficeConnect           | officeconnect     | ?product=officeconnect    |
| SmartHybrid             | smarthybrid       | ?product=smarthybrid      |
| M3C Quantum             | m3c               | ?product=m3c              |
| Microsoft 365           | microsoft365      | ?product=microsoft365     |
| Microsoft 365 V2        | microsoft365v2    | ?product=microsoft365v2   |
| Google Workspace        | googleworkspace   | ?product=googleworkspace  |
| SpamFence               | spamfence         | ?product=spamfence        |
| Data Loss Prevention    | dlp               | ?product=dlp              |
| Promo                   | promo             | ?product=promo            |

---

## Implementation Example: M3C Quantum

### ✅ Already Implemented (M3C Page)

**File: `/src/app/components/m3c/FinalCTASection.tsx`**

```tsx
<Button 
  size="lg" 
  className="bg-white text-orange-600 hover:bg-gray-100 text-lg px-8"
  onClick={() => onNavigate && onNavigate('contact?product=m3c')}
>
  Get Started Free
</Button>

<Button 
  size="lg" 
  variant="outline" 
  className="border-2 border-white text-white hover:bg-white/10 text-lg px-8"
  onClick={() => onNavigate && onNavigate('contact?product=m3c')}
>
  Schedule Demo
</Button>
```

**Result:** When clicked, user is taken to `/contact?product=m3c` with "M3C Quantum" pre-selected.

---

## How to Add to Other Product Pages

### Step 1: Update Component to Accept `onNavigate`

For each Hero/CTA section component:

```tsx
// Add interface
interface HeroSectionProps {
  onNavigate?: (page: string) => void;
}

// Update component signature
export function HeroSection({ onNavigate }: HeroSectionProps) {
  // ... component code
}
```

### Step 2: Add Navigation to Buttons

Replace static buttons with clickable navigation:

```tsx
// ❌ Before (static button)
<Button>Contact Us</Button>

// ✅ After (with navigation)
<Button onClick={() => onNavigate?.('contact?product=<productId>')}>
  Contact Us
</Button>
```

### Step 3: Pass `onNavigate` from Page Component

Update the page file (e.g., `/src/app/pages/OfficeConnectPage.tsx`):

```tsx
export function OfficeConnectPage({ onNavigate }: OfficeConnectPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header activeService="OfficeConnect" onNavigate={onNavigate} />
      
      {/* Pass onNavigate to Hero/CTA sections */}
      <HeroSection onNavigate={onNavigate} />
      <FinalCTASection onNavigate={onNavigate} />
      
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
```

---

## Product-Specific Examples

### OfficeConnect
```tsx
onClick={() => onNavigate?.('contact?product=officeconnect')}
```

### SmartHybrid
```tsx
onClick={() => onNavigate?.('contact?product=smarthybrid')}
```

### Microsoft 365
```tsx
onClick={() => onNavigate?.('contact?product=microsoft365')}
```

### Google Workspace
```tsx
onClick={() => onNavigate?.('contact?product=googleworkspace')}
```

### SpamFence
```tsx
onClick={() => onNavigate?.('contact?product=spamfence')}
```

### Data Loss Prevention
```tsx
onClick={() => onNavigate?.('contact?product=dlp')}
```

### Promo
```tsx
onClick={() => onNavigate?.('contact?product=promo')}
```

---

## Reusable Contact Button Component

We've created a helper component for consistency:

**File: `/src/app/components/shared/ContactButton.tsx`**

```tsx
import { ContactButton } from '../shared/ContactButton';

// Usage in any component
<ContactButton 
  productId="m3c" 
  onNavigate={onNavigate} 
  variant="primary"
>
  Contact Us
</ContactButton>
```

**Props:**
- `productId` (required): Product identifier (e.g., "m3c", "officeconnect")
- `onNavigate` (required): Navigation function
- `variant`: "primary" | "secondary" | "outline" (default: "primary")
- `size`: "sm" | "default" | "lg" (default: "default")
- `children`: Button text (default: "Contact Us")
- `showIcon`: Show mail/arrow icons (default: true)

---

## Testing the Flow

### Test 1: M3C to Contact
1. Navigate to `/m3c`
2. Scroll to "Final CTA" section
3. Click "Schedule Demo"
4. ✅ Contact page loads with "M3C Quantum" selected

### Test 2: Manual Product Change
1. From M3C, navigate to contact (M3C pre-selected)
2. Click the "Product of Interest" dropdown
3. Select "Google Workspace"
4. ✅ Selection changes to Google Workspace

### Test 3: Direct Contact Access
1. Navigate directly to `/contact`
2. ✅ Dropdown shows "Select a product..." (no preselection)

---

## Visual Indicators

### Auto-Selected State
- **Background:** Light blue (`bg-blue-50`)
- **Border:** Blue (`border-blue-300`)
- **Helper Text:** Blue info icon + "We've selected this based on the page you came from..."

### Manual Selection
- **Background:** White
- **Border:** Gray
- **No helper text**

---

## Scalability

### Adding New Products
1. Add product to dropdown in `/src/app/components/contact/ContactPage.tsx`:
   ```tsx
   const products = [
     // ... existing products
     { value: "newproduct", label: "New Product Name" },
   ];
   ```

2. Update product page navigation:
   ```tsx
   onClick={() => onNavigate?.('contact?product=newproduct')}
   ```

3. **That's it!** No changes needed to Contact page logic.

---

## Technical Implementation Details

### URL Parsing
```tsx
// In App.tsx
const preselectedProduct = isContactPage && currentPage.includes('?product=')
  ? currentPage.split('?product=')[1]
  : undefined;
```

### Form State Management
```tsx
// In ContactPage.tsx
const [formData, setFormData] = useState({
  productOfInterest: preselectedProduct || "",
  // ... other fields
});

useEffect(() => {
  if (preselectedProduct) {
    setFormData((prev) => ({
      ...prev,
      productOfInterest: preselectedProduct,
    }));
  }
}, [preselectedProduct]);
```

---

## Summary

✅ **One Contact Page** serves all 9 products  
✅ **Auto-preselection** works via URL parameters  
✅ **Visual feedback** shows which product was selected  
✅ **User control** - can manually change selection  
✅ **Scalable** - easy to add new products  
✅ **Consistent UX** across all product pages  

**Status:** M3C Quantum is fully implemented and working. Other product pages need the same button updates following the examples above.
