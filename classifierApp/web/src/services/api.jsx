export default async function classificationResponse(method, imageScr) {
    return fetch("http://localhost:3000/classify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ method: method, imgPath: imageScr})
    }).then(resp => resp.json())
}