# 🚀 AI Thumbnail Generator - Enhanced YouTube Edition

A powerful Next.js application that generates stunning thumbnails for YouTube videos and Shorts using AI. Features multiple format generation, OpenAI-powered prompt enhancement, and comprehensive download options.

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
