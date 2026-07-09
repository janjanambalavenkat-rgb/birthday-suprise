// Wait until the page is fully loaded
window.onload = function () {

    // Show the main page after 3 seconds
    setTimeout(function () {

        document.getElementById("loader").style.display = "none";
        document.getElementById("main").style.display = "block";

    }, 3000);

};

// Add click event after the page is loaded
document.addEventListener("DOMContentLoaded", function () {

    const gift = document.getElementById("giftBox");

    if (gift) {

        gift.addEventListener("click", function () {

            // Open the lid
            document.querySelector(".lid").style.transform =
                "rotate(-120deg) translateY(-20px)";

            // Show the birthday letter
            setTimeout(function () {

                document.getElementById("letter").style.display = "block";

                gift.style.display = "none";

            }, 1000);

        });

    }

});