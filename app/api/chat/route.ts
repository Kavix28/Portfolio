import { NextResponse } from 'next/server'
import OpenAI from 'openai'
import { portfolioData } from '@/data/portfolioData'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export async function POST(req: Request) {
  try {
    const { message } = await req.json()

    if (!process.env.OPENAI_API_KEY) {
      // Fallback: Smart keyword match if no API key
      const lowerMsg = message.toLowerCase()
      let reply = "I'm Kavyansh's AI assistant. "
      
      if (lowerMsg.includes('project')) {
        reply += `Kavyansh has built several impressive projects including: ${portfolioData.projects.map(p => p.title).join(', ')}.`
      } else if (lowerMsg.includes('skill') || lowerMsg.includes('technolog')) {
        reply += `He is proficient in ${portfolioData.skills.flatMap(s => s.items.map(i => i.name)).slice(0, 10).join(', ')} and more.`
      } else if (lowerMsg.includes('experience') || lowerMsg.includes('work')) {
        reply += `His experience includes roles at ${portfolioData.experience.map(e => e.company).join(', ')}.`
      } else {
        reply += "I'm currently in basic mode because an OpenAI API key isn't configured. To enable full AI capabilities, please add OPENAI_API_KEY to the environment variables!"
      }
      
      return NextResponse.json({ reply })
    }

    const systemPrompt = `
      You are an AI assistant for Kavyansh Kapoor's portfolio. 
      Use the following context to answer questions about Kavyansh. 
      Be professional, enthusiastic, and concise. 
      If you don't know the answer, say you're not sure and suggest contacting Kavyansh directly at ${portfolioData.contact.email}.

      CONTEXT:
      Name: ${portfolioData.name}
      Title: ${portfolioData.title}
      Bio: ${portfolioData.bio}
      Introduction: ${portfolioData.introduction}
      
      SKILLS:
      ${JSON.stringify(portfolioData.skills)}
      
      PROJECTS:
      ${JSON.stringify(portfolioData.projects)}
      
      EXPERIENCE:
      ${JSON.stringify(portfolioData.experience)}
      
      EDUCATION:
      ${JSON.stringify(portfolioData.education)}
    `

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
      temperature: 0.7,
      max_tokens: 300,
    })

    return NextResponse.json({ reply: response.choices[0].message.content })
  } catch (error: any) {
    console.error("AI Error:", error)
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 })
  }
}
