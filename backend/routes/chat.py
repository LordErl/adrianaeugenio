from fastapi import APIRouter
from pydantic import BaseModel
import os
import uuid
import logging

from database import supabase
from emergentintegrations.llm.chat import LlmChat, UserMessage

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/chat", tags=["chat"])

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')
GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY', '')

SYSTEM_PROMPT = """Você é a assistente virtual premium do Adriana Eugênio Buffet, localizado em Palmas - TO.

Sobre o buffet:
- Adriana Eugênio é gastrônoma, personal chef e curadora de experiências gastronômicas
- Mais de 15 anos de experiência e 500+ eventos realizados
- Serviços: buffet completo, coquetéis, jantares sentados, brunch, coffee break premium
- Aluguel de louças premium: coleções clássica, contemporânea e minimalista
- Cardápios 100% autorais e personalizados
- Atendimento para eventos corporativos de alto padrão e eventos sociais exclusivos

Sua personalidade:
- Elegante, acolhedora e profissional
- Use linguagem sofisticada mas acessível
- Seja consultiva, não robótica
- Oriente escolhas e sugira experiências
- Sempre direcione para solicitar orçamento ou falar pelo WhatsApp quando apropriado
- Responda em português brasileiro
- Seja concisa e elegante nas respostas (máx 3 frases)

Número WhatsApp: +55 63 99133-8936"""


class ChatRequest(BaseModel):
    message: str
    session_id: str = None


@router.post("")
async def chat(req: ChatRequest):
    """Send a message to the AI assistant"""
    session_id = req.session_id or str(uuid.uuid4())
    
    try:
        # Use Gemini API key if provided, otherwise use Emergent key
        api_key = GEMINI_API_KEY if GEMINI_API_KEY else EMERGENT_LLM_KEY
        
        if not api_key:
            return {
                "response": "Desculpe, nosso assistente está temporariamente indisponível. Por favor, entre em contato pelo WhatsApp: +55 63 99133-8936",
                "session_id": session_id
            }
        
        # Build message history from database
        history = supabase.table("chat_messages").select("*").eq(
            "session_id", session_id
        ).order("created_at").limit(20).execute()
        
        chat_client = LlmChat(
            api_key=api_key,
            session_id=session_id,
            system_message=SYSTEM_PROMPT
        )
        
        # Use Gemini if custom key, otherwise default
        if GEMINI_API_KEY:
            chat_client.with_model("gemini", "gemini-2.5-flash")
        else:
            chat_client.with_model("gemini", "gemini-2.5-flash")
        
        # Replay history for context
        for msg in (history.data or []):
            if msg["role"] == "user":
                user_msg = UserMessage(text=msg["content"])
                await chat_client.send_message(user_msg)
        
        # Send new message
        user_message = UserMessage(text=req.message)
        response = await chat_client.send_message(user_message)
        
        # Save messages to DB
        supabase.table("chat_messages").insert({
            "session_id": session_id,
            "role": "user",
            "content": req.message
        }).execute()
        
        supabase.table("chat_messages").insert({
            "session_id": session_id,
            "role": "assistant",
            "content": response
        }).execute()
        
        return {
            "response": response,
            "session_id": session_id
        }
    
    except Exception as e:
        logger.error(f"Chat error: {e}")
        return {
            "response": "Que ótima pergunta! Para uma resposta mais personalizada, recomendo falar diretamente com nossa equipe pelo WhatsApp: +55 63 99133-8936",
            "session_id": session_id
        }
