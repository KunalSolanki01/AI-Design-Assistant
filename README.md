# AI Design Assistant

A transparent AI-powered design generator that creates graphics and explains design decisions   

## Team: StackCrew

### Team Members & Contributions

**Kunal Solanki** - Team Leader  
*LinkedIn: [kunal-solanki](https://www.linkedin.com/in/kunal-solanki-642220321/)*  
**Contributions:**
- Project architecture and planning
- React component development (InputForm, Layout)
- State management and API integration
- Team coordination and code reviews

**Nishiraj Singh Panwar**  
*LinkedIn: [nishiraj-singh-panwar](https://www.linkedin.com/in/nishiraj-singh-panwar/)*  
**Contributions:**
- UI/UX design and component styling
- DesignPreview component development
- TailwindCSS configuration and theming
- Responsive design implementation

**Shankar Soni**  
*LinkedIn: [shankar-soni](https://www.linkedin.com/in/shankar-soni-82b246337/)*  
**Contributions:**
- ExplanationPanel component development
- Mock API design and implementation
- Animation integration with Framer Motion
- Testing and bug fixes

## Features

- **Theme-based Design Generation**: Enter any theme (e.g., "Tech Conference Poster")
- **Multiple Design Types**: Poster, Logo, Banner, Social Media Post
- **Transparent AI Explanations**: Detailed breakdown of typography, colors, layout, and mood choices
- **Responsive Design**: Works seamlessly on mobile and desktop
- **Smooth Animations**: Framer Motion powered transitions

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: TailwindCSS + shadcn/ui components
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Mock AI**: Local JSON simulation (easily replaceable with real LLM)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── InputForm.jsx    # User input form
│   ├── DesignPreview.jsx # Generated design display
│   ├── ExplanationPanel.jsx # AI decision explanations
│   ├── Layout.jsx       # Main layout wrapper
│   └── Footer.jsx       # Team contact footer
├── pages/
│   └── Home.jsx         # Main application page
├── utils/
│   └── mockApi.js       # Mock AI API responses
└── lib/
    └── utils.js         # Utility functions
```

## Extending with Real AI

The mock API in `src/utils/mockApi.js` can be easily replaced with real AI services:

1. Replace `generateDesign()` function with actual API calls
2. Update response format to match your AI service
3. Add error handling and loading states as needed

## Design Explanation Format

Each generated design includes explanations for:
- **Typography**: Font choices and reasoning
- **Colors**: Color palette and psychological impact
- **Layout**: Composition and visual hierarchy
- **Mood**: Overall feeling and target audience appeal

---

**Built with ❤️ by Team StackCrew**
