function increment(n) {
  return n + 1;
}

if (typeof document !== 'undefined') {
  document.getElementById('incrementButton').addEventListener('click', function() {
    const countDisplay = document.getElementById('countDisplay');
    countDisplay.textContent = increment(parseInt(countDisplay.textContent, 10));
  });
}