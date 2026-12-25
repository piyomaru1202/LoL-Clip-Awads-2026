
// ==================================
// クリップデータ
// ==================================

const clips = [
  {
    id: "S-01",
    category: "superplay",
    videoId: "1cIv3nb2gcmdjCZyQ9kvx_tIi4Jee5L8i"
  },
  {
    id: "S-02",
    category: "superplay",
    videoId: "1H89t1RmKmy9JTYJ4FqixmaEE4uAMe1EC"
  },
  {
    id: "S-03",
    category: "superplay",
    videoId: "1DXTNTbPzVVLDOd3V_3MHSIsJ85WP3o8f"
  },
  {
    id: "S-04",
    category: "superplay",
    videoId: "1kj_7R8Mjx9F_-5K_tb7-nmlz70u7fT3P"
  },
  {
    id: "S-05",
    category: "superplay",
    videoId: "1D8Wmbzo9BTlMMoQ1XK8RmCWG3EY7ypg6"
  },
  {
    id: "S-06",
    category: "superplay",
    videoId: "1cep57MOZPlkUOI1NS1h-KOa5jh5DSnG1"
  },
  {
    id: "S-07",
    category: "superplay",
    videoId: "1CmDsX8gaq3v1PR_oRoqPdnlJypd-EwNi"
  },
  {
    id: "S-08",
    category: "superplay",
    videoId: "1CJWvb4XQ7FwUc8vU5feSRUaUXLFeC4Eh"
  },
  {
    id: "S-09",
    category: "superplay",
    videoId: "1F6w-87dll_mxQX__h0CcWVtka8z8Isn0"
  },
  {
    id: "F-01",
    category: "funny",
    videoId: "130MwkFH1_lbPwF7x72K7Yo4iOpDNUnAz"
  },
  {
    id: "F-02",
    category: "funny",
    videoId: "1jyJtC-JjH3HYoRtXhysWCGA3IyPzRqWp"
  },
  {
    id: "F-03",
    category: "funny",
    videoId: "1wjOfoG3UzdOYRyEe5prU0US1vzCTaY0F"
  },
  {
    id: "F-04",
    category: "funny",
    videoId: "1XksVc9q66BhMirhSeqNeutzB4T_xpatB"
  },
  {
    id: "F-05",
    category: "funny",
    videoId: "1Wz27n0UMtHs7mF9_X_MKDdCIUOLAh44k"
  },
  {
    id: "F-06",
    category: "funny",
    videoId: "1w4170_NtaZ0FtDw9zUL9KW-kAuadAYTd"
  },
  {
    id: "F-07",
    category: "funny",
    videoId: "1aCJ-cxLt1dIucDxkBa9sIVqA4Ghzb0fm"
  }
];

// ==================================
// HTMLの要素を取得
// ==================================

const clipList = document.getElementById("clip-list");
const player = document.getElementById("player");

const currentTitle = document.getElementById("current-title");
const currentCategory = document.getElementById("current-category");
const clipCount = document.getElementById("clip-count");

const tabs = document.querySelectorAll(".tab");

const randomButton = document.getElementById("random-button");
const nextButton = document.getElementById("next-button");

// ==================================
// 現在の状態
// ==================================

let selectedCategory = "all";
let currentClip = null;

// 連続再生用のリスト
let playQueue = [];
let queueIndex = 0;

// ==================================
// 部門に応じてクリップを絞り込む
// ==================================

function getFilteredClips() {

  if (selectedCategory === "all") {
    return clips;
  }

  return clips.filter(clip =>
    clip.category === selectedCategory
  );
}

// ==================================
// クリップ一覧を表示する
// ==================================

function displayClips() {

  const filteredClips = getFilteredClips();

  clipList.innerHTML = "";

  clipCount.textContent = filteredClips.length + " CLIPS";

  filteredClips.forEach(clip => {

    const card = document.createElement("div");

    card.className = "clip-card";

    if (currentClip && currentClip.id === clip.id) {
      card.classList.add("selected");
    }

    card.dataset.id = clip.id;

    const categoryName =
      clip.category === "superplay"
        ? "SUPER PLAY"
        : "FUNNY CLIP";

    card.innerHTML = `
      <div class="clip-thumbnail">▶</div>
      <h4>${clip.id}</h4>
      <p>${categoryName}</p>
    `;

    clipList.appendChild(card);

  });

}

// ==================================
// クリップを再生する
// ==================================

function playClip(clip) {

  if (!clip) return;

  currentClip = clip;

  const categoryName =
    clip.category === "superplay"
      ? "SUPER PLAY"
      : "FUNNY CLIP";

  currentTitle.textContent = clip.id;
  currentCategory.textContent = categoryName;

  // 動画IDが登録されていない場合
  if (!clip.videoId) {

    player.innerHTML = `
      <div class="player-placeholder">
        <span>★</span>
        <p>${clip.id}</p>
        <p>動画IDがまだ登録されていません。</p>
      </div>
    `;

  } else {

    // Google Driveの動画を埋め込む
    player.innerHTML = `
      <iframe
        src="https://drive.google.com/file/d/${encodeURIComponent(clip.videoId)}/preview"
        allow="autoplay; fullscreen"
        allowfullscreen>
      </iframe>
    `;

  }

  displayClips();

}

// ==================================
// 部門切り替え
// ==================================

tabs.forEach(tab => {

  tab.addEventListener("click", () => {

    selectedCategory = tab.dataset.category;

    tabs.forEach(button => {
      button.classList.remove("active");
    });

    tab.classList.add("active");

    // 切り替え後の一覧を表示
    displayClips();

  });

});

// ==================================
// クリップ選択
// ==================================

clipList.addEventListener("click", event => {

  const card = event.target.closest(".clip-card");

  if (!card) return;

  const clip = clips.find(item =>
    item.id === card.dataset.id
  );

  // クリックした動画を再生
  playClip(clip);

});

// ==================================
// ランダム再生
// ==================================

randomButton.addEventListener("click", () => {

  const availableClips = getFilteredClips();

  if (availableClips.length === 0) return;

  const randomIndex =
    Math.floor(Math.random() * availableClips.length);

  const randomClip = availableClips[randomIndex];

  playClip(randomClip);

});

// ==================================
// 連続再生を開始する
// ==================================

function startSequence() {

  // 現在選択されている部門のクリップを取得
  playQueue = getFilteredClips();

  if (playQueue.length === 0) return;

  queueIndex = 0;

  playClip(playQueue[queueIndex]);

}

// ==================================
// 次のクリップへ
// ==================================

function playNext() {

  if (playQueue.length === 0) {
    startSequence();
    return;
  }

  queueIndex++;

  if (queueIndex >= playQueue.length) {
    queueIndex = 0;
  }

  playClip(playQueue[queueIndex]);

}

// ==================================
// ボタンの動作
// ==================================

nextButton.addEventListener("click", () => {
  playNext();
});

// ==================================
// 最初の画面を表示
// ==================================

displayClips();

const sequenceButton = document.getElementById("sequence-button");

sequenceButton.addEventListener("click", () => {
  startSequence();
});