import { useState } from 'react'
import CaptionedImage from './components/captionedImage'

function App() {
  const [imageScr, setImageScr] = useState(null)
  const [textInput, setTextInput] = useState(null)
  const [method, setMethod] = useState("knn")
  const [selectValue, setSelectValue] = useState("knn")

  async function classify() {
    setImageScr(textInput.trim())
    setMethod(selectValue)
  }

  return (
    <div className="flex items-center justify-center p-6 min-h-screen">
      <div className='flex flex-col w-full gap-6 p-8 border rounded-xl border-[#d6d6d6] bg-[#ffffff] max-w-120'>
        <h1 className='text-2xl text-center font-semibold'>Cat or Dog</h1>
        <input className='h-10 px-3 border border-[#d6d6d6] rounded-lg bg-[#fbfaf7] text-[#1c1b15] text-sm outline-none transition-[border-color] duration-150 ease focus:border-[#90a1b9]' onChange={e => setTextInput(e.target.value)}></input>
        <div className="flex items-center gap-3">
          <label className='text-sm text-[#62748e]'>Method</label>
          <select className='h-10 px-3 border border-[#d6d6d6] rounded-lg bg-[#fbfaf7] text-[#1c1b15] text-sm outline-none transition-[border-color] duration-150 ease focus:border-[#90a1b9] pointer' onChange={e => setSelectValue(e.target.value)}>
            <option value="knn">KNN</option>
            <option value="llm">LLM</option>
          </select>
          <button className='ml-auto h-10 px-5 border-none rounded-lg bg-[#0f172b] text-sm font-medium pointer transitino-[opacity] duration-150 ease hover:opacity-90 text-[#f8fafc] ' onClick={classify}>Classify</button>
        </div>
          {
            imageScr !== null ? <CaptionedImage imageScr={imageScr} method={method} /> : null
          }
      </div>
    </div>
  )
}

export default App
