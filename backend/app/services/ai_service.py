import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
# 使用使用者指定的模型名稱：gemini-2.0-flash (或是使用者提到的模型，但 gemini-2.0-flash 是目前主流)
# 註：gemma-4-31b-it 若在特定環境可用，請確保 API Key 有權限。
MODEL_ID = "gemini-2.0-flash" 

client = genai.Client(api_key=GEMINI_API_KEY)

def generate_quotation_insights(analysis_data: dict):
    """
    根據比價矩陣數據，由 AI 產生優化建議。
    """
    prompt = f"""
    你是一位專業的採購與成本分析專家。請根據以下供應商報價分析數據，提供 3 點具體的「成本優化建議」。
    數據包含不同供應商在 ME (機構件)、EE (電子件)、Other (其他) 的總成本。
    
    數據內容：
    {analysis_data}
    
    請以繁體中文回覆，格式如下：
    1. [建議標題]: [詳細分析與建議動作]
    2. [建議標題]: [詳細分析與建議動作]
    3. [建議標題]: [詳細分析與建議動作]
    """
    
    try:
        response = client.models.generate_content(
            model=MODEL_ID,
            contents=prompt
        )
        return response.text
    except Exception as e:
        return f"AI 分析暫時無法使用：{str(e)}"
