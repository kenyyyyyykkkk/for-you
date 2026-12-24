(() => {
  'use strict';

  // December 23, 2025, written as MMDDYY.
  const ANNIVERSARY_CODE = '122325';
  const screens = [...document.querySelectorAll('.screen')];
  const form = document.querySelector('#code-form');
  const input = document.querySelector('#anniversary-code');
  const entry = document.querySelector('#code-entry');
  const slots = [...document.querySelectorAll('.code-slot')];
  const message = document.querySelector('#code-message');
  const unlockButton = document.querySelector('#unlock-button');
  const yesButton = document.querySelector('#yes-button');
  const noButton = document.querySelector('#no-button');
  const questionMessage = document.querySelector('#question-message');
  const heartPanel = document.querySelector('.heart-panel');
  const heartCaption = document.querySelector('.heart-caption');
  const answerCharacter = document.querySelector('#answer-character');
  const characterCaption = document.querySelector('#character-caption');
  const confetti = document.querySelector('#confetti');
  const song = document.querySelector('#love-song');
  const songToggle = document.querySelector('#song-toggle');
  const songStatus = document.querySelector('#song-status');
  const loveReveal = document.querySelector('#love-reveal');
  const memoryTop = document.querySelector('#memory-top');
  const memoryBottom = document.querySelector('#memory-bottom');
  const slideshowToggle = document.querySelector('#slideshow-toggle');
  const photoDialog = document.querySelector('#photo-dialog');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let noCount = 0;
  let isUnlocking = false;
  let unlockTimer;
  let confettiTimer;
  let revealTimer;
  let slideshowTimer;
  let memorySet = 0;
  let galleryStarted = false;
  let slideshowRunning = !reducedMotion.matches;

  // Browser-ready originals from your images folder, used without changing them.
  const memories = [
    ['KAPI_260623061238224.jpg', 'You, me, and a little sunshine.'],
    ['Messenger_creation_4214357B-B578-4F3A-AF61-A1708FECDBAB.jpeg', 'My favorite view is next to you.'],
    ['image.jpg', 'A little silly. A lot in love.'],
    ['IMG_20260531_180405_114.webp', 'The everyday kind of magic.'],
    ['IMG_1263.JPG', 'More moments like this, please.'],
    ['KAPI_260623061230263.jpg', 'Just us, being us.'],
    ['28bc720cd7f39b4c8fc3c9fce6279b2f_0.jpeg', 'A memory I’m keeping forever.'],
    ['att._w1tNcFaxOK_V4j7JzCB0q5csi5-SIdPiuX1LRCYyrI.jpg', 'Little moments, big feelings.'],
    ['att.rDNDFmDD67uunwSs8joDPIGzC9MueSUES5SP-UF9am0.jpg', 'Another reason to smile.'],
    ['file.jpg', 'My favorite person to make memories with.'],
    ['IMG_1264.JPG', 'Here’s to a thousand more.'],
    ['IMG_20251028_210327.jpg', 'Some days stay with you.'],
    ['IMG_20260302_132337.jpg', 'A little piece of our story.'],
    ['IMG_20260930_093019.jpg', 'Everything feels sweeter with you.'],
    ['IMG_20261023_000725.jpg', 'Still my favorite adventure.'],
    ['KAPI_26-06-19_022817365.jpg', 'You make ordinary days special.'],
    ['KAPI_26-06-19_053842246.jpg', 'A moment worth keeping.'],
    ['KAPI_260129074647802.jpg', 'One of my favorite chapters.'],
    ['KAPI_260619054233821.jpg', 'Lucky to be here with you.'],
    ['KAPI_260623061220729.jpg', 'This. Us. Always.'],
    ['Messenger_creation_620F1DC3-C2AA-4ECA-A875-3B0A7958C2C9.jpeg', 'My happy place is with you.'],
    ['Messenger_creation_EB75CF8E-2C1B-4BA4-AC3A-22D8E6DF5B43.jpeg', 'A little more of our forever.'],
    ['Pic.jpg', 'The best memories have you in them.'],
    ['Screenshot_2026-02-13-21-19-10-575_com.miui.gallery.png', 'All the little things I love.']
  ];
  const totalMemorySets = Math.ceil(memories.length / 6);
  song.volume = 0.55;

  function showScreen(id, headingId) {
    screens.forEach(screen => { screen.hidden = screen.id !== id; });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (headingId) document.getElementById(headingId).focus({ preventScroll: true });
  }

  function renderCode() {
    const code = input.value;
    slots.forEach((slot, index) => {
      slot.textContent = code[index] || '·';
      slot.classList.toggle('is-filled', index < code.length);
      slot.classList.toggle('is-current', index === Math.min(code.length, 5));
    });
  }

  function clearError() {
    entry.classList.remove('is-error');
    message.classList.remove('is-error');
    input.removeAttribute('aria-invalid');
    message.textContent = 'Six little numbers. One very big memory.';
  }

  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '').slice(0, 6);
    clearError();
    renderCode();
  });

  input.addEventListener('paste', event => {
    event.preventDefault();
    input.value = (event.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    clearError();
    renderCode();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (isUnlocking) return;

    if (input.value !== ANNIVERSARY_CODE) {
      entry.classList.remove('is-error');
      // Restart the gentle shake on repeated attempts.
      void entry.offsetWidth;
      entry.classList.add('is-error');
      message.classList.add('is-error');
      input.setAttribute('aria-invalid', 'true');
      message.textContent = input.value.length < 6
        ? 'A little more to remember — enter all six numbers. ♡'
        : 'Not quite, my love. Think of our anniversary. ♡';
      input.focus();
      input.select();
      return;
    }

    isUnlocking = true;
    entry.classList.add('is-correct');
    input.disabled = true;
    unlockButton.disabled = true;
    unlockButton.querySelector('span').textContent = 'It’s always been you…';
    message.textContent = 'That’s our day. And you’re still my favorite part. ♡';
    unlockTimer = window.setTimeout(() => {
      showScreen('question-screen', 'question-title');
      isUnlocking = false;
    }, reducedMotion.matches ? 0 : 650);
  });

  const playfulMessages = [
    'Hmm… maybe a slightly bigger “Yes” will help? ♡',
    'My love for you just got a little bigger. So did that button.',
    'Are you sure? My heart is making a pretty good case.',
    'Okay, now the “Yes” is as big as my crush on you.',
    'This is getting a little obvious, isn’t it? ♡',
    'Take your time. My heart has all day for you.'
  ];

  function setHeartMood(isSad) {
    heartPanel.classList.toggle('is-sad', isSad);
    answerCharacter.classList.toggle('is-sad', isSad);
    answerCharacter.setAttribute('aria-label', isSad
      ? 'A sad little heart with a frown and tears after your No answer'
      : 'A happy little heart waiting for your answer');
    heartCaption.innerHTML = isSad
      ? 'a tiny heartbreak…<br />still all yours.'
      : 'a little faster<br />because of you.';
    characterCaption.textContent = isSad
      ? (noCount > 1 ? 'Still saving my biggest smile for you…' : 'Oh… my little heart. 🥺')
      : 'My heart is listening…';
  }

  noButton.addEventListener('click', () => {
    noCount += 1;
    setHeartMood(true);
    // Padding keeps growing on every click, while the font stays readable on phones.
    yesButton.style.fontSize = `${Math.min(16 + noCount * 3, 38)}px`;
    yesButton.style.paddingBlock = `${14 + noCount * 5}px`;
    yesButton.style.paddingInline = `${Math.min(40 + noCount * 8, 70)}px`;
    yesButton.style.minWidth = `min(100%, ${155 + noCount * 22}px)`;
    questionMessage.textContent = playfulMessages[Math.min(noCount - 1, playfulMessages.length - 1)];
  });

  function celebrate() {
    confetti.replaceChildren();
    window.clearTimeout(confettiTimer);
    if (reducedMotion.matches) return;

    const colors = ['#ed4288', '#ff8fbc', '#c92b6b', '#ecab4b', '#ffbc70'];
    const pieces = document.createDocumentFragment();
    for (let i = 0; i < 48; i += 1) {
      const heart = document.createElement('span');
      heart.className = 'confetti-heart';
      heart.textContent = i % 3 === 0 ? '♡' : '♥';
      heart.style.setProperty('--x', `${Math.random() * 100}%`);
      heart.style.setProperty('--size', `${12 + Math.random() * 17}px`);
      heart.style.setProperty('--color', colors[i % colors.length]);
      heart.style.setProperty('--duration', `${3.7 + Math.random() * 2.5}s`);
      heart.style.setProperty('--delay', `${Math.random() * 1.8}s`);
      heart.style.setProperty('--drift', `${Math.random() * 160 - 80}px`);
      heart.style.setProperty('--rotation', `${Math.random() * 500 - 250}deg`);
      pieces.append(heart);
    }
    confetti.append(pieces);
    confettiTimer = window.setTimeout(() => confetti.replaceChildren(), 8500);
  }

  function syncSongControl() {
    const playing = !song.paused && !song.ended;
    document.querySelector('#song-player').classList.toggle('is-playing', playing);
    songToggle.setAttribute('aria-label', playing ? 'Pause our song' : 'Play our song');
    document.querySelector('#song-toggle-icon').setAttribute('href', playing ? '#pause-icon' : '#play-icon');
  }

  function playSong() {
    songStatus.hidden = true;
    // Keep playback inside the real Yes click for browser autoplay permission.
    const playback = song.play();
    if (playback) playback.catch(() => {
      if (document.querySelector('#celebration-screen').hidden) return;
      songStatus.textContent = 'Our song is ready — tap play to listen. ♡';
      songStatus.hidden = false;
      syncSongControl();
    });
  }

  song.addEventListener('play', syncSongControl);
  song.addEventListener('pause', syncSongControl);
  song.addEventListener('error', () => {
    songStatus.textContent = 'Our song is taking a little longer. Tap play to try again. ♡';
    songStatus.hidden = false;
    syncSongControl();
  });
  songToggle.addEventListener('click', () => {
    if (song.paused) {
      if (song.error) song.load();
      playSong();
    } else song.pause();
  });
  document.querySelector('#song-volume').addEventListener('input', event => {
    song.volume = Number(event.target.value) / 100;
  });

  function createMemory(index, position) {
    const [file, caption] = memories[index % memories.length];
    const figure = document.createElement('figure');
    figure.className = 'memory-card';
    figure.style.setProperty('--card-delay', `${position * 80}ms`);
    const button = document.createElement('button');
    button.className = 'memory-photo';
    button.type = 'button';
    button.setAttribute('aria-label', `Open photo ${index + 1}: ${caption}`);
    const photo = document.createElement('img');
    photo.src = `images/${encodeURIComponent(file)}`;
    photo.alt = `Our memory ${index + 1}. ${caption}`;
    photo.decoding = 'async';
    photo.addEventListener('load', () => {
      photo.classList.toggle('is-photo-strip', photo.naturalHeight > photo.naturalWidth * 2.3);
    });
    photo.addEventListener('error', () => {
      button.classList.add('photo-unavailable');
      button.setAttribute('aria-label', 'This memory is taking a little longer to load');
      photo.hidden = true;
    });
    button.append(photo);
    const figcaption = document.createElement('figcaption');
    figcaption.textContent = caption;
    figure.append(button, figcaption);
    button.addEventListener('click', () => {
      if (photo.hidden) return;
      document.querySelector('#photo-dialog-image').src = photo.src;
      document.querySelector('#photo-dialog-image').alt = photo.alt;
      document.querySelector('#photo-dialog-caption').textContent = caption;
      photoDialog.showModal();
      document.body.classList.add('photo-is-open');
      window.clearInterval(slideshowTimer);
    });
    return figure;
  }

  function renderMemories() {
    const offset = memorySet * 6;
    memoryTop.replaceChildren(...Array.from({ length: 3 }, (_, i) => createMemory(offset + i, i)));
    memoryBottom.replaceChildren(...Array.from({ length: 3 }, (_, i) => createMemory(offset + 3 + i, i)));
    document.querySelector('#memory-count').textContent = `${String(memorySet + 1).padStart(2, '0')} / ${String(totalMemorySets).padStart(2, '0')}`;
  }

  function changeMemories(direction) {
    memorySet = (memorySet + direction + totalMemorySets) % totalMemorySets;
    renderMemories();
  }

  function syncSlideshow() {
    window.clearInterval(slideshowTimer);
    slideshowToggle.setAttribute('aria-label', slideshowRunning ? 'Pause photo slideshows' : 'Play photo slideshows');
    document.querySelector('#slideshow-toggle-label').textContent = slideshowRunning ? 'Pause memories' : 'Play memories';
    document.querySelector('#slideshow-toggle-icon').setAttribute('href', slideshowRunning ? '#pause-icon' : '#play-icon');
    if (galleryStarted && slideshowRunning && !document.hidden && !photoDialog.open) {
      slideshowTimer = window.setInterval(() => changeMemories(1), 6000);
    }
  }

  document.querySelector('#memory-next').addEventListener('click', () => {
    changeMemories(1);
    syncSlideshow();
  });
  document.querySelector('#memory-previous').addEventListener('click', () => {
    changeMemories(-1);
    syncSlideshow();
  });
  slideshowToggle.addEventListener('click', () => {
    slideshowRunning = !slideshowRunning;
    syncSlideshow();
  });
  document.addEventListener('visibilitychange', syncSlideshow);
  document.querySelector('#photo-dialog-close').addEventListener('click', () => photoDialog.close());
  photoDialog.addEventListener('click', event => {
    if (event.target === photoDialog) photoDialog.close();
  });
  photoDialog.addEventListener('close', () => {
    document.body.classList.remove('photo-is-open');
    syncSlideshow();
  });

  function showLoveReveal() {
    window.clearTimeout(revealTimer);
    if (reducedMotion.matches) return;
    loveReveal.hidden = false;
    revealTimer = window.setTimeout(() => { loveReveal.hidden = true; }, 2600);
  }

  yesButton.addEventListener('click', () => {
    playSong();
    setHeartMood(false);
    showScreen('celebration-screen', 'celebration-title');
    galleryStarted = true;
    memorySet = 0;
    slideshowRunning = !reducedMotion.matches;
    renderMemories();
    syncSlideshow();
    showLoveReveal();
    celebrate();
  });

  function reset() {
    window.clearTimeout(unlockTimer);
    window.clearTimeout(confettiTimer);
    window.clearTimeout(revealTimer);
    window.clearInterval(slideshowTimer);
    galleryStarted = false;
    loveReveal.hidden = true;
    song.pause();
    song.currentTime = 0;
    songStatus.hidden = true;
    confetti.replaceChildren();
    noCount = 0;
    setHeartMood(false);
    isUnlocking = false;
    yesButton.removeAttribute('style');
    questionMessage.textContent = 'Go on, make my day. ♡';
    input.disabled = false;
    input.value = '';
    unlockButton.disabled = false;
    unlockButton.querySelector('span').textContent = 'Unlock my heart';
    entry.classList.remove('is-correct');
    document.querySelector('.hint').open = false;
    clearError();
    renderCode();
    showScreen('unlock-screen');
    input.focus({ preventScroll: true });
  }

  document.querySelector('#back-button').addEventListener('click', reset);
  document.querySelector('#replay-button').addEventListener('click', reset);
  document.querySelector('.wordmark').addEventListener('click', event => {
    event.preventDefault();
    reset();
  });
})();
