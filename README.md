# 🎨 ThumbnailAI - Professional YouTube Thumbnail Generator

<div align="center">

![ThumbnailAI Logo](https://img.shields.io/badge/ThumbnailAI-Professional%20Generator-purple?style=for-the-badge&logo=youtube)

**Create stunning, click-worthy thumbnails for YouTube videos and Shorts using advanced AI technology**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-green?style=flat-square&logo=openai)](https://openai.com/)
[![Google Gemini](https://img.shields.io/badge/Google-Gemini%202.5-red?style=flat-square&logo=google)](https://ai.google.dev/)

[Live Demo](https://your-demo-url.com) • [Documentation](https://github.com/your-repo/docs) • [Report Bug](https://github.com/your-repo/issues) • [Request Feature](https://github.com/your-repo/issues)

</div>

---

## 🌟 Features Overview

ThumbnailAI revolutionizes thumbnail creation by combining AI-powered enhancement with YouTube optimization psychology. Generate professional thumbnails that boost your click-through rates and engagement.

### 🎯 **Multi-Format Generation**
- **YouTube Videos** (16:9 - 1920×1080) - Standard horizontal format
- **YouTube Shorts** (9:16 - 1080×1920) - Vertical format for mobile
- **Dual Generation** - Create both formats simultaneously
- **Custom Variants** - Generate multiple variations per format

### 🤖 **AI-Powered Enhancement**
- **OpenAI GPT-4 Integration** - Smart prompt enhancement for maximum CTR
- **Custom Prompt Optimization** - Enhance user prompts while preserving intent
- **YouTube Psychology** - Leverages proven click-through strategies
- **Intelligent Questionnaire** - Context-aware optimization based on content type

### 🛠️ **Professional Tools**
- **Image Upload & Enhancement** - Transform any photo into a thumbnail
- **Style Templates** - Gaming, Tech, Food, Travel, Business themes
- **Advanced Download Options** - PNG, clipboard, ZIP archives
- **Share & Collaborate** - Generate shareable links for team workflows

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Google Gemini API key ([Get here](https://aistudio.google.com/))
- OpenAI API key ([Get here](https://platform.openai.com/))
- Clerk account ([Get here](https://clerk.com/))

### Installation

1. **Clone & Install**
   ```bash
   git clone https://github.com/Tejas-Dherange/Thumbnail-Generator.git
   cd thumbnail-generator
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure your API keys:
   ```env
   # Google Gemini API
   GEMINI_API_KEY=your_google_gemini_api_key_here
   
   # OpenAI API
   OPENAI_API_KEY=your_openai_api_key_here
   
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
   CLERK_SECRET_KEY=your_clerk_secret_key_here
   
   # Optional: Cloudinary (for thumbnail storage)
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Application**
   Navigate to `http://localhost:3000`

---

## 💡 How It Works

### 1. **Content Input**
Choose your input method:
- 📷 **Upload Image** - Enhance existing photos
- ✍️ **Text Description** - Describe your video content  
- 🎨 **Custom Prompt** - Use detailed AI instructions
- 🔄 **Combination** - Mix multiple input types

### 2. **YouTube Optimization Questionnaire**
Our AI analyzes your content through strategic questions:

| Category | Options | Purpose |
|----------|---------|---------|
| **Video Type** | Tutorial, Gaming, Entertainment, Vlog, Review, Music, Cooking, Tech | Content-specific optimization |
| **Mood** | Exciting, Calm, Dramatic, Funny, Mysterious, Motivational | Emotional targeting |
| **Target Audience** | Kids (5-12), Teens (13-17), Young Adults (18-25), Adults (26-40), General | Demographic optimization |
| **Call to Action** | Watch Now, Don't Miss, Amazing Results, Mind Blown, You Won't Believe, Ultimate Guide | Engagement strategy |
| **Color Scheme** | Vibrant, Neon, Warm, Cool, Dark, Pastel | Visual aesthetic |
| **Text Placement** | Center Focus, Top Bold, Bottom Impact, Side Dynamic, Corner Accent | Layout optimization |

### 3. **AI Processing Pipeline**

```mermaid
graph LR
    A[User Input] --> B[OpenAI GPT-4]
    B --> C[Enhanced Prompt]
    C --> D[Google Gemini 2.5]
    D --> E[Generated Thumbnails]
    
    F[Questionnaire] --> D
    G[Style Template] --> D
```

- **Stage 1**: OpenAI GPT-4 enhances custom prompts with professional optimization
- **Stage 2**: Enhanced prompts + questionnaire data sent to Google Gemini
- **Stage 3**: High-quality thumbnails generated in specified formats
- **Stage 4**: Post-processing and format optimization

### 4. **Download & Share**
Multiple export options:
- 🖼️ **Individual PNG** - High-quality downloads
- 📋 **Clipboard Copy** - Instant sharing
- 🗂️ **ZIP Archive** - Bulk download all variants
- 🔗 **Share Links** - Collaborative workflows

---

## 🎨 Style Templates

<table>
<tr>
<td align="center">

**✨ Enhanced**<br>
Professional & Vibrant<br>
*General purpose*

</td>
<td align="center">

**🎮 Gaming**<br>
Bold & Energetic<br>
*Gaming content*

</td>
<td align="center">

**💻 Tech**<br>
Modern & Sleek<br>
*Technology videos*

</td>
</tr>
<tr>
<td align="center">

**🍕 Food**<br>
Appetizing & Vibrant<br>
*Cooking content*

</td>
<td align="center">

**✈️ Travel**<br>
Inspiring & Beautiful<br>
*Travel vlogs*

</td>
<td align="center">

**💼 Business**<br>
Professional & Clean<br>
*Business content*

</td>
</tr>
</table>

---

## 🔧 Technical Architecture

### **Frontend Stack**
- **Framework**: Next.js 15 with App Router
- **UI Library**: React 19 with Hooks
- **Styling**: Tailwind CSS v4 + Custom animations
- **Icons**: Lucide React
- **Authentication**: Clerk
- **Theme**: Dark/Light mode with system detection

### **Backend & AI**
- **Image Generation**: Google Gemini 2.5 Flash Image Preview
- **Prompt Enhancement**: OpenAI GPT-4
- **Image Processing**: Sharp for format optimization
- **File Handling**: JSZip for archives
- **Storage**: Cloudinary (optional)

### **API Architecture**

#### `/api/generateThumbnails` - Main Generation Endpoint

**Request Format:**
```typescript
interface ThumbnailRequest {
  // Content Input
  image?: File;              // Optional uploaded image
  text?: string;             // Optional description
  prompt?: string;           // Optional custom prompt
  
  // Generation Settings
  style: string;             // Style template
  selectedFormats: string[]; // ['youtube', 'shorts']
  variantCount: number;      // Number of variations (1-4)
  
  // YouTube Optimization
  videoType: string;         // Content category
  mood: string;              // Emotional tone
  targetAudience: string;    // Demographic target
  callToAction: string;      // Engagement strategy
  colorScheme: string;       // Visual palette
  textPlacement: string;     // Layout preference
}
```

**Response Format:**
```typescript
interface ThumbnailResponse {
  success: boolean;
  thumbnails: Array<{
    id: string;              // Unique identifier
    url: string;             // Data URL for preview
    imageData: string;       // Base64 encoded image
    description: string;     // AI-generated description
    format: 'horizontal' | 'vertical';
    formatName: 'youtube' | 'shorts';
    variant: number;         // Variation number
    prompt: string;          // Enhanced prompt used
    dimensions: string;      // Resolution (1920x1080 or 1080x1920)
  }>;
  enhancedPrompts: string[]; // OpenAI-enhanced prompts
  originalText: string;      // Original input text
  style: string;             // Applied style
  inputType: string;         // Input method used
  totalGenerated: number;    // Count of thumbnails
}
```

---

## 📊 Performance & Optimization

### **Generation Speed**
- ⚡ **Average**: 8-15 seconds per thumbnail
- 🔄 **Parallel Processing**: Multiple variants generated simultaneously
- 📈 **Optimized Prompts**: Enhanced for faster AI processing

### **Image Quality**
- 🎯 **YouTube Standard**: 1920×1080 (16:9) at 95% JPEG quality
- 📱 **Shorts Optimized**: 1080×1920 (9:16) for mobile viewing
- 🖼️ **Format Preservation**: Automatic aspect ratio correction
- ✨ **Enhancement**: Smart image preprocessing with Sharp

### **Resource Management**
- 💾 **Memory Efficient**: Stream-based image processing
- 🔄 **Error Recovery**: Automatic fallback to template prompts
- 📈 **Scalable**: Handles multiple concurrent requests
- 🛡️ **Rate Limiting**: Built-in API protection

---

## 🔍 Advanced Usage

### **Custom Prompt Engineering**
For maximum control, use detailed custom prompts:

```
Create a vibrant gaming thumbnail with:
- Bold "EPIC WIN" text in yellow and red
- Dynamic action pose character
- Explosion effects in background
- High contrast lighting
- 1920x1080 format optimized for YouTube
```

### **Batch Generation**
Generate multiple variations efficiently:
```javascript
const request = {
  text: "Ultimate Cooking Guide",
  style: "food",
  selectedFormats: ["youtube", "shorts"],
  variantCount: 3,  // 3 variations per format = 6 total thumbnails
  // ... questionnaire responses
};
```

### **Integration Examples**

**React Component:**
```jsx
import { useState } from 'react';

const ThumbnailGenerator = () => {
  const [thumbnails, setThumbnails] = useState([]);
  
  const generateThumbnails = async (formData) => {
    const response = await fetch('/api/generateThumbnails', {
      method: 'POST',
      body: formData
    });
    
    const result = await response.json();
    setThumbnails(result.thumbnails);
  };
  
  return (
    // Your component JSX
  );
};
```

---

## 🛡️ Security & Privacy

### **Data Protection**
- 🔐 **API Key Security**: Server-side only, never exposed to client
- 🗃️ **No Data Persistence**: Images processed in memory, not stored
- 🔒 **Secure Authentication**: Clerk-powered user management
- 🌐 **HTTPS Only**: All API communications encrypted

### **Content Safety**
- ✅ **Content Filtering**: Built-in safety checks
- 🚫 **Abuse Prevention**: Rate limiting and validation
- 📝 **Terms Compliance**: YouTube and platform guidelines adherence

---

## 🚀 Deployment

### **Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### **Docker Deployment**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### **Environment Variables**
Required for production:
```env
GEMINI_API_KEY=         # Google Gemini API key
OPENAI_API_KEY=         # OpenAI API key
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=  # Clerk public key
CLERK_SECRET_KEY=       # Clerk secret key
CLOUDINARY_CLOUD_NAME=  # Optional: Cloudinary storage
CLOUDINARY_API_KEY=     # Optional: Cloudinary API key
CLOUDINARY_API_SECRET=  # Optional: Cloudinary secret
```

---

## 📈 Analytics & Monitoring

Track your thumbnail performance:
- 📊 **Generation Metrics**: Success rates, processing times
- 🎯 **Style Analytics**: Most popular templates and settings
- 🔄 **Usage Patterns**: Peak usage times and formats
- 📈 **Performance Monitoring**: API response times and error rates

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### **Development Setup**
```bash
# Fork and clone the repository
git clone https://github.com/your-username/thumbnail-generator.git

# Create a feature branch
git checkout -b feature/amazing-feature

# Make your changes and commit
git commit -m "Add amazing feature"

# Push to your fork
git push origin feature/amazing-feature

# Open a Pull Request
```

### **Contribution Guidelines**
- 🧪 Write tests for new features
- 📝 Update documentation
- 🎨 Follow existing code style
- ✅ Ensure all tests pass

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **OpenAI** for GPT-4 prompt enhancement capabilities
- **Google** for Gemini AI image generation
- **Clerk** for seamless authentication
- **Vercel** for optimal Next.js hosting
- **YouTube Creator Community** for insights and feedback

---

<div align="center">

**⭐ Star this repo if it helped you create amazing thumbnails! ⭐**

**Made with ❤️ for content creators worldwide**

[Website](https://your-website.com) • [Twitter](https://twitter.com/your-handle) • [YouTube](https://youtube.com/your-channel)

</div>

## ✨ Key Features

### 🎯 Multiple Format Generation
- **Horizontal Thumbnails** (16:9) - Perfect for YouTube videos
- **Vertical Thumbnails** (9:16) - Optimized for YouTube Shorts and Reels
- **Generate Both Formats** - Get thumbnails for all your content types

### 🤖 AI-Powered Enhancement
- **OpenAI GPT-4 Integration** - Intelligent prompt enhancement for maximum CTR
- **YouTube Psychology** - Prompts optimized using proven click-through strategies
- **Smart Questionnaire** - Tailored questions to enhance your specific content type

### 📥 Advanced Download Options
- **Individual Downloads** - Download each thumbnail separately as PNG
- **Clipboard Copy** - Copy images directly to clipboard for quick sharing
- **ZIP File Creation** - Download all thumbnails in a single ZIP file
- **Share Links** - Generate shareable links for your thumbnails

### 🎨 Professional Customization
- **Style Templates** - Gaming, Tech, Food, Travel, Business, and Enhanced styles
- **Custom Prompts** - Full control with detailed custom prompt support
- **Smart Enhancement** - AI improves uploaded images automatically

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Google Gemini API key
- OpenAI API key
- Clerk account for authentication

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd thumbnail-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key_here
   OPENAI_API_KEY=your_openai_api_key_here
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
   CLERK_SECRET_KEY=your_clerk_secret_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔑 API Keys Setup

### Google Gemini API
1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Create a new project or select existing
3. Generate an API key
4. Add to `.env.local` as `GEMINI_API_KEY`

### OpenAI API
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Navigate to API keys section
3. Create a new secret key
4. Add to `.env.local` as `OPENAI_API_KEY`

### Clerk Authentication
1. Visit [Clerk Dashboard](https://clerk.com/)
2. Create a new application
3. Copy the publishable and secret keys
4. Add to `.env.local`

## 🎯 How It Works

### 1. Content Input
- **Upload Image**: Add your photos for enhancement
- **Enter Text**: Describe your video content
- **Custom Prompt**: Use detailed AI instructions

### 2. YouTube Optimization (AI Enhancement)
The system asks strategic questions to optimize your thumbnails:
- **Video Type**: Tutorial, Gaming, Entertainment, etc.
- **Desired Mood**: Exciting, Dramatic, Funny, etc.
- **Target Audience**: Age groups and demographics
- **Call to Action**: Style of engagement text
- **Color Scheme**: Visual aesthetic preferences
- **Text Placement**: Optimal text positioning

### 3. AI Processing
- **OpenAI GPT-4** analyzes your inputs and creates optimized prompts
- **Google Gemini** generates high-quality images based on enhanced prompts
- **Multiple formats** created simultaneously for different platforms

### 4. Download & Share
- **Individual PNG downloads** for each thumbnail
- **Clipboard copying** for immediate use
- **ZIP file creation** for bulk downloads
- **Share links** for collaboration

## 📊 API Endpoints

### `/api/generateThumbnails`
**POST** - Main thumbnail generation endpoint

**Request Body (FormData):**
```javascript
{
  image?: File,              // Optional uploaded image
  text?: string,             // Optional description text
  prompt?: string,           // Optional custom prompt
  style: string,             // Style template (enhanced, gaming, etc.)
  generateBothFormats: boolean, // Generate horizontal + vertical
  
  // YouTube optimization parameters
  videoType: string,         // tutorial, gaming, entertainment, etc.
  mood: string,              // exciting, calm, dramatic, etc.
  targetAudience: string,    // kids, teens, adults, etc.
  callToAction: string,      // watch now, don't miss, etc.
  colorScheme: string,       // vibrant, neon, warm, etc.
  textPlacement: string      // center, top, bottom, etc.
}
```

**Response:**
```javascript
{
  success: boolean,
  thumbnails: [
    {
      id: string,
      url: string,           // Data URL for image
      imageData: string,     // Base64 image data
      description: string,   // AI-generated description
      format: string,        // 'horizontal' or 'vertical'
      prompt: string,        // Enhanced prompt used
      dimensions: string     // '1920x1080' or '1080x1920'
    }
  ],
  enhancedPrompts: string[], // OpenAI-enhanced prompts
  originalText: string,
  style: string,
  inputType: string,
  generatedFormats: string[],
  totalGenerated: number
}
```

## 🎨 Style Templates

### 📱 Available Styles
- **Enhanced** (✨) - Professional & vibrant
- **Gaming** (🎮) - Bold & energetic  
- **Tech** (💻) - Modern & sleek
- **Food** (🍕) - Appetizing & vibrant
- **Travel** (✈️) - Inspiring & beautiful
- **Business** (💼) - Professional & clean

Each style applies specific visual enhancements and color schemes optimized for the content type.

## 🤖 AI Enhancement Details

### OpenAI GPT-4 Prompt Engineering
The system uses advanced prompt engineering to:
- Analyze video content context
- Apply YouTube psychology principles
- Optimize for click-through rates
- Consider target audience preferences
- Generate format-specific instructions

### Google Gemini Image Generation
- **Model**: `gemini-2.5-flash-image-preview`
- **Dual format generation** for YouTube and Shorts
- **High-quality output** with professional enhancement
- **Smart image processing** for uploaded photos

## 💾 Download Features

### Individual Downloads
- High-quality PNG files
- Automatic filename generation
- Format-specific naming (horizontal/vertical)
- Timestamp-based unique identifiers

### Clipboard Integration
- Direct image copying to system clipboard
- Cross-platform compatibility
- Instant sharing capability
- Error handling for unsupported browsers

### ZIP File Creation
- **JSZip library** integration
- Multiple thumbnails in single archive
- Organized file naming
- Efficient compression

## 🔧 Technical Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React features
- **Tailwind CSS v4** - Utility-first styling
- **Lucide React** - Icon library
- **Clerk** - Authentication and user management

### Backend
- **Google Gemini 2.5 Flash** - Image generation AI
- **OpenAI GPT-4** - Prompt enhancement
- **JSZip** - ZIP file creation
- **Next.js API Routes** - Server-side processing

### Deployment
- **Vercel** recommended for optimal Next.js performance
- **Environment variables** for secure API key management
- **Static optimization** for improved loading speeds

## 🚀 Advanced Features

### Generation History
- **Persistent Storage** - Tracks recent generations
- **Quick Reload** - Restore previous thumbnails
- **Metadata Tracking** - Style, mood, and settings history
- **Visual Preview** - Thumbnail gallery with format indicators

### Enhanced Prompts Display
- **AI Transparency** - View OpenAI-generated prompts
- **Prompt Copying** - Reuse successful prompts
- **Format-Specific** - Different prompts for horizontal/vertical
- **Performance Insights** - Understanding what makes thumbnails effective

## 🔍 Troubleshooting

### Common Issues

**API Key Errors**
- Verify all environment variables are set correctly
- Check API key validity and quotas
- Ensure proper formatting (no extra spaces/quotes)

**Image Upload Issues**
- Maximum file size: 10MB
- Supported formats: JPEG, PNG, WebP
- Check network connectivity for large files

**Generation Failures**
- Verify both Gemini and OpenAI API keys
- Check API quotas and billing status
- Try with simpler prompts if complex requests fail

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 📄 License

This project is licensed under the MIT License.

---

**Made with ❤️ for content creators who want to maximize their click-through rates and engagement!**
