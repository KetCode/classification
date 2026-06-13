import { useEffect, useState } from 'react'
import classificationRequest from '../services/api'

export default function CaptionedImage({ imageScr, method }) {
  const [category, setCategory] = useState(null)

  useEffect(() => {
    setCategory(null)

    const getCaption = async () => {
      const response = await classificationRequest(method, imageScr)

      setCategory(response["category"])
    }

    getCaption()
  }, [imageScr, method])

  return (
    <div className='text-lg'>
      { category === null ? <span className='animate-pulse'>Its a ...</span> : <span>Its a <strong>{category}</strong>!</span>}
      <img className='rounded-xl mt-3' src={imageScr}></img>
    </div>
  )
}