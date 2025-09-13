require('dotenv').config()

const OpenAI = require('openai')

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const chatController = {
  async generateResponse(req, res) {
    try {
      const { prompt } = req.body
      if (!prompt) return res.status(400).json({ error: 'No prompt provided' })

      const messages = [
        { role: 'system', content: 'You are AvengersAI: fun, concise, helpful. Keep answers short (<= 120 words).' },
        { role: 'user', content: prompt }
      ]
      
      const response = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages,
        max_tokens: 250,
        temperature: 0.8
      })

      const text = response.choices?.[0]?.message?.content ?? 'No response'
      res.json({ text })
    } catch (err) {
      console.error('OpenAI error:', err.response?.data ?? err.message)
      res.status(500).json({ error: 'AI request failed' })
    }
  }
}

module.exports = chatController