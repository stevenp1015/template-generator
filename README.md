# 🎨 Algorithmic Template Generator

A React-based document template generator that uses **scientifically-proven design theory** and **psychologically-informed design principles** to create professional, visually appealing document templates.

## ✨ Features

### 🎯 Core Functionality
- **Algorithmic Design Generation**: Uses color theory, typography principles, and layout algorithms to create balanced, professional templates
- **Multiple Design Styles**: Corporate, Creative, Minimal, and Abstract styles
- **Color Theory Implementation**:
  - Monochromatic
  - Complementary
  - Analogous
  - Triadic
  - Split-Complementary color schemes
- **Typography Systems**: Carefully curated font pairings with modular scale systems
- **Intelligent Layouts**: 8+ predefined layouts with algorithmic variations
- **Decorative Elements**: Procedurally generated graphics based on design style

### 🤖 AI-Powered Suggestions
- Get design recommendations from AI based on your project description
- Automatic style, color, typography, and layout suggestions
- Design rationale and improvement tips

### 💾 Template Management
- Save your favorite templates locally
- Load and modify existing templates
- Rename and organize your template library
- Template preview thumbnails

### 📤 Export Options
- **PDF Export**: High-quality PDF generation
- Preview before export
- A4 format with proper scaling

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/template-generator.git
   cd template-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional)**

   For AI suggestions to work, create a `.env` file:
   ```bash
   cp .env.example .env
   ```

   Then add your OpenRouter API key:
   ```
   VITE_OPENROUTER_API_KEY=your_api_key_here
   ```

   Get your free API key at [https://openrouter.ai/](https://openrouter.ai/)

4. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Design Principles

This generator is built on established design principles:

### Color Theory
- **Harmony**: Uses color harmony rules to create visually balanced palettes
- **Contrast**: Ensures sufficient contrast for readability
- **Psychology**: Considers color psychology for different template styles

### Typography
- **Modular Scale**: Uses mathematical ratios for consistent sizing
- **Font Pairing**: Carefully selected heading/body combinations
- **Readability**: Optimized line heights and spacing

### Layout
- **Grid Systems**: Based on professional layout grids
- **White Space**: Proper use of negative space
- **Visual Hierarchy**: Clear information hierarchy
- **Balance**: Asymmetric and symmetric balance options

### Graphics
- **Style-Appropriate**: Decorative elements match template style
- **Non-Intrusive**: Graphics enhance without distracting
- **Procedural**: Algorithmically generated for uniqueness

## 🛠️ Technology Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS
- **nanostores** - State management
- **jsPDF & html2canvas** - PDF generation
- **Lucide React** - Icons
- **OpenRouter AI** - AI design suggestions (optional)

## 📁 Project Structure

```
template-generator/
├── src/
│   ├── components/
│   │   ├── TemplatePreview.jsx    # Template rendering component
│   │   └── ColorPicker.jsx        # Color selection component
│   ├── hooks/
│   │   ├── useTemplateGenerator.js    # Template generation logic
│   │   ├── useQwenAPI.js             # AI integration
│   │   └── useTemplatePersistence.js  # Local storage management
│   ├── utils/
│   │   └── designUtils.js        # Design algorithms (color, typography, layout, graphics)
│   ├── App.jsx                   # Main application component
│   └── main.jsx                  # Application entry point
├── .env.example                  # Environment variables template
└── package.json
```

## 🎯 Usage Guide

### Creating a Template

1. **Select a Style**: Choose from Corporate, Creative, Minimal, or Abstract
2. **Pick a Base Color**: Use the color picker to select your primary hue
3. **Choose Color Scheme**: Select a color harmony (monochromatic, complementary, etc.)
4. **Select Typography**: Pick from professionally paired font combinations
5. **Choose Layout**: Select from various layout templates
6. **Regenerate or Randomize**: Fine-tune or completely randomize

### Using AI Suggestions

1. Enter a description of your project (e.g., "I need a professional template for a marketing proposal")
2. Click "Get AI Suggestions"
3. Review the AI's recommendations
4. The suggestions will be automatically applied to your template

### Saving Templates

1. Click "Save Template"
2. Enter a memorable name
3. Access saved templates via "Manage Templates" or the dropdown

### Exporting

1. Review your template in the preview
2. Click "Export Template"
3. Your template will be downloaded as a PDF

## 🔮 Future Enhancements

- [ ] PNG/SVG export options
- [ ] Multi-page templates
- [ ] Custom content editing
- [ ] Template sharing via URL
- [ ] Dark mode
- [ ] Keyboard shortcuts
- [ ] Undo/redo functionality
- [ ] Template marketplace
- [ ] Collaborative editing

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for any purpose.

## 🙏 Acknowledgments

- Color theory based on established design principles
- Typography systems inspired by modular scale theory
- Layout algorithms influenced by grid design best practices

---

Built with ❤️ using React and science-based design principles
