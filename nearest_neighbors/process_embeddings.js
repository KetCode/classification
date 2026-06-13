import fs from "fs"

const files = fs.readdirSync("./embeddings").map(file => "./embeddings/" + file);

let allEmbeddings = []

for (let file of files) {
    const fileJSON = JSON.parse(fs.readFileSync(file));
    allEmbeddings = allEmbeddings.concat(fileJSON);
}

for (let embedding of allEmbeddings) {
    embedding["number"] = parseInt(/\d+/.exec(embedding["path"]));
    embedding["split"] = embedding["number"] < 500 ? "test" : "train";
    embedding["class"] = embedding["path"].includes("cat") ? "cat" : "dog";
}

fs.writeFileSync("./embeddings.json", JSON.stringify(allEmbeddings))