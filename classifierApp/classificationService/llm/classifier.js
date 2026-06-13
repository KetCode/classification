import { prompt, outputConfig } from './config.js'
import { GoogleGenAI } from '@google/genai'
import 'dotenv/config'

let genai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY})

async function readImage(path) {
    const response = await fetch(path)
    const arrayBuffer = await response.arrayBuffer()
    const imgBase64 = Buffer.from(arrayBuffer).toString("base64")

    return imgBase64
}

function toInlineData(imgBase64) {
    return {
        inlineData: {
            mimeType: "image/jpeg",
            data: imgBase64
        }
    }
}

async function geminiRequest(contents) {
    const response = await genai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: contents,
        config: outputConfig
    })
    
    return response
}


export default async function llmClassifier(path) {
    const imgBase64 = await readImage(path)
    const imgInlineData = toInlineData(imgBase64)
    const contents = [imgInlineData, {text: prompt}]
    const response = await geminiRequest(contents)

    return JSON.parse(response.text)[0]["category"]
}