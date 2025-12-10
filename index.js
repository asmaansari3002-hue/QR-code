document.getElementById('generateBtn').addEventListener('click', function() {
  const number = document.getElementById('numberInput').value.trim();
  if (!number) {
    alert('Please enter a number!');
    return;
  }

  const qrImg = document.createElement('img');
  qrImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=' + encodeURIComponent(number);
  qrImg.alt = 'QR Code for ' + number;

  const container = document.getElementById('qrContainer');
  container.innerHTML = '';
  container.appendChild(qrImg);
});
