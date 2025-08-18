 const cards = document.querySelectorAll('.card');
    let current = 0;

    function showCard(index) {
      cards.forEach((card, i) => {
        card.classList.remove('active');
        if (i === index) {
          card.classList.add('active');
        }
      });
    }

    document.getElementById('next').addEventListener('click', () => {
      current = (current + 1) % cards.length;
      showCard(current);
    });

    document.getElementById('prev').addEventListener('click', () => {
      current = (current - 1 + cards.length) % cards.length;
      showCard(current);
    });