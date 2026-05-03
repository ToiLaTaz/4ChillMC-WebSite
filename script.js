function copyIP() {
    const ip = "4ChillMC.tech";
    const btn = document.getElementById('copy-ip-btn');
    
    // Copy to clipboard
    navigator.clipboard.writeText(ip).then(() => {
        // Show Toast
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        
        // Change button style temporarily
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i><span>Đã Copy!</span>';
        btn.style.background = '#4ade80';
        btn.style.boxShadow = '0 4px 15px rgba(74, 222, 128, 0.4)';
        
        // Hide Toast after 3s
        setTimeout(() => {
            toast.classList.remove('show');
            btn.innerHTML = originalHtml;
            btn.style.background = '';
            btn.style.boxShadow = '';
        }, 3000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert("Lỗi khi copy IP. Bạn có thể bôi đen và copy thủ công: 4ChillMC.tech");
    });
}

// Modal Logic
function openDonateModal() {
    const modal = document.getElementById('donate-modal');
    modal.classList.add('show');
}

function closeDonateModal() {
    const modal = document.getElementById('donate-modal');
    modal.classList.remove('show');
}

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    const modal = document.getElementById('donate-modal');
    if (event.target === modal) {
        closeDonateModal();
    }
});

// YouTube Background Music Player
let player;
let isPlaying = false;

function onYouTubeIframeAPIReady() {
    player = new YT.Player('yt-player', {
        height: '0',
        width: '0',
        videoId: 'plrqhgNHgHY', // The requested video ID
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'loop': 1,
            'playlist': 'plrqhgNHgHY'
        },
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    // Attempt to autoplay (most browsers will block this until user interaction)
    // event.target.setVolume(50);
}

function toggleMusic() {
    const musicBtn = document.getElementById('music-toggle');
    if (isPlaying) {
        player.pauseVideo();
        musicBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        isPlaying = false;
    } else {
        player.playVideo();
        musicBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        isPlaying = true;
    }
}

// Enter Overlay logic to start music automatically on first click
document.getElementById('enter-overlay').addEventListener('click', function() {
    this.classList.add('hidden');
    if (player && typeof player.playVideo === 'function') {
        player.playVideo();
        player.setVolume(50);
        document.getElementById('music-toggle').innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        isPlaying = true;
    }
});
