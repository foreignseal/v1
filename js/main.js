$(document).ready(function () {
  const mobileControls = `
    <button class="btn-back" aria-label="Back to home">
      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none">
        <path d="M19 12H5M12 19l-7-7 7-7"/>
      </svg>
    </button>
  `;

  const desktopControls = `
    <div class="title-bar-controls">
      <button class="btn-minimize" aria-label="Minimize">
        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
          <path d="M5 18h14"/>
        </svg>
      </button>
      <button class="btn-close" aria-label="Close">
        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
    </div>
  `;

  $('.title-bar').prepend(mobileControls).append(desktopControls);

  // Open window
  $('.app-icon').on('click', function () {
    const targetWindow = $(this).data('target');
    $('.window').removeClass('active-window');
    $(targetWindow).addClass('active-window');

    const winTitle = $(targetWindow).find('.title-bar-text').text();
    $('#active-task').text(winTitle);
  });

  // Close window
  $('.btn-close, .btn-minimize, .btn-back, #home-btn').on('click', function () {
    $('.window').removeClass('active-window');
    $('#active-task').text('Desktop');
  });

  // Copy Discord tag
  $('#btn-copy-discord').on('click', function () {
    const discordTag = $(this).data('discord');
    navigator.clipboard.writeText(discordTag);

    $('#discord-text').text('Copied: ' + discordTag + ' [OK]');
    setTimeout(function () {
      $('#discord-text').text('Discord (Click to copy)');
    }, 2000);
  });

  $('.extra-btn').on('click', function () {
    const targetPanel = $(this).data('extra');
    $('.extra-panel').hide();
    $(targetPanel).fadeIn(150);
  });

  let fishCount = 0;
  $('#btn-feed').on('click', function () {
    fishCount++;
    $('#fish-count').text(fishCount);

    if (fishCount === 5) {
      $('#seal-ascii').text('( ^w^ )  ~ <><');
      $('#seal-mood').text('Status: Happy Seal!');
    } else if (fishCount === 15) {
      $('#seal-ascii').text('(  O_O  ) [MAX]');
      $('#seal-mood').text('Status: MAXIMUM CHONK ACHIEVED');
    }
  });

  $('.theme-pick').on('click', function () {
    const newColor = $(this).data('color');
    $(':root').css('--desktop-bg', newColor);
  });

  // Sounds
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  function playBubbleSound() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    const now = audioCtx.currentTime;
    osc.frequency.setValueAtTime(250, now);
    osc.frequency.exponentialRampToValueAtTime(750, now + 0.09);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  function playRebootSound() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';

    osc.frequency.setValueAtTime(160, now);
    osc.frequency.setValueAtTime(880, now + 0.35);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.8);
  }

  let invasionRunning = false;

  function createSealPopup() {
    const randomTop = Math.floor(Math.random() * 82) + 2;
    const randomLeft = Math.floor(Math.random() * 82) + 2;

    const $seal = $(`
      <div class="roaming-seal">
        <div class="roaming-seal-bar">FISH.EXE</div>
        <div class="roaming-seal-body">
          <img src="https://em-content.zobj.net/source/softbank/172/fish_1f41f.gif" alt="fish" />
        </div>
      </div>
    `).css({
      top: randomTop + '%',
      left: randomLeft + '%'
    });

    $('body').append($seal);
  }

  $('#btn-spawn-seal').on('click', function () {
    if (invasionRunning) return;
    invasionRunning = true;

    createSealPopup();
    playBubbleSound();

    const multiplyTimer = setInterval(function () {
      const currentCount = $('.roaming-seal').length;

      if (currentCount >= 128) {
        clearInterval(multiplyTimer);

        setTimeout(function () {
          playRebootSound();
          $('#reboot-screen').fadeIn(100);

          // Reset state
          $('.roaming-seal').remove();
          $('.window').removeClass('active-window');
          $('.extra-panel').hide();
          $('#active-task').text('Desktop');
          $(':root').css('--desktop-bg', '#008080');
          fishCount = 0;
          $('#fish-count').text(0);
          $('#seal-ascii').text('( o_o )  <><');
          $('#seal-mood').text('Status: Hungry...');

          setTimeout(function () {
            $('#reboot-screen').fadeOut(200);
            invasionRunning = false;
          }, 3000);
        }, 600);
        return;
      }

      playBubbleSound();
      for (let i = 0; i < currentCount; i++) {
        createSealPopup();
      }
    }, 400);
  });

  // Clock
  function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    $('#clock').text(timeString);
  }
  updateClock();
  setInterval(updateClock, 1000);
});