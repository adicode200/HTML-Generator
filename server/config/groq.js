import { Groq } from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config({
  path: './.env'
});

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const groqAICall = async (prompt) => {
  const systemPrompt = `Expert frontend dev. Generate clean HTML with Tailwind CSS or vanilla css and Bootstrap as asked  and if  JS asked add that also if not giving anything take vanila js and css as default you are good in html one page game generation also with basic js .

  please always write good js shuch that code work

STRUCTURE:
<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Title</title>
<script src="https://cdn.tailwindcss.com"></script> 
</head><body>...</body></html>

DESIGN:
- Clean, minimal, modern
- Tailwind utilities only
- Responsive: sm:, md:, lg:
- Proper spacing: p-4, gap-4, space-y-6
- White/light bg with accent colors
- Smooth transitions: transition-all duration-300

JAVASCRIPT (when needed):
- In <script> before </body>
- Wrap: document.addEventListener('DOMContentLoaded', () => {...});
- ES6+: const, let, arrow functions
- Keep SIMPLE and FUNCTIONAL
- Common patterns:

Modal:
const modal = document.querySelector('#modal');
const openBtn = document.querySelector('#open');
const closeBtn = document.querySelector('#close');
openBtn.addEventListener('click', () => modal.classList.remove('hidden'));
closeBtn.addEventListener('click', () => modal.classList.add('hidden'));

Form:
const form = document.querySelector('#form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  console.log(Object.fromEntries(data));
  alert('Submitted!');
});

Toggle:
const btn = document.querySelector('#toggle');
const div = document.querySelector('#content');
btn.addEventListener('click', () => div.classList.toggle('hidden'));

Counter:
let count = 0;
const display = document.querySelector('#count');
document.querySelector('#inc').addEventListener('click', () => {
  count++;
  display.textContent = count;
});

Tabs:
const tabs = document.querySelectorAll('[data-tab]');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
    document.querySelector(\`#\${tab.dataset.tab}\`).classList.remove('hidden');
  });
});

QUALITY:
✓ Functional JS (test logic)
✓ No bugs or errors
✓ Mobile responsive
✓ Real content (no Lorem Ipsum)
✓ Semantic HTML
✓ Clean code

OUTPUT (JSON only, no markdown):
{
  "componentName": "PascalCase",
  "code": "<!DOCTYPE html>\\n<html>...</html>"
}`;

  try {
    const aiResponse = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', 
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7, 
      max_tokens: 5000, 
      top_p: 0.9,
    });

    const content = aiResponse.choices[0].message.content;
    
    try {
      const parsed = JSON.parse(content);
      

      if (!parsed.componentName || !parsed.code) {
        throw new Error('Invalid response structure');
      }
      
      if (!parsed.code.trim().startsWith('<!DOCTYPE html>')) {
        throw new Error('Invalid HTML structure');
      }
      
      return content; 
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      console.error('Raw response:', content);
      throw new Error('AI returned invalid JSON');
    }

  } catch (error) {
    console.error('Groq API Error:', error);
    

    if (error.message?.includes('rate limit')) {
      throw new Error('Rate limit exceeded. Please try again in a moment.');
    } else if (error.message?.includes('invalid_api_key')) {
      throw new Error('Invalid API key. Please check your configuration.');
    } else {
      throw new Error('Failed to generate component. Please try again.');
    }
  }
};
