from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime
from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# AI Generation Models
class GenerateRequest(BaseModel):
    template: str
    prompt: str

class GenerateResponse(BaseModel):
    content: str
    template: str
    timestamp: datetime

# Chatbot Models
class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = None

class ChatResponse(BaseModel):
    reply: str
    conversation_id: str
    timestamp: datetime


# Template prompts for content generation
TEMPLATE_PROMPTS = {
    "blog": "Write a professional blog post introduction about {topic}. Make it engaging, informative, and around 150-200 words. Focus on hooking the reader and establishing the importance of the topic.",
    "social": "Write a captivating social media post about {topic}. Make it engaging, conversational, and include relevant hashtags. Keep it concise and impactful (under 280 characters if possible, but can be longer if needed for impact).",
    "email": "Write a professional email about {topic}. Include a compelling subject line and proper email structure. Make it persuasive and action-oriented. Keep the body concise and focused.",
    "product": "Write a compelling product description for {topic}. Highlight key features and benefits using persuasive language. Make it scannable with bullet points for features. Focus on how it solves customer problems."
}

# Chatbot system prompt
CHATBOT_SYSTEM_PROMPT = """You are a helpful AI assistant for an AI Writing Assistant SaaS product called 'AI Writer'. 
You help visitors understand our product features, pricing, capabilities, and answer their questions.

Key Product Information:
- We offer AI-powered content generation for blogs, social media, emails, and product descriptions
- Powered by GPT-4o, Claude, and Gemini models
- Three pricing tiers:
  * Free: $0/month with 5,000 words/month, basic templates, email support, 1 user
  * Pro: $29/month with 100,000 words/month, all premium templates, priority support, 5 users, plagiarism checker, SEO optimization
  * Enterprise: $99/month with unlimited words, custom templates, dedicated support, unlimited users, API access, custom integrations
- We offer 100+ templates for various content types
- Features include plagiarism checking, SEO optimization, and API access (Pro and Enterprise)
- All paid plans include a 14-day free trial

Be friendly, concise, and helpful. If asked about features not mentioned above, politely say you can direct them to our support team."""


# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]


# AI Content Generation Endpoint
@api_router.post("/generate", response_model=GenerateResponse)
async def generate_content(request: GenerateRequest):
    try:
        # Validate template
        if request.template not in TEMPLATE_PROMPTS:
            raise HTTPException(status_code=400, detail="Invalid template type")
        
        # Get API key
        api_key = os.getenv('EMERGENT_LLM_KEY')
        if not api_key:
            raise HTTPException(status_code=500, detail="API key not configured")
        
        # Create prompt from template
        prompt = TEMPLATE_PROMPTS[request.template].format(topic=request.prompt)
        
        # Initialize LLM chat
        session_id = str(uuid.uuid4())
        chat = LlmChat(
            api_key=api_key,
            session_id=session_id,
            system_message="You are a professional content writer. Generate high-quality, engaging content based on the user's request."
        )
        
        # Use GPT-4o model
        chat.with_model("openai", "gpt-4o")
        
        # Create user message
        user_message = UserMessage(text=prompt)
        
        # Get AI response
        response = await chat.send_message(user_message)
        
        # Store in database
        generation = {
            "template": request.template,
            "prompt": request.prompt,
            "content": response,
            "created_at": datetime.utcnow()
        }
        await db.generations.insert_one(generation)
        
        return GenerateResponse(
            content=response,
            template=request.template,
            timestamp=datetime.utcnow()
        )
        
    except Exception as e:
        logging.error(f"Error generating content: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to generate content: {str(e)}")


# Chatbot Endpoint
@api_router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        # Get API key
        api_key = os.getenv('EMERGENT_LLM_KEY')
        if not api_key:
            raise HTTPException(status_code=500, detail="API key not configured")
        
        # Use existing conversation_id or create new one
        conversation_id = request.conversation_id or str(uuid.uuid4())
        
        # Initialize LLM chat
        chat = LlmChat(
            api_key=api_key,
            session_id=conversation_id,
            system_message=CHATBOT_SYSTEM_PROMPT
        )
        
        # Use GPT-4o model
        chat.with_model("openai", "gpt-4o")
        
        # Create user message
        user_message = UserMessage(text=request.message)
        
        # Get AI response
        response = await chat.send_message(user_message)
        
        # Store conversation in database
        conversation = await db.conversations.find_one({"conversation_id": conversation_id})
        
        if conversation:
            # Update existing conversation
            await db.conversations.update_one(
                {"conversation_id": conversation_id},
                {
                    "$push": {
                        "messages": [
                            {"role": "user", "content": request.message, "timestamp": datetime.utcnow()},
                            {"role": "assistant", "content": response, "timestamp": datetime.utcnow()}
                        ]
                    },
                    "$set": {"updated_at": datetime.utcnow()}
                }
            )
        else:
            # Create new conversation
            new_conversation = {
                "conversation_id": conversation_id,
                "messages": [
                    {"role": "user", "content": request.message, "timestamp": datetime.utcnow()},
                    {"role": "assistant", "content": response, "timestamp": datetime.utcnow()}
                ],
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            }
            await db.conversations.insert_one(new_conversation)
        
        return ChatResponse(
            reply=response,
            conversation_id=conversation_id,
            timestamp=datetime.utcnow()
        )
        
    except Exception as e:
        logging.error(f"Error in chat: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to process chat: {str(e)}")


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()