(function () {
  const questionScreen = document.getElementById("questionScreen");
  const resultScreen = document.getElementById("resultScreen");
  const buttonZone = document.getElementById("buttonZone");
  const evadeBtn = document.getElementById("evadeBtn");
  const acceptBtn = document.getElementById("acceptBtn");
  const closeBtn = document.getElementById("closeBtn");

  let dodgeCount = 0;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function overlaps(left, top, width, height, other, gap) {
    return !(
      left + width + gap < other.left ||
      left > other.right + gap ||
      top + height + gap < other.top ||
      top > other.bottom + gap
    );
  }

  function moveEvadeButton() {
    dodgeCount += 1;

    const zoneRect = buttonZone.getBoundingClientRect();
    const acceptRect = acceptBtn.getBoundingClientRect();
    const scale = clamp(1 - dodgeCount * 0.12, 0.34, 1);
    const buttonWidth = evadeBtn.offsetWidth * scale;
    const buttonHeight = evadeBtn.offsetHeight * scale;

    const maxLeft = Math.max(0, zoneRect.width - buttonWidth);
    const maxTop = Math.max(0, zoneRect.height - buttonHeight);
    const protectedArea = {
      left: acceptRect.left - zoneRect.left,
      right: acceptRect.right - zoneRect.left,
      top: acceptRect.top - zoneRect.top,
      bottom: acceptRect.bottom - zoneRect.top,
    };
    let nextLeft = 0;
    let nextTop = 0;

    for (let attempt = 0; attempt < 12; attempt += 1) {
      nextLeft = Math.random() * maxLeft;
      nextTop = Math.random() * maxTop;
      if (!overlaps(nextLeft, nextTop, buttonWidth, buttonHeight, protectedArea, 10)) {
        break;
      }
    }

    evadeBtn.style.left = `${nextLeft}px`;
    evadeBtn.style.right = "auto";
    evadeBtn.style.top = `${nextTop}px`;
    evadeBtn.style.transform = `scale(${scale}) rotate(${dodgeCount % 2 ? -4 : 4}deg)`;
    evadeBtn.textContent = dodgeCount > 5 ? "才不要" : "不想要";

    evadeBtn.classList.remove("evading");
    requestAnimationFrame(() => evadeBtn.classList.add("evading"));
  }

  function avoidPointer(event) {
    if (dodgeCount < 2) {
      return;
    }

    const rect = evadeBtn.getBoundingClientRect();
    const pointerX = event.clientX;
    const pointerY = event.clientY;
    const nearX = pointerX > rect.left - 38 && pointerX < rect.right + 38;
    const nearY = pointerY > rect.top - 38 && pointerY < rect.bottom + 38;

    if (nearX && nearY) {
      moveEvadeButton();
    }
  }

  function showResult() {
    questionScreen.classList.remove("screen-active");
    questionScreen.setAttribute("aria-hidden", "true");
    resultScreen.classList.add("screen-active");
    resultScreen.removeAttribute("aria-hidden");
  }

  function closePage() {
    window.close();
    window.setTimeout(() => {
      closeBtn.textContent = "请点微信左上角返回";
      closeBtn.disabled = true;
      closeBtn.style.opacity = "0.82";
    }, 250);
  }

  evadeBtn.addEventListener("click", moveEvadeButton);
  evadeBtn.addEventListener("pointerenter", moveEvadeButton);
  buttonZone.addEventListener("pointermove", avoidPointer);
  acceptBtn.addEventListener("click", showResult);
  closeBtn.addEventListener("click", closePage);
})();
