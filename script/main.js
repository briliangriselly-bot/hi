document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
    }
});

const messages = [
    "hai",
    "how r u?",
    "hubungan ini udah selesai",
    "aku tau",
    "dan kamu juga tau",
    "aku ga nulis ini buat ngajak balikan",
    "aku juga ga nulis ini buat nyalahin kamu",
    "aku cuma pengen ngomong semuanya sekali aja, tanpa emosi",
    "jujur, aku masih sayang sama kamu",
    "itu ga pernah berubah",
    "yang berubah cuma keberanianku buat ngejalaninnya lagi",
    "kadang aku masih kepikiran, gimana ya kalo semuanya bisa dimulai dari awal",
    "kadang aku masih pengen jalanin hari hari sama kamu lagi",
    "masih pengen denger cerita random kamu",
    "masih pengen nungguin kabar kamu",
    "masih pengen jadi orang yang kamu cari pertama kali",
    "tapi setelah semua yang terjadi, aku sadar aku juga capek",
    "aku capek terus terusan maklumin sesuatu yang selalu terulang",
    "aku capek meyakinkan diri sendiri kalau besok pasti bakal beda",
    "dan aku capek berharap tanpa tau harapan itu sebenernya masih ada atau engga",
    "sempet ada fase dimana aku bingung",
    "sebenernya yang harus berubah itu aku?",
    "atau kamu?",
    "atau mungkin kita berdua?",
    "dan setelah kupikir lagi",
    "aku rasa jawabannya ya kita berdua",
    "aku sadar aku sering banget menghakimi kamu",
    "aku sering ngomong berdasarkan rasa kecewa yang lagi numpuk",
    "aku sering mempermasalahkan semuanya seolah olah cuma kamu yang salah",
    "padahal kalau dipikir lagi",
    "apa bedenya aku sama orang orang yang ga tau kehidupan kamu",
    "yang cuma liat satu sisi lalu langsung ngejudge",
    "aku minta maaf soal itu",
    "ga seharusnya aku selalu memperbesar hal hal yang sebenernya bisa dibahas baik baik",
    "ga seharusnya setiap emosi langsung berubah jadi pertengkaran",
    "dan buat kamu",
    "aku rasa kamu juga punya bagian yang harus dievaluasi",
    "soal ngabarin",
    "soal bagi waktu",
    "soal antara aku, temen temenmu, kuliahmu, dan semua kesibukanmu",
    "aku ga akan cerita lagi seberapa sakitnya aku waktu itu",
    "aku ga akan ngungkit semuanya lagi",
    "yang bisa aku bilang cuma satu",
    "waktu aku lagi ada di titik paling gelap",
    "aku masih nyari kamu",
    "aku masih jalan sendirian di tempat yang bahkan aku sendiri ga tau ujungnya kemana",
    "aku masih berusaha nyamperin kamu",
    "aku masih takut kalau kamu kenapa napa",
    "bahkan disaat aku sendiri lagi hancur",
    "dan sekarang aku udah ga marah soal itu",
    "karena aku sadar",
    "cara kita memandang perhatian ternyata beda",
    "aku ga bisa maksa kamu punya cara pikir yang sama",
    "aku juga ga bisa ngerubah kamu",
    "aku cuma orang lain",
    "orang yang bahkan belum tau seluruh kehidupan kamu",
    "begitu juga kamu ke aku",
    "mungkin selama ini kita sama sama bingung nentuin porsinya",
    "sama sama pengen dimengerti",
    "tapi sama sama gagal buat saling memahami",
    "kadang aku liat hubungan orang lain",
    "ada yang diselingkuhin",
    "ada yang pasangannya masih gamon sama masa lalunya",
    "dan mereka masih bertahan",
    "terus aku mikir",
    "masalahku bahkan ga sebesar mereka",
    "tapi ternyata",
    "luka ga selalu diukur dari seberapa besar masalahnya",
    "hal hal kecil yang terus diulang berkali kali juga bisa bikin seseorang capek luar biasa",
    "soal live tiktok itu",
    "entahlah emang dihide atau engga",
    "aku juga ga tau",
    "aku cuma heran",
    "di hpku ga ada",
    "tapi di mama ada",
    "dan rasa heran itu, ditambah semua emosi yang udah numpuk, akhirnya bikin aku bener bener drop malam itu",
    "kalau ditanya soal perasaanku",
    "aku masih sayang sama kamu",
    "ga ada yang berubah",
    "yang hilang cuma semangat buat mencoba lagi",
    "bukan karena aku benci",
    "tapi karena aku takut",
    "takut ngulang rasa sakit yang sama",
    "takut berharap terlalu jauh lagi",
    "takut kecewa dengan alasan yang sama untuk kesekian kalinya",
    "kalau soal perasaan kamu",
    "aku ga tau",
    "aku ga bisa nebak",
    "dan aku juga ga mau maksa tau",
    "jadi ini keputusanku",
    "aku ga mau balikan sekarang",
    "bukan karena aku udah ga sayang",
    "tapi karena aku rasa kita belum selesai sama diri kita masing masing",
    "selama kamu belum sadar apa yang sebenernya bikin hubungan ini sampai ada di titik ini",
    "aku rasa semuanya cuma bakal muter di lingkaran yang sama",
    "dan mulai hari ini",
    "selagi kita belum punya hubungan apa apa lagi seperti dulu",
    "tolong jangan chat aku dulu",
    "bukan karena aku benci kamu",
    "bukan karena aku pengen ngilang dari hidup kamu",
    "tapi karena menurutku kita sama sama butuh ruang",
    "ruang buat mikir",
    "ruang buat nenangin kepala",
    "ruang buat ngeliat semuanya tanpa dipengaruhi rasa kangen, rasa bersalah, atau rasa takut kehilangan",
    "aku juga butuh belajar hidup tanpa bergantung sama kamu",
    "dan menurutku kamu juga perlu nentuin sebenarnya kamu maunya hubungan ini dibawa ke mana",
    "karena selama kita masih terus berkomunikasi",
    "aku takut keputusan yang kita ambil cuma berdasarkan rasa kangen sesaat",
    "bukan karena kita bener bener udah ngerti akar masalahnya",
    "kalau nanti setelah kita sama sama berpikir",
    "ternyata kamu ngerasa hidupmu lebih tenang",
    "lebih aman",
    "lebih nyaman tanpa aku",
    "berarti mungkin memang itu jawaban yang selama ini kita cari",
    "berarti mungkin hubungan ini memang seharusnya berakhir sampai di sini",
    "dan ga perlu dipaksa buat dilanjutin lagi",
    "aku ga bilang itu yang aku harapkan",
    "karena sejujurnya aku masih sayang sama kamu",
    "tapi aku juga ga bisa terus mempertahankan sesuatu yang cuma ditahan sama perasaan, tanpa ada perubahan",
    "kalau nanti kamu datang lagi",
    "aku berharap bukan cuma karena kamu kangen",
    "aku berharap karena kamu udah ngerti apa yang selama ini bikin kita jatuh berkali kali",
    "dan kamu udah tau apa yang harus diperbaiki, sama seperti aku yang juga lagi berusaha memperbaiki diriku sendiri",
    "kalau kamu lagi butuh diskusi",
    "aku masih ada",
    "tapi kalau tujuannya cuma mengulang hubungan yang sama tanpa ada perubahan",
    "aku rasa itu ga akan ada bedanya dengan kemarin",
    "jaga diri ya",
    "ini love letter terakhir aku buat kamu, barangkali yang terbaik untuk aku dan kamu adalah selesai",
];
let currentPage = 0;
let isLastPage = false;

function showMessage() {
    $('.message').text(messages[currentPage]);
    
    isLastPage = currentPage === messages.length - 1;
    
    if (isLastPage) {
        $('.next-button').show();
        $('.bg_heart').css('cursor', 'default');
    } else {
        $('.next-button').hide();
        $('.bg_heart').css('cursor', 'pointer');
    }
}

$('.bg_heart').on('click', function() {
    if (!isLastPage) {
        currentPage++;
        showMessage();
    }
});

var love = setInterval(function() {
    var r_num = Math.floor(Math.random() * 40) + 1;
    var r_size = Math.floor(Math.random() * 65) + 10;
    var r_left = Math.floor(Math.random() * 100) + 1;
    var r_bg = Math.floor(Math.random() * 25) + 100;
    var r_time = Math.floor(Math.random() * 5) + 5;
    
    $('.bg_heart').append("<div class='heart' style='width:" + r_size + "px;height:" + r_size + "px;left:" + r_left + "%;background:rgba(255," + (r_bg - 25) + "," + r_bg + ",1);animation:love " + r_time + "s ease'></div>");
    
    $('.bg_heart').append("<div class='heart' style='width:" + (r_size - 10) + "px;height:" + (r_size - 10) + "px;left:" + (r_left + r_num) + "%;background:rgba(255," + (r_bg - 25) + "," + (r_bg + 25) + ",1);animation:love " + (r_time + 5) + "s ease'></div>");
    
    $('.heart').each(function() {
        var top = parseFloat($(this).css("top"));
        var width = parseFloat($(this).css("width"));
        if (top <= -100 || width >= 150) {
            $(this).remove();
        }
    });
}, 500);

showMessage();

function clearMusicState() {
    localStorage.removeItem('musicPlaying');
    localStorage.removeItem('musicCurrentTime');
}

window.onload = function() {
    clearMusicState(); 
}

function setupMusic() {
    const music = document.getElementById('backgroundMusic');
    
    if (!localStorage.getItem('initialLoad')) {
        clearMusicState();
        localStorage.setItem('initialLoad', 'true');
        music.currentTime = 0;
    }

    const isMusicPlaying = localStorage.getItem('musicPlaying') === 'true';
    const musicCurrentTime = localStorage.getItem('musicCurrentTime') || 0;

    if (isMusicPlaying) {
        music.currentTime = parseFloat(musicCurrentTime);
        music.play().catch(error => console.log('Playback failed', error));
    }

    music.addEventListener('play', () => {
        localStorage.setItem('musicPlaying', 'true');
    });

    music.addEventListener('pause', () => {
        localStorage.setItem('musicPlaying', 'false');
    });

    setInterval(() => {
        localStorage.setItem('musicCurrentTime', music.currentTime);
    }, 1000);

    document.addEventListener('click', function startMusic() {
        music.play().catch(error => {
            console.log('Autoplay prevented', error);
        });
        document.removeEventListener('click', startMusic);
    });
}

document.addEventListener('DOMContentLoaded', setupMusic);