const fs = require('fs');

const talks = JSON.parse(fs.readFileSync('talks.json', 'utf-8'));

function generateSchedule(talks) {
  let scheduleHtml = '';
  let startTime = new Date('2026-03-14T10:00:00');

  talks.forEach((talk, index) => {
    const endTime = new Date(startTime.getTime() + talk.duration * 60000);
    scheduleHtml += `
      <div class="talk" data-category="${talk.category.join(' ')}">
        <div class="time">${formatTime(startTime)} - ${formatTime(endTime)}</div>
        <div class="details">
          <h3>${talk.title}</h3>
          <p><strong>Speakers:</strong> ${talk.speakers.join(', ')}</p>
          <p><strong>Category:</strong> ${talk.category.join(', ')}</p>
          <p>${talk.description}</p>
        </div>
      </div>
    `;

    startTime = new Date(endTime.getTime() + 10 * 60000); // 10 minute break

    if (index === 2) { // Lunch break after 3rd talk
      startTime = new Date(startTime.getTime() + 50 * 60000); // 1 hour lunch break (10 mins already added)
        scheduleHtml += `
            <div class="talk lunch">
            <div class="time">${formatTime(new Date(endTime.getTime() + 10 * 60000))} - ${formatTime(startTime)}</div>
            <div class="details">
                <h3>Lunch Break</h3>
            </div>
            </div>
        `;
    }
  });

  return scheduleHtml;
}

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tech Talks 2026</title>
  <style>
    body { font-family: sans-serif; margin: 2em; }
    .container { max-width: 800px; margin: 0 auto; }
    .header { text-align: center; margin-bottom: 2em; }
    .search { margin-bottom: 1em; }
    .talk { display: flex; margin-bottom: 1em; border-bottom: 1px solid #ccc; padding-bottom: 1em; }
    .talk .time { flex: 0 0 120px; font-weight: bold; }
    .talk .details { flex-grow: 1; }
    .talk h3 { margin-top: 0; }
    .lunch { background-color: #f0f0f0; justify-content: center; font-size: 1.2em;}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Tech Talks 2026</h1>
      <p>A one-day conference for developers.</p>
    </div>

    <div class="search">
      <label for="category-search">Search by category:</label>
      <input type="text" id="category-search" onkeyup="filterTalks()">
    </div>

    <div id="schedule">
      ${generateSchedule(talks)}
    </div>
  </div>

  <script>
    function filterTalks() {
      const searchInput = document.getElementById('category-search').value.toLowerCase();
      const talks = document.querySelectorAll('.talk:not(.lunch)');

      talks.forEach(talk => {
        const categories = talk.dataset.category.toLowerCase();
        if (categories.includes(searchInput)) {
          talk.style.display = 'flex';
        } else {
          talk.style.display = 'none';
        }
      });
    }
  </script>
</body>
</html>
`;

fs.writeFileSync('index.html', html);
console.log('index.html generated successfully!');
