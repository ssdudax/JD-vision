const productArea = document.querySelector(".product-area");
const glasses = document.querySelector(".glasses");

if (productArea && glasses) {

    productArea.addEventListener("mousemove", function (event) {

        const area = productArea.getBoundingClientRect();

        const mouseX = event.clientX - area.left;
        const mouseY = event.clientY - area.top;

        const centerX = area.width / 2;
        const centerY = area.height / 2;

        const moveX = (mouseX - centerX) / 18;
        const moveY = (mouseY - centerY) / 18;

        glasses.style.setProperty(
            "--mouse-x",
            `${moveX}px`
        );

        glasses.style.setProperty(
            "--mouse-y",
            `${moveY}px`
        );

    });

    productArea.addEventListener("mouseleave", function () {

        glasses.style.setProperty(
            "--mouse-x",
            "0px"
        );

        glasses.style.setProperty(
            "--mouse-y",
            "0px"
        );

    });

}