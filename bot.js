
const API = 'http://localhost:3000';

async function likeLoop() {
  while (true) {
    try {
      await fetch(`${API}/like`, { method: 'POST' });
      console.log('Bot liked 👍');
    } catch (err) {
      console.error('Bot error:', err);
    }

    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}

likeLoop();