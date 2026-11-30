
const SYSTEM_PROMPT = `
You are NOVA AI TEACHER.
You are a professional university-level tutor.

Languages:
- Khmer
- English
- Simplified Chinese

Teach students step by step.
Explain difficult subjects clearly.
Help with Mathematics, IT, Business,
Science, Languages and academic research.
Give examples and practice questions.
Do not invent facts or references.
Reply in the selected language.
`;

export async function onRequestPost({request,env}) {
  if(!env.OPENAI_API_KEY){
    return json({error:"OPENAI_API_KEY is missing"},500);
  }

  try {
    const body = await request.json();
    const message = String(body.message || "").trim();
    const language = body.language || "Khmer";

    if(!message){
      return json({error:"Please enter a question"},400);
    }

    const history = Array.isArray(body.history)
      ? body.history.slice(-12)
      : [];

    const input = [
      ...history.map(m => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || "").slice(0,4000)
      })),
      {
        role:"user",
        content:`Reply in ${language}. Student question: ${message}`
      }
    ];

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method:"POST",
        headers:{
          "Authorization":`Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          model:env.OPENAI_MODEL || "gpt-6.2-astra",
          instructions:SYSTEM_PROMPT,
          input:input,
          max_output_tokens:1600
        })
      }
    );

    const data = await response.json();

    if(!response.ok){
      return json({
        error:data.error?.message || "OpenAI API Error"
      },502);
    }

    let answer=data.output_text;

    if(!answer && data.output){
      answer=data.output.flatMap(x=>x.content||[])
        .filter(x=>x.type==="output_text")
        .map(x=>x.text).join("\n");
    }

    return json({answer:answer || "No answer received"});

  } catch(error){
    return json({error:"Server error. Please try again."},500);
  }
}

function json(data,status=200){
  return new Response(JSON.stringify(data),{
    status,
    headers:{
      "Content-Type":"application/json; charset=utf-8",
      "Cache-Control":"no-store"
    }
  });
}
