import OpenAI from "openai";
import { encoding_for_model } from "tiktoken";
import dotenv from "dotenv";
dotenv.config()

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,  // ✅ use .env
});


// const response = await client.responses.create({
//   instructions:"give rusult in 4 words",
//   input:"apple color is ",
//   model:"gpt-4o-mini"
// });

const prompt = "Hi how,are you?"
const model = "gpt-4o-mini" 

const response = await client.responses.create({
  input:[
    // {role:'system',content:"answer in English 20words only"}, // limitingoutput loken
    // {role:'developer',content:"what is js?"},
    {role:'user',content:prompt}
  ],
  model:model,
  temperature:0, // pure
  max_output_tokens:16,
  store:true
});


// function calculateToken(){
//   const encoder = encoding_for_model(model);
//   const tokenData = encoder.encode(prompt)
//   console.log(tokenData)
// }
 
// calculateToken()
// console.log(response.output_text)
// console.log(response)

const oldresponse = await client.responses.retrieve("resp_0dab4631f57708730068dfc26deb3c8192b96b14c1a694660f") // purana output
console.log(oldresponse.output_text)




















