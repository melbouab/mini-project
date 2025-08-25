let apiQuotes = [];
// show new Qoute
function newQoute() {
  const qoute = apiQuotes[Math.floor(Math.random() * apiQuotes.length)];
}
async function getQuotes() {
  const apiUrl = "https://zenquotes.io/";
  try {
    const response = await fetch(apiUrl);
    apiQuotes = await response.json();
    newQoute();
  } catch (error) {
    console.error("Moshkil:", error);
  }
}

getQuotes();
