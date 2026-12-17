const scenes = [...document.querySelectorAll(".scene")];
const routeButtons = [...document.querySelectorAll(".route button")];
const label = document.getElementById("sceneLabel");
const motionToggle = document.getElementById("motionToggle");

let current = "intro";
let locked = false;
let motion = true;


// 화면 이름
const names = {
  intro: "INTRO",
  profile: "PROFILE",
  hub: "PROJECT HUB",
  ai: "AI.MATCH",
  care: "SEOUL CARECONNECT",
  marshalling: "AI AIRCRAFT MARSHALLING",
  skills: "CONTACT"
};


// 화면 이동 순서
const order = [
  "intro",
  "profile",
  "hub",
  "ai",
  "care",
  "marshalling",
  "skills"
];


// 화면 전환
function go(target) {

  if (
    locked ||
    target === current ||
    !document.querySelector(`[data-scene="${target}"]`)
  ) return;

  locked = true;

  const from = document.querySelector(
    `[data-scene="${current}"]`
  );

  const to = document.querySelector(
    `[data-scene="${target}"]`
  );

  const oldIndex = scenes.indexOf(from);
  const newIndex = scenes.indexOf(to);

  if (motion) {

    document.body.classList.add("warping");

    from.classList.add(
      newIndex >= oldIndex
        ? "exit-forward"
        : "exit-back"
    );

    setTimeout(() => {

      from.classList.remove(
        "active",
        "exit-forward",
        "exit-back"
      );

      to.classList.add("active");

      current = target;

      updateNav();

    }, 470);

    setTimeout(() => {

      document.body.classList.remove("warping");

      locked = false;

    }, 1050);

  } else {

    from.classList.remove("active");

    to.classList.add("active");

    current = target;

    updateNav();

    locked = false;

  }

}


// 상단 상태 및 사이드 메뉴 업데이트
function updateNav() {

  label.textContent =
    names[current] || current.toUpperCase();

  routeButtons.forEach(button => {

    button.classList.toggle(
      "active",
      button.dataset.go === current
    );

  });

}


// 화면 이동 버튼
document.querySelectorAll("[data-go]").forEach(element => {

  element.addEventListener("click", () => {

    go(element.dataset.go);

  });

});


// 애니메이션 ON / OFF
motionToggle.addEventListener("click", () => {

  motion = !motion;

  motionToggle.textContent =
    motion ? "MOTION ON" : "MOTION OFF";

});


// 키보드 화면 이동
document.addEventListener("keydown", event => {

  const index = order.indexOf(current);

  if (
    event.target.closest(
      "button, a, input, textarea, select, iframe"
    )
  ) return;

  if (
    (event.key === "ArrowRight" || event.key === "Enter") &&
    index < order.length - 1
  ) {

    go(order[index + 1]);

  }

  if (
    event.key === "ArrowLeft" &&
    index > 0
  ) {

    go(order[index - 1]);

  }

});


// ========================================
// PROJECT 01 - AI.MATCH
// ========================================

const mainImage = document.getElementById("aiMainImage");
const aiTitle = document.getElementById("aiScreenTitle");
const aiDesc = document.getElementById("aiScreenDesc");
const aiPoints = document.getElementById("aiScreenPoints");


document.querySelectorAll("[data-img]").forEach(button => {

  button.addEventListener("click", () => {

    if (!mainImage) return;

    mainImage.classList.add("switching");

    setTimeout(() => {

      mainImage.src = button.dataset.img;

      mainImage.alt =
        `AI.MATCH ${button.dataset.title} 화면`;

      mainImage.classList.remove("switching");

    }, 150);


    // 화면 제목 변경
    if (aiTitle) {

      aiTitle.textContent =
        button.dataset.title || "";

    }


    // 화면 설명 변경
    if (aiDesc) {

      aiDesc.textContent =
        button.dataset.desc || "";

    }


    // 주요 기능 목록 변경
    if (aiPoints) {

      aiPoints.innerHTML = "";

      (button.dataset.points || "")
        .split("|")
        .filter(Boolean)
        .forEach(point => {

          const li = document.createElement("li");

          li.textContent = point;

          aiPoints.appendChild(li);

        });

    }


    // 활성화된 탭 변경
    document.querySelectorAll("[data-img]").forEach(item => {

      item.classList.remove("active");

    });

    button.classList.add("active");

  });

});


// ========================================
// PROJECT 02 - 서울 케어넥트
// ========================================

const careImage = document.getElementById("careMainImage");
const careTitle = document.getElementById("careScreenTitle");
const careDesc = document.getElementById("careScreenDesc");
const carePoints = document.getElementById("careScreenPoints");


document.querySelectorAll("[data-care-img]").forEach(button => {

  button.addEventListener("click", () => {

    if (!careImage) return;

    careImage.classList.add("switching");

    setTimeout(() => {

      careImage.src = button.dataset.careImg;

      careImage.alt =
        `서울 케어넥트 ${button.dataset.careTitle} 화면`;

      careImage.classList.remove("switching");

    }, 150);


    // 화면 제목 변경
    if (careTitle) {

      careTitle.textContent =
        button.dataset.careTitle || "";

    }


    // 화면 설명 변경
    if (careDesc) {

      careDesc.textContent =
        button.dataset.careDesc || "";

    }


    // 주요 기능 목록 변경
    if (carePoints) {

      carePoints.innerHTML = "";

      (button.dataset.carePoints || "")
        .split("|")
        .filter(Boolean)
        .forEach(point => {

          const li = document.createElement("li");

          li.textContent = point;

          carePoints.appendChild(li);

        });

    }


    // 활성화된 탭 변경
    document.querySelectorAll("[data-care-img]").forEach(item => {

      item.classList.remove("active");

    });

    button.classList.add("active");

  });

});


// ========================================
// PROJECT 03 - AI Aircraft Marshalling
// ========================================

// 프로젝트 화면 이동은 공통 go() 함수에서 처리
// 유튜브 시연 영상은 HTML iframe에서 재생
// 별도의 이미지 전환 기능은 사용하지 않음


// 초기 화면 상태 설정
updateNav();
