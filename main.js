const API_KEY = ''

async function generateAIResponse(prompt) {
 
  const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent";

  try {
    const response = await fetch(`${url}?key=${API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              }
            ]
          }
        ]
      })
    });

    const data = await response.json();
    
   

    return data.candidates[0].content.parts[0].text;
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    console.log("AI Response:", text);

  } catch (error) {
    console.error("Error:", error);
  }
}

let form = document.querySelector('form')
let textarea = document.querySelector('textarea')
let p = document.querySelector('p')


const ProductRecommender = async(e) =>{

    p.innerText= "Fetching...."

    e.preventDefault()

    // Call function
    let systemPrompt = 'recommend a product: ' + textarea.value

    

const result = await generateAIResponse(systemPrompt);
p.innerText = result
form.reset()
}

form.addEventListener("submit", ProductRecommender)