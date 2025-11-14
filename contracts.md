# API Contracts - AI Writing Assistant Landing Page

## Overview
This document outlines the integration between frontend mock data and backend API implementation for the AI Writing Assistant SaaS landing page.

## Current Mock Data (Frontend)
Located in: `/app/frontend/src/data/mock.js`

### Mocked Features:
1. **Live Demo AI Generation** - Uses `mockAIResponses` object
2. **Chatbot Responses** - Uses `chatbotResponses` array with pattern matching
3. **Pricing Tiers** - Static data from `pricingTiers`
4. **Competitor Comparison** - Static data from `competitors`
5. **Testimonials** - Static data from `testimonials`

## Backend API Contracts

### 1. AI Content Generation API
**Endpoint:** `POST /api/generate`

**Request:**
```json
{
  "template": "blog" | "social" | "email" | "product",
  "prompt": "string (user input topic)"
}
```

**Response:**
```json
{
  "content": "string (AI-generated content)",
  "template": "string",
  "timestamp": "ISO datetime"
}
```

**Integration:**
- Replace mock response in `LiveDemo.jsx` component
- Use AI model: GPT-4o via Emergent LLM Key
- Template-specific prompts to guide AI generation

---

### 2. Chatbot API
**Endpoint:** `POST /api/chat`

**Request:**
```json
{
  "message": "string (user question)",
  "conversation_id": "string (optional session ID)"
}
```

**Response:**
```json
{
  "reply": "string (bot response)",
  "conversation_id": "string",
  "timestamp": "ISO datetime"
}
```

**Integration:**
- Replace pattern-matching logic in `Chatbot.jsx`
- Use AI model: GPT-4o via Emergent LLM Key
- System prompt for customer support assistant behavior
- Context about product features, pricing, capabilities

---

### 3. Contact/Lead Capture API (Optional Enhancement)
**Endpoint:** `POST /api/leads`

**Request:**
```json
{
  "email": "string",
  "name": "string (optional)",
  "plan": "string (free|pro|enterprise)",
  "source": "string (cta location)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your interest!"
}
```

**Integration:**
- Add to "Get Started" and pricing CTA buttons
- Store in MongoDB for lead tracking

---

## MongoDB Collections

### 1. `generations` Collection
Stores AI content generation history:
```javascript
{
  _id: ObjectId,
  template: String,
  prompt: String,
  content: String,
  created_at: Date
}
```

### 2. `conversations` Collection
Stores chatbot conversations:
```javascript
{
  _id: ObjectId,
  conversation_id: String,
  messages: [
    {
      role: "user" | "assistant",
      content: String,
      timestamp: Date
    }
  ],
  created_at: Date,
  updated_at: Date
}
```

### 3. `leads` Collection (Optional)
```javascript
{
  _id: ObjectId,
  email: String,
  name: String,
  plan: String,
  source: String,
  created_at: Date
}
```

---

## Frontend Integration Steps

### LiveDemo.jsx Changes:
1. Remove mock data import
2. Replace `mockAIResponses[selectedTemplate]` with API call
3. Add error handling for API failures
4. Update loading state during API call

### Chatbot.jsx Changes:
1. Remove `chatbotResponses` import and `findResponse()` function
2. Replace with API call to `/api/chat`
3. Add conversation_id state management
4. Handle API errors gracefully

---

## Implementation Priority

1. **Phase 1: AI Generation API**
   - Setup Emergent LLM integration (GPT-4o)
   - Create `/api/generate` endpoint
   - Test with different templates
   - Integrate with LiveDemo component

2. **Phase 2: Chatbot API**
   - Setup chatbot system prompt
   - Create `/api/chat` endpoint
   - Add conversation state management
   - Integrate with Chatbot component

3. **Phase 3: Testing**
   - Test AI generation for all templates
   - Test chatbot with various questions
   - Verify error handling
   - Check response times

---

## AI Model Configuration

**Model:** GPT-4o (latest OpenAI model)
**Access:** Via Emergent LLM Key

**Content Generation Prompts:**
- Blog: "Write a professional blog post introduction about {topic}. Make it engaging and informative."
- Social: "Write a captivating social media post about {topic}. Include relevant hashtags."
- Email: "Write a professional email about {topic}. Include subject line and proper structure."
- Product: "Write a compelling product description for {topic}. Highlight key features and benefits."

**Chatbot System Prompt:**
"You are a helpful AI assistant for an AI Writing Assistant SaaS product. You help visitors understand our product features, pricing (Free $0/mo with 5k words, Pro $29/mo with 100k words, Enterprise $99/mo unlimited), capabilities, and answer questions. Be friendly, concise, and helpful."

---

## Error Handling

- AI API failures → Show user-friendly message + fallback to mock
- Network errors → Retry logic with exponential backoff
- Invalid inputs → Validate before API call
- Rate limiting → Implement on backend

---

## Notes
- All static data (pricing, testimonials, competitors) remains frontend-only
- Only dynamic AI features need backend
- Keep mock.js for fallback/demo purposes
