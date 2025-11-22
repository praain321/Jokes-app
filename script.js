async function Getjokes(){
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");

    const data = await response.json();

    console.log(data);

    console.log("setup=" + data.setup)
    console.log("punchline=" + data.punchline)

    document.getElementById("setup").innerText = data.setup;
    document.getElementById("punchline").innerText = data.punchline;
}