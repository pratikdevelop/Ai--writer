// Mock data for AI Writing Assistant Landing Page

export const pricingTiers = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for trying out our AI writing assistant',
    features: [
      '5,000 words per month',
      'Basic templates',
      'Email support',
      '1 user',
      'Standard writing quality'
    ],
    cta: 'Get Started',
    popular: false
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'Ideal for professionals and content creators',
    features: [
      '100,000 words per month',
      'All premium templates',
      'Priority support',
      '5 users',
      'Advanced AI quality',
      'Plagiarism checker',
      'SEO optimization'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'For teams and agencies with high-volume needs',
    features: [
      'Unlimited words',
      'Custom templates',
      'Dedicated support',
      'Unlimited users',
      'Premium AI quality',
      'API access',
      'Custom integrations',
      'Team collaboration'
    ],
    cta: 'Contact Sales',
    popular: false
  }
];

export const competitors = [
  {
    feature: 'Words per month (Pro)',
    us: '100,000',
    jasper: '50,000',
    copyai: '75,000',
    writesonic: '60,000'
  },
  {
    feature: 'Price (Pro Plan)',
    us: '$29/mo',
    jasper: '$49/mo',
    copyai: '$36/mo',
    writesonic: '$39/mo'
  },
  {
    feature: 'AI Models',
    us: 'GPT-4o, Claude, Gemini',
    jasper: 'GPT-4',
    copyai: 'GPT-3.5',
    writesonic: 'GPT-4'
  },
  {
    feature: 'Templates',
    us: '100+',
    jasper: '50+',
    copyai: '90+',
    writesonic: '70+'
  },
  {
    feature: 'Plagiarism Checker',
    us: true,
    jasper: true,
    copyai: false,
    writesonic: true
  },
  {
    feature: 'SEO Optimization',
    us: true,
    jasper: true,
    copyai: false,
    writesonic: true
  },
  {
    feature: 'API Access',
    us: true,
    jasper: 'Enterprise only',
    copyai: 'Enterprise only',
    writesonic: true
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Content Marketing Manager',
    company: 'TechFlow Inc',
    content: 'This AI writing assistant has transformed our content production. We\'re creating 3x more content in half the time, and the quality is consistently excellent.',
    avatar: 'SM',
    rating: 5
  },
  {
    id: 2,
    name: 'James Rodriguez',
    role: 'Freelance Writer',
    company: 'Independent',
    content: 'As a freelancer, this tool is a game-changer. I can take on more clients and deliver faster without sacrificing quality. The AI suggestions are incredibly helpful.',
    avatar: 'JR',
    rating: 5
  },
  {
    id: 3,
    name: 'Emily Chen',
    role: 'Marketing Director',
    company: 'GrowthLabs',
    content: 'The ROI is incredible. We\'ve reduced our content creation costs by 60% while actually improving our engagement rates. Best investment we\'ve made.',
    avatar: 'EC',
    rating: 5
  },
  {
    id: 4,
    name: 'Michael Thompson',
    role: 'Blogger & Entrepreneur',
    company: 'ThompsonTech Blog',
    content: 'I was skeptical at first, but the AI understands context amazingly well. It feels like having a professional writing partner available 24/7.',
    avatar: 'MT',
    rating: 5
  }
];

export const demoTemplates = [
  {
    id: 'blog',
    name: 'Blog Post',
    description: 'Generate engaging blog content',
    prompt: 'Write a blog post introduction about'
  },
  {
    id: 'social',
    name: 'Social Media',
    description: 'Create captivating social posts',
    prompt: 'Write a social media post about'
  },
  {
    id: 'email',
    name: 'Email Copy',
    description: 'Craft compelling email content',
    prompt: 'Write an email about'
  },
  {
    id: 'product',
    name: 'Product Description',
    description: 'Write persuasive product copy',
    prompt: 'Write a product description for'
  }
];

export const mockAIResponses = {
  blog: "Artificial intelligence is revolutionizing the way we create content. In today's fast-paced digital landscape, businesses and content creators are constantly seeking ways to produce high-quality content more efficiently. AI writing assistants have emerged as powerful tools that combine the creativity of human writers with the speed and consistency of machine learning.\n\nThese innovative platforms don't replace human creativity—they enhance it. By handling routine writing tasks and providing intelligent suggestions, AI writing assistants free up creators to focus on strategy, storytelling, and adding that unique human touch that resonates with audiences.",
  
  social: "🚀 Just discovered the future of content creation! AI writing assistants are changing the game for marketers, writers, and entrepreneurs. Imagine cutting your writing time in half while improving quality. That's not a dream—it's today's reality. #ContentMarketing #AIWriting #ProductivityHack",
  
  email: "Subject: Transform Your Content Creation Process\n\nHi there,\n\nI wanted to share something that's revolutionized how we create content at [Company Name]. We've started using an AI writing assistant, and the results have been remarkable.\n\nIn just the first month, we've:\n- Increased our content output by 200%\n- Reduced writing time by 50%\n- Maintained (and even improved) our quality standards\n\nThe best part? Our writers love it because it handles the routine stuff, letting them focus on creative strategy and storytelling.\n\nI'd love to show you how it works. Are you available for a quick 15-minute demo this week?",
  
  product: "Premium Wireless Noise-Cancelling Headphones\n\nImmerse yourself in pure, uninterrupted sound with our flagship wireless headphones. Featuring advanced active noise cancellation technology, these headphones create your personal audio sanctuary wherever you go.\n\nKey Features:\n• Industry-leading 40-hour battery life\n• Premium comfort with memory foam ear cushions\n• Crystal-clear call quality with AI-powered microphones\n• Seamless multi-device connectivity\n• Foldable design with premium carrying case\n\nWhether you're working from home, traveling, or simply enjoying your favorite music, these headphones deliver an exceptional audio experience that adapts to your lifestyle."
};

export const chatbotResponses = [
  {
    question: 'pricing',
    answer: 'We offer three plans: Free ($0/month with 5,000 words), Pro ($29/month with 100,000 words), and Enterprise ($99/month with unlimited words). All paid plans include a 14-day free trial with no credit card required!'
  },
  {
    question: 'how it works',
    answer: 'Our AI writing assistant uses advanced language models (GPT-4o, Claude, and Gemini) to understand your writing needs. Simply select a template, provide your topic or brief, and our AI generates high-quality content in seconds. You can then edit and refine the output to match your voice perfectly.'
  },
  {
    question: 'templates',
    answer: 'We offer 100+ templates for various content types including blog posts, social media captions, email campaigns, product descriptions, ad copy, landing pages, and much more. New templates are added regularly based on user feedback!'
  },
  {
    question: 'quality',
    answer: 'Our AI is trained on high-quality content and uses the latest language models. Plus, we include built-in plagiarism checking and SEO optimization. However, we always recommend reviewing and adding your personal touch to make the content truly yours.'
  },
  {
    question: 'support',
    answer: 'Free users get email support with 24-hour response time. Pro users receive priority support with 4-hour response time. Enterprise customers get dedicated support with a direct line to our team. We also have extensive documentation and video tutorials!'
  }
];