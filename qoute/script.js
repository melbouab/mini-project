const quoteContainer = document.getElementById("quote-container");
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const twitterBtn = document.getElementById("twitter");
const newQuoteBtn = document.getElementById("new-quote");
const loader = document.getElementById("loader");
// let apiQuotes = [];

// // async function getQuote() {
// //   const proxyUrl = "https://cors-anywhere.herokuapp.com/";
// //   const apiUrl =
// //     "http://api.forismatic.com/api/1.0/?method=getQuote&lang=en&format=json";
// //   try {
// //     const response = await fetch(proxyUrl + apiUrl);
// //     const data = await response.json();
// //     console.log(data);
// //     authorText.innerHTML = data.qouteAuther;
// //     quoteText.innerHTML = data.quoteText;
// //   } catch (error) {
// //     getQuote();
// //     console.error("Error fetching quote:", error);
// //   }
// // }

// getQuote();

// show Loading
function loading() {
  loader.hidden = false;
  quoteContainer.hidden = true;
}
// Hide Loading
function complete() {
  if (!loader.hidden) {
    loader.hidden = true;
    quoteContainer.hidden = false;
  }
}
// show new Quote
function newQuote() {
  loading();
  const quote = apiQuotes[Math.floor(Math.random() * apiQuotes.length)];
  if (!quote.author) {
    authorText.textContent = "Unknown";
  } else {
    authorText.textContent = quote.author;
  }
  if (quote.text.length > 50) {
    quoteText.classList.add("long-quote");
  } else {
    quoteText.classList.remove("long-quote");
  }
  quoteText.textContent = quote.text;
  complete();
}
async function getQuotes() {
  const proxyUrl = "https://cors-anywhere.herokuapp.com/";
  const apiUrl = "https://type.fit/api/quotes";
  try {
    const response = await fetch(proxyUrl + apiUrl);
    apiQuotes = await response.json();
    newQuote();
  } catch (error) {
    console.error(error);
  }
}

function tweetQuote() {
  const twitterUrl = `https://twitter.com/intent/tweet?text=${quoteText.textContent} - ${authorText.textContent}`;
  window.open(twitterUrl, "_blank");
}

getQuotes();

newQuoteBtn.addEventListener("click", newQuote);
twitterBtn.addEventListener("click", tweetQuote);
// quoteContainer.hidden = true;
