const adviceContainer = document.querySelector('.advice');
const diceBtn = document.querySelector('.dice');

async function fetchAdvice() {
  try {
    const response = await fetch('https://api.adviceslip.com/advice', {
      cache: 'no-cache'
    });
    const data = await response.json();

    adviceContainer.innerHTML = `
      <p class="advice-id">ADVICE #${data.slip.id}</p>
      <h2 class="advice-text">“${data.slip.advice}”</h2>
    `;
  } catch (error) {
    adviceContainer.innerHTML = `<p>Failed to load advice.</p>`;
    console.error(error);
  }
}

// Load advice on page load
fetchAdvice();

// Load new advice on dice click
diceBtn.addEventListener('click', fetchAdvice);
