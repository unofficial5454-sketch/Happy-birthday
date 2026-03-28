const audio = document.getElementById('mySong');

    // Page load hone ke 1 second baad gaana chalu karne ki koshish
    window.addEventListener('load', () => {
      setTimeout(() => {
        audio.play().then(() => {
          console.log("Gaana shuru ho gaya!");
        }).catch(() => {
          console.log("Browser ne block kar diya, click karne ka intezaar...");
          // Agar block ho toh koi bhi click karne par gaana shuru ho jayega
          document.body.addEventListener('click', () => {
            audio.play();
          }, { once: true });   // sirf ek baar
        });
      }, 1000);   // 1000ms = 1 second
    });

    function toggleMusic() {
      if (audio.paused) {
        audio.play();
      } else {
        audio.pause();
      }
    }






 
 
 
 // Floating hearts animation
    function createHeart() {
      const heart = document.createElement('div');
      heart.innerHTML = '❤️';
      heart.style.position = 'fixed';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.top = '-50px';
      heart.style.fontSize = Math.random() * 20 + 20 + 'px';
      heart.style.opacity = Math.random() * 0.7 + 0.4;
      heart.style.zIndex = '-1';
      heart.style.transition = 'all 8s linear';
      document.getElementById('hearts').appendChild(heart);

      setTimeout(() => {
        heart.style.top = '110vh';
        heart.style.transform = `rotate(${Math.random() * 360}deg)`;
      }, 100);

      setTimeout(() => heart.remove(), 10000);
    }

    setInterval(createHeart, 300);

    // Confetti on load (optional fun touch)
    function launchConfetti() {
      // Simple confetti using canvas can be added if you want more effects
      console.log("🎉 Happy Birthday! 🎉");
    }

    window.onload = () => {
      launchConfetti();
    };    // Floating hearts animation
    function createHeart() {
      const heart = document.createElement('div');
      heart.innerHTML = '❤️';
      heart.style.position = 'fixed';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.top = '-50px';
      heart.style.fontSize = Math.random() * 20 + 20 + 'px';
      heart.style.opacity = Math.random() * 0.7 + 0.4;
      heart.style.zIndex = '-1';
      heart.style.transition = 'all 8s linear';
      document.getElementById('hearts').appendChild(heart);

      setTimeout(() => {
        heart.style.top = '110vh';
        heart.style.transform = `rotate(${Math.random() * 360}deg)`;
      }, 100);

      setTimeout(() => heart.remove(), 10000);
    }

    setInterval(createHeart, 300);

    // Confetti on load (optional fun touch)
    function launchConfetti() {
      // Simple confetti using canvas can be added if you want more effects
      console.log("🎉 Happy Birthday! 🎉");
    }

    window.onload = () => {
      launchConfetti();
    };