import { useEffect, useState } from "react"
export default function Main() {
    
    const [imageInfo, setImageInfo] = useState({
        topText: "One does not simply",
        bottomText: "Walk into Mordor",
        imageUrl: "http://i.imgflip.com/1bij.jpg"
    })

    const [memeArray, setMemeArray] = useState([])

    useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
            .then(res => res.json())
            .then(data => setMemeArray(data.data.memes))  
    }, [])

    function handleChange(event) {
        const {value, name} = event.currentTarget
        setImageInfo(prev => ({...prev, [name]: value}))
    }

    function getMeme() {
        const arrNumber = Math.floor(Math.random() * memeArray.length)
        setImageInfo(prev => ({...prev, imageUrl: memeArray[arrNumber].url}))
    }

    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="topText"
                        onChange={handleChange}
                        value={imageInfo.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="bottomText"
                        onChange={handleChange}
                        value={imageInfo.bottomText}
                    />
                </label>
                <button onClick={getMeme}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={imageInfo.imageUrl} />
                <span className="top">{imageInfo.topText}</span>
                <span className="bottom">{imageInfo.bottomText}</span>
            </div>
        </main>
    )
}