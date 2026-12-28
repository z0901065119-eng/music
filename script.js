(() => {
  const audio = document.querySelector('#audio');
  const playButton = document.querySelector('#play-button');
  const playGlyph = playButton.querySelector('.play-glyph');
  const seek = document.querySelector('#seek');
  const currentTime = document.querySelector('#current-time');
  const duration = document.querySelector('#duration');
  const status = document.querySelector('#audio-status');
  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };
  const setPlaying = (playing) => {
    playButton.classList.toggle('is-playing', playing);
    playButton.setAttribute('aria-pressed', String(playing));
    playButton.setAttribute('aria-label', playing ? '暫停歌曲' : '播放歌曲');
    playGlyph.textContent = playing ? 'Ⅱ' : '▶';
  };
  const updateProgress = () => {
    if (!Number.isFinite(audio.duration) || audio.duration === 0) return;
    const progress = (audio.currentTime / audio.duration) * 100;
    seek.value = String(Math.round(progress * 10));
    seek.style.setProperty('--progress', `${progress}%`);
    currentTime.textContent = formatTime(audio.currentTime);
  };
  playButton.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        status.textContent = '正在播放，願你走過的每一段路都有光。';
      } catch {
        status.textContent = '目前無法播放音檔，請確認 MP3 與網頁檔案放在同一個資料夾。';
      }
    } else {
      audio.pause();
      status.textContent = '旋律暫停了，準備好時再繼續。';
    }
  });
  audio.addEventListener('loadedmetadata', () => {
    duration.textContent = formatTime(audio.duration);
    seek.disabled = false;
    updateProgress();
  });
  audio.addEventListener('timeupdate', updateProgress);
  audio.addEventListener('play', () => setPlaying(true));
  audio.addEventListener('pause', () => setPlaying(false));
  audio.addEventListener('ended', () => {
    setPlaying(false);
    status.textContent = '這一程聽完了，想再走一次嗎？';
  });
  audio.addEventListener('error', () => {
    status.textContent = '找不到歌曲音檔，請確認 MP3 檔名和網頁檔案都已上傳至 GitHub Pages。';
  });
  seek.addEventListener('input', () => {
    if (!Number.isFinite(audio.duration)) return;
    audio.currentTime = (Number(seek.value) / 1000) * audio.duration;
    updateProgress();
  });
})();
