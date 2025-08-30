// Generate topic-relevant images
const generateTopicImage = (theme, type) => {
  const dimensions = {
    poster: '400/600',
    logo: '300/300', 
    banner: '800/300',
    social: '400/400'
  }
  
  const randomId = Math.floor(Math.random() * 1000) + 1
  return `https://picsum.photos/${dimensions[type] || '400/400'}?random=${randomId}`
}

// Generate explanations based on theme and type
const generateExplanation = (theme, type) => {
  const explanations = {
    poster: {
      typography: `Bold sans-serif typography chosen for maximum impact and readability. The font hierarchy guides viewers through the ${theme} content effectively, ensuring key information stands out at viewing distance.`,
      colors: `Color palette selected to reflect the ${theme} brand identity. High contrast ensures accessibility while the chosen hues evoke the appropriate emotional response for the target audience.`,
      layout: `Vertical poster format optimized for ${theme} display. Strategic white space and grid system create visual hierarchy that draws attention to critical information first.`,
      mood: `Professional yet engaging design that captures the essence of ${theme}. The visual approach balances credibility with approachability to connect with the intended audience.`
    },
    logo: {
      typography: `Clean, geometric typeface ensures ${theme} brand recognition across all applications. Letterform modifications create uniqueness while maintaining excellent legibility at any scale.`,
      colors: `Carefully selected color scheme represents ${theme} values and industry standards. The palette works effectively in both digital and print applications while ensuring brand consistency.`,
      layout: `Balanced composition with optimal icon-to-text ratio for ${theme} branding. The design follows golden ratio principles for visual harmony and memorable brand recognition.`,
      mood: `Trustworthy and modern aesthetic that positions ${theme} as an industry leader. The design conveys professionalism while remaining approachable and innovative.`
    },
    banner: {
      typography: `Web-optimized typography ensures ${theme} messaging remains clear across all devices. Font weights and sizes create proper information hierarchy for digital consumption.`,
      colors: `Digital-first color scheme optimized for ${theme} online presence. Colors maintain vibrancy across different screens while ensuring accessibility compliance standards.`,
      layout: `Responsive banner design adapts perfectly to ${theme} digital platforms. The 16:9 aspect ratio works seamlessly across social media, websites, and digital advertising.`,
      mood: `Dynamic yet professional design that captures ${theme} energy. The visual approach builds trust while encouraging user engagement and action.`
    },
    social: {
      typography: `Mobile-first typography optimized for ${theme} social media presence. Font choices ensure readability in crowded feeds while maintaining brand personality.`,
      colors: `Eye-catching color palette designed to make ${theme} content stand out in social feeds. High contrast ensures visibility across different lighting conditions and devices.`,
      layout: `Square format perfectly optimized for ${theme} social media strategy. Minimal text and strong visual focus follow platform best practices for maximum engagement.`,
      mood: `Engaging and shareable design that amplifies ${theme} social presence. The aesthetic balances professional credibility with social media appeal for broader reach.`
    }
  }
  
  return explanations[type] || explanations.poster
}

export const generateDesign = async (theme, type) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    designUrl: generateTopicImage(theme, type),
    explanation: generateExplanation(theme, type),
    theme,
    type,
    timestamp: new Date().toISOString()
  };
};