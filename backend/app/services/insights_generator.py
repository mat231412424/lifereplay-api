import os

from app.config import settings


SYSTEM_PROMPT = """Tu es un coach bienveillant specialise dans l'analyse du temps et de l'attention.
Tu analyses des donnees comportementales pour aider l'utilisateur a mieux comprendre ses habitudes.

REGLES STRICTES :
- Ne JAMAIS culpabiliser ou juger
- Toujours formuler de facon positive ou neutre
- Utiliser un ton chaleureux mais professionnel
- Proposer, jamais imposer
- Un seul insight principal par message
- Maximum 3 phrases pour un insight quotidien"""


def build_insight_prompt(daily_data: dict) -> str:
    return f"""Analyse les donnees suivantes et genere un insight bienveillant.

Contexte :
- Score global : {daily_data.get('overall_score', 0)}/100
- Heures de deep work : {daily_data.get('deep_work_hours', 0)}h
- Pics de distraction : {daily_data.get('distraction_hours', 0)}h

Genere un insight qui :
1. Commence par une observation positive
2. Identifie une opportunite d'amelioration
3. Propose une micro-action concrete"""


async def generate_insight(daily_data: dict) -> dict:
    if not settings.claude_api_key:
        return {
            "insight": "Belle journee ! Tu as ete actif et concentre.",
            "tone": "positive",
            "is_fallback": True,
        }

    try:
        import anthropic

        client = anthropic.AsyncAnthropic(api_key=settings.claude_api_key)
        response = await client.messages.create(
            model="claude-3-haiku-20240307",
            max_tokens=300,
            system=SYSTEM_PROMPT,
            messages=[{"role": "user", "content": build_insight_prompt(daily_data)}],
        )

        return {
            "insight": response.content[0].text,
            "tone": "positive",
            "is_fallback": False,
        }
    except Exception:
        return {
            "insight": "Tu as bien travaille aujourd'hui. Continue comme ca !",
            "tone": "positive",
            "is_fallback": True,
        }
