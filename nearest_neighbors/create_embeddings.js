import { pipeline } from "@huggingface/transformers";
import fs from "fs"

const imgEmbedder = await pipeline("image-feature-extraction", "Xenova/clip-vit-base-patch32", { dtype: "fp32" })

async function embedImg(images) {
    return imgEmbedder(images, { pooling: "cls", normalize: true }).then(tensor => tensor.tolist());
}

const images = fs.readdirSync("./train").map(file => `./train/${file}`);

let startIndex = 0

while(startIndex < images.length) {
    let endIndex = startIndex + 100;

    console.log(`Embedding images from ${startIndex} to ${endIndex}`)

    let imagesToEmbed = images.slice(startIndex, endIndex);
    const embeddings = await embedImg(imagesToEmbed);
    const output = []

    for (let i = 0; i < imagesToEmbed.length; i++) {
        output.push({
            path: images[i + startIndex],
            embedding: embeddings[i],
        })
    }

    fs.writeFileSync(`./embeddings/embeddings_${startIndex}.json`, JSON.stringify(output))

    startIndex = endIndex
}