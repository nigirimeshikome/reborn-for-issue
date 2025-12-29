// 要素を取得
const menuBtn = document.querySelector(".menu-btn");
const overlayBox = document.querySelector(".overlay");
const menuLine = document.querySelector(".menu-line");

// menuBtnをクリックしたときの処置
menuBtn.addEventListener("click", () => {
  // overlayBoxに、クラス「show」を付け外し
  overlayBox.classList.toggle("show");
  // menuLineに、クラス「active」を付け外し
  menuLine.classList.toggle("active");
});


// .tab要素をすべて取得する
document.querySelectorAll(".tab").forEach((tabElement) => {
    // tabElementをクリックしたときの処理
    tabElement.addEventListener("click", () => {
        // 一度、全てのタブボタンからクラス「active」消す
        document.querySelectorAll(".tab").forEach((tab) => {
            tab.classList.remove("active");
        });
        // クリックされたタブボタンだけにクラス「active」追加
        tabElement.classList.add("active");

        // 一度、全てのパネルからクラス「active」消す
        document.querySelectorAll(".panel").forEach((panel) => {
            panel.classList.remove("active");
        });
        // クリックされたタブのデータ属性（タブに対応するパネルのクラス名）を取得しtargetNameに格納
const targetName = tabElement.dataset.name;
// console.log(targetName);
// 対象のパネルだけにクラス「active」追加
document.querySelector(`.${targetName}`).classList.add("active");
    });
});


const topButton = document.querySelector(".toTop");
window.addEventListener("scroll",() => {
    const topDistance = window.scrollY;
    if (topDistance >= 800) {
topButton.classList.add("show");
    } else {
topButton.classList.remove("show");
    }
})

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

$(function() {
    $(window).scroll(function () {
        $(".scroll-block").each(function() {
            var scroll = $(window).scrollTop();
            var blockPosition = $(this).offset().top;
            var windowHeight = $(window).height();
            if (scroll > blockPosition - windowHeight + 100) {
                $(this).addClass("blockIn");
            }
        })
    });
});