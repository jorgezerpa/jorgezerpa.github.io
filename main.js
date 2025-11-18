const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#<>()*?$%!{}[]123456789💀";

document.querySelectorAll(".scramble").forEach((el) => {
  el.addEventListener("mouseover", () => {
    let iterations = 0;
    const original = el.dataset.text;

    const interval = setInterval(() => {
      el.innerText = original
        .split("")
        .map((char, i) => {
          if (i < iterations) return char;
          return letters[Math.floor(Math.random() * letters.length)];
        })
        .join("");

      if (iterations >= original.length) clearInterval(interval);
      //Change the number 1/5 to increase or decrease the animation speed
      iterations += original.length<8?1/5:1/2;
    }, 30);
  });
});

// 2. New functionality: Scramble every 10 seconds
function scrambleElement(el) {
  let iterations = 0;
  // Get the original text from the data-text attribute
  const original = el.dataset.text; 

  const interval = setInterval(() => {
    el.innerText = original
      .split("")
      .map((char, i) => {
        // Unscramble characters that have passed the iteration count
        if (i < iterations) return char;
        // Scramble the rest of the characters
        return letters[Math.floor(Math.random() * letters.length)];
      })
      .join("");

    if (iterations >= original.length) {
      clearInterval(interval);
      // Optional: Reset iterations to 0 if you wanted it to loop within the same call
    }
    // Adjust animation speed: 1/5 for short text, 1/2 for longer text
    iterations += 1/5;
  }, 30); // Animation frame speed in milliseconds
}

const scrambleOnInterval = () => {
  // Get all elements with the .scramble class
  document.querySelectorAll(".scramble").forEach((el) => {
    // Call the reusable scramble function on each element
    scrambleElement(el); 
  });
};

// Run the function once immediately when the script loads
scrambleOnInterval();

// Set up the interval to run every 10 seconds (10000 milliseconds)
setInterval(scrambleOnInterval, 5000);