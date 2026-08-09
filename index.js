const canvas = document.getElementById("posterCanvas");
const ctx = canvas.getContext("2d");

const photoInput = document.getElementById("photoInput");
const nameInput = document.getElementById("nameInput");
const skillInput = document.getElementById("skillInput");
const xInput = document.getElementById("xInput");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const shareBtn = document.getElementById("shareBtn");
const resetBtn = document.getElementById("resetBtn");

const posterWrap = document.querySelector(".poster-wrap");
const actions = document.querySelector(".actions");

let uploadedImage = null;


/* ======================================
   TEAM INFORMATION
   ====================================== */

const TEAM_NAME = "BIT CATALYST";

const MEMBER_1 = "MEGHANA R";

const MEMBER_2 = "AIMAN FATHIMA";

const EVENT_DATE = "28–31 OCT";

const EVENT_YEAR = "2026";

const HASHTAG = "#FrameInGoa";


/* ======================================
   PHOTO UPLOAD
   ====================================== */

photoInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        uploadedImage = null;
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please upload an image file.");
        this.value = "";
        uploadedImage = null;
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        const img = new Image();

        img.onload = function () {
            uploadedImage = img;
        };

        img.src = event.target.result;
    };

    reader.readAsDataURL(file);
});


/* ======================================
   GENERATE BUTTON
   ====================================== */

generateBtn.addEventListener("click", function () {

    const name = nameInput.value.trim();

    const skill = skillInput.value.trim();

    const xID = xInput.value.trim();


    if (!uploadedImage) {

        alert("Please upload your photo first.");

        return;
    }


    if (!name) {

        alert("Please enter your name.");

        return;
    }


    if (!skill) {

        alert("Please enter your primary skill.");

        return;
    }


    if (!xID) {

        alert("Please enter your X ID.");

        return;
    }


    createPoster(
        name,
        skill,
        xID
    );


    posterWrap.style.display = "block";

    actions.style.display = "grid";

    resetBtn.style.display = "block";


    setTimeout(function () {

        posterWrap.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 100);

});


/* ======================================
   CREATE POSTER
   ====================================== */

function createPoster(name, skill, xID) {

    drawBackground();

    drawSun();

    drawHeader();

    drawDate();

    drawPalmForest();

    drawTeam();

    drawPhoto();

    drawGoaSticker();

    drawName(name);

    drawSkill(skill);

    drawMembers();

    drawX(xID);

    drawOcean();

    drawFooter();
}


/* ======================================
   BACKGROUND
   ====================================== */

function drawBackground() {

    const gradient = ctx.createLinearGradient(
        0,
        0,
        0,
        1400
    );


    gradient.addColorStop(
        0,
        "#042e26"
    );

    gradient.addColorStop(
        0.30,
        "#08755d"
    );

    gradient.addColorStop(
        0.58,
        "#19a083"
    );

    gradient.addColorStop(
        0.75,
        "#ed8b66"
    );

    gradient.addColorStop(
        1,
        "#f4c96d"
    );


    ctx.fillStyle = gradient;

    ctx.fillRect(
        0,
        0,
        1080,
        1400
    );


    const circles = [

        [
            90,
            180,
            60,
            "rgba(255,40,120,.22)"
        ],

        [
            980,
            360,
            90,
            "rgba(255,225,41,.20)"
        ],

        [
            180,
            1050,
            100,
            "rgba(255,40,120,.15)"
        ],

        [
            900,
            900,
            120,
            "rgba(255,225,41,.13)"
        ]

    ];


    circles.forEach(function (c) {

        ctx.fillStyle = c[3];

        ctx.beginPath();

        ctx.arc(
            c[0],
            c[1],
            c[2],
            0,
            Math.PI * 2
        );

        ctx.fill();

    });


    /* DOTS */

    ctx.fillStyle =
        "rgba(255,255,255,.16)";


    for (
        let i = 0;
        i < 90;
        i++
    ) {

        const x =
            Math.random() * 1080;

        const y =
            Math.random() * 1200;

        const r =
            Math.random() * 2.5 + 0.5;


        ctx.beginPath();

        ctx.arc(
            x,
            y,
            r,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }
}


/* ======================================
   SUN
   ====================================== */

function drawSun() {

    ctx.fillStyle =
        "rgba(255,225,41,.28)";


    ctx.beginPath();

    ctx.arc(
        860,
        255,
        150,
        0,
        Math.PI * 2
    );

    ctx.fill();


    ctx.fillStyle =
        "rgba(255,225,41,.85)";


    ctx.beginPath();

    ctx.arc(
        860,
        255,
        70,
        0,
        Math.PI * 2
    );

    ctx.fill();
}


/* ======================================
   HEADER
   ====================================== */

function drawHeader() {

    ctx.textAlign = "left";


    ctx.fillStyle =
        "#fff8df";


    ctx.font =
        "900 22px Arial";


    ctx.fillText(
        "HACKER HOUSE",
        55,
        58
    );


    ctx.fillStyle =
        "#ffe129";


    ctx.font =
        "900 72px Impact, Arial";


    ctx.fillText(
        "GOA",
        50,
        130
    );


    ctx.fillStyle =
        "#ff2878";


    ctx.font =
        "900 31px Arial";


    ctx.fillText(
        "2026",
        55,
        168
    );


    ctx.fillStyle =
        "#fff8df";


    roundRect(
        55,
        195,
        260,
        38,
        19
    );

    ctx.fill();


    ctx.fillStyle =
        "#063d31";


    ctx.font =
        "900 13px Arial";


    ctx.textAlign =
        "center";


    ctx.fillText(
        "SUN • SEA • CODE • COMMUNITY",
        185,
        220
    );
}


/* ======================================
   DATE
   ====================================== */

function drawDate() {

    ctx.save();


    ctx.translate(
        895,
        105
    );


    ctx.rotate(
        0.09
    );


    ctx.fillStyle =
        "#ff2878";


    roundRect(
        -100,
        -55,
        200,
        110,
        16
    );

    ctx.fill();


    ctx.strokeStyle =
        "#ffe129";


    ctx.lineWidth =
        6;


    roundRect(
        -100,
        -55,
        200,
        110,
        16
    );

    ctx.stroke();


    ctx.textAlign =
        "center";


    ctx.fillStyle =
        "#fff8df";


    ctx.font =
        "900 19px Arial";


    ctx.fillText(
        EVENT_DATE,
        0,
        -5
    );


    ctx.fillStyle =
        "#ffe129";


    ctx.font =
        "900 33px Impact";


    ctx.fillText(
        EVENT_YEAR,
        0,
        35
    );


    ctx.restore();
}


/* ======================================
   PALMS
   ====================================== */

function drawPalmForest() {

    drawPalm(
        20,
        610,
        1.15
    );

    drawPalm(
        1040,
        650,
        1.05
    );

    drawPalm(
        5,
        1040,
        0.65
    );

    drawPalm(
        1075,
        1080,
        0.65
    );
}


function drawPalm(
    x,
    y,
    scale
) {

    ctx.save();


    ctx.translate(
        x,
        y
    );


    ctx.scale(
        scale,
        scale
    );


    ctx.strokeStyle =
        "#06382d";


    ctx.lineWidth =
        15;


    ctx.lineCap =
        "round";


    /* TRUNK */

    ctx.beginPath();

    ctx.moveTo(
        0,
        0
    );

    ctx.quadraticCurveTo(
        -25,
        -130,
        20,
        -280
    );

    ctx.stroke();


    /* LEAVES */

    const angles = [
        -3.05,
        -2.65,
        -2.25,
        -1.9,
        -1.55,
        -1.15,
        -0.75,
        -0.4
    ];


    angles.forEach(function (
        angle,
        index
    ) {

        ctx.strokeStyle =
            index % 2 === 0
                ? "#064f3c"
                : "#0b795b";


        ctx.lineWidth =
            10;


        ctx.beginPath();


        ctx.moveTo(
            20,
            -280
        );


        ctx.lineTo(
            20 +
            Math.cos(angle) * 170,

            -280 +
            Math.sin(angle) * 170
        );


        ctx.stroke();

    });


    ctx.restore();
}


/* ======================================
   TEAM
   ====================================== */

function drawTeam() {

    ctx.textAlign =
        "center";


    ctx.fillStyle =
        "#ffe129";


    ctx.font =
        "900 16px Arial";


    ctx.fillText(
        "PRESENTING",
        540,
        280
    );


    ctx.fillStyle =
        "#fff8df";


    ctx.font =
        "italic 900 68px Impact";


    ctx.fillText(
        TEAM_NAME,
        540,
        345
    );


    ctx.strokeStyle =
        "#ff2878";


    ctx.lineWidth =
        8;


    ctx.beginPath();


    ctx.moveTo(
        235,
        370
    );


    ctx.lineTo(
        845,
        370
    );


    ctx.stroke();


    ctx.fillStyle =
        "#ffe129";


    ctx.font =
        "900 14px Arial";


    ctx.fillText(
        "BUILDING IDEAS • BREAKING LIMITS",
        540,
        398
    );
}


/* ======================================
   PHOTO
   ====================================== */

function drawPhoto() {

    const x = 135;

    const y = 430;

    const w = 810;

    const h = 385;


    /* PINK OUTER FRAME */

    ctx.save();


    ctx.translate(
        540,
        625
    );


    ctx.rotate(
        -0.025
    );


    ctx.fillStyle =
        "#ff2878";


    roundRect(
        -w / 2 - 18,
        -h / 2 - 18,
        w + 36,
        h + 36,
        25
    );


    ctx.fill();


    ctx.restore();


    /* YELLOW BORDER */

    ctx.strokeStyle =
        "#ffe129";


    ctx.lineWidth =
        14;


    roundRect(
        x,
        y,
        w,
        h,
        25
    );


    ctx.stroke();


    /* PHOTO */

    ctx.save();


    roundRect(
        x + 8,
        y + 8,
        w - 16,
        h - 16,
        18
    );


    ctx.clip();


    drawImageCover(
        uploadedImage,
        x + 8,
        y + 8,
        w - 16,
        h - 16
    );


    ctx.restore();
}


/* ======================================
   IMAGE FUNCTION
   ====================================== */

function drawImageCover(
    image,
    x,
    y,
    w,
    h
) {

    const imageRatio =
        image.width /
        image.height;


    const boxRatio =
        w / h;


    /*
       PORTRAIT PHOTO
    */

    if (
        imageRatio < boxRatio
    ) {

        /* BLURRED BACKGROUND */

        ctx.save();


        roundRect(
            x,
            y,
            w,
            h,
            18
        );


        ctx.clip();


        ctx.filter =
            "blur(25px)";


        const bgScale =
            Math.max(
                w / image.width,
                h / image.height
            );


        const bgW =
            image.width *
            bgScale;


        const bgH =
            image.height *
            bgScale;


        ctx.drawImage(
            image,

            x +
            (w - bgW) / 2,

            y +
            (h - bgH) / 2,

            bgW,
            bgH
        );


        ctx.filter =
            "none";


        ctx.fillStyle =
            "rgba(3,61,49,.35)";


        ctx.fillRect(
            x,
            y,
            w,
            h
        );


        ctx.restore();


        /* FULL ORIGINAL PHOTO */

        ctx.save();


        roundRect(
            x,
            y,
            w,
            h,
            18
        );


        ctx.clip();


        const scale =
            Math.min(
                w / image.width,
                h / image.height
            );


        const newW =
            image.width *
            scale;


        const newH =
            image.height *
            scale;


        const newX =
            x +
            (w - newW) / 2;


        const newY =
            y +
            (h - newH) / 2;


        ctx.drawImage(
            image,
            newX,
            newY,
            newW,
            newH
        );


        ctx.restore();


        return;
    }


    /*
       LANDSCAPE PHOTO
    */

    let sx;
    let sy;
    let sw;
    let sh;


    if (
        imageRatio > boxRatio
    ) {

        sh =
            image.height;


        sw =
            image.height *
            boxRatio;


        sx =
            (image.width - sw) / 2;


        sy = 0;

    } else {

        sw =
            image.width;


        sh =
            image.width /
            boxRatio;


        sx = 0;


        sy =
            (image.height - sh) / 2;
    }


    ctx.drawImage(
        image,
        sx,
        sy,
        sw,
        sh,
        x,
        y,
        w,
        h
    );
}


/* ======================================
   GOA STICKER
   ====================================== */

function drawGoaSticker() {

    ctx.save();


    ctx.translate(
        930,
        775
    );


    ctx.rotate(
        -0.12
    );


    ctx.fillStyle =
        "#ffe129";


    ctx.beginPath();


    for (
        let i = 0;
        i < 16;
        i++
    ) {

        const angle =
            i *
            Math.PI /
            8;


        const radius =
            i % 2 === 0
                ? 75
                : 60;


        const px =
            Math.cos(angle) *
            radius;


        const py =
            Math.sin(angle) *
            radius;


        if (i === 0) {

            ctx.moveTo(
                px,
                py
            );

        } else {

            ctx.lineTo(
                px,
                py
            );
        }
    }


    ctx.closePath();

    ctx.fill();


    ctx.textAlign =
        "center";


    ctx.fillStyle =
        "#063d31";


    ctx.font =
        "900 17px Arial";


    ctx.fillText(
        "HELLO",
        0,
        -15
    );


    ctx.font =
        "900 31px Impact";


    ctx.fillText(
        "GOA!",
        0,
        20
    );


    ctx.restore();
}


/* ======================================
   NAME
   ====================================== */

function drawName(name) {

    ctx.textAlign =
        "center";


    let displayName =
        name.toUpperCase();


    let fontSize =
        56;


    if (
        displayName.length > 14
    ) {

        fontSize = 46;
    }


    if (
        displayName.length > 18
    ) {

        fontSize = 40;
    }


    ctx.font =
        `900 ${fontSize}px Impact, Arial`;


    ctx.fillStyle =
        "#fff8df";


    ctx.fillText(
        displayName,
        540,
        875
    );


    /* UNDERLINE */

    ctx.fillStyle =
        "#ffe129";


    ctx.fillRect(
        390,
        895,
        300,
        7
    );
}


/* ======================================
   SKILL
   ====================================== */

function drawSkill(skill) {

    ctx.textAlign =
        "center";


    ctx.fillStyle =
        "#ff2878";


    roundRect(
        365,
        925,
        350,
        58,
        29
    );


    ctx.fill();


    ctx.fillStyle =
        "#fff8df";


    ctx.font =
        "900 18px Arial";


    ctx.fillText(
        "✦ " +
        skill.toUpperCase() +
        " ✦",
        540,
        961
    );
}


/* ======================================
   TEAM MEMBERS
   ====================================== */

function drawMembers() {

    ctx.fillStyle =
        "rgba(3,56,44,.95)";


    roundRect(
        135,
        1010,
        810,
        72,
        20
    );


    ctx.fill();


    ctx.strokeStyle =
        "#ffe129";


    ctx.lineWidth =
        4;


    roundRect(
        135,
        1010,
        810,
        72,
        20
    );


    ctx.stroke();


    ctx.textAlign =
        "center";


    ctx.fillStyle =
        "#fff8df";


    ctx.font =
        "900 18px Arial";


    ctx.fillText(
        MEMBER_1,
        320,
        1055
    );


    ctx.fillStyle =
        "#ff2878";


    ctx.font =
        "900 25px Arial";


    ctx.fillText(
        "×",
        540,
        1057
    );


    ctx.fillStyle =
        "#fff8df";


    ctx.font =
        "900 18px Arial";


    ctx.fillText(
        MEMBER_2,
        760,
        1055
    );
}


/* ======================================
   X ID
   ====================================== */

function drawX(xID) {

    ctx.fillStyle =
        "#063d31";


    roundRect(
        300,
        1100,
        480,
        88,
        18
    );


    ctx.fill();


    ctx.strokeStyle =
        "#ff2878";


    ctx.lineWidth =
        4;


    roundRect(
        300,
        1100,
        480,
        88,
        18
    );


    ctx.stroke();


    ctx.textAlign =
        "center";


    ctx.fillStyle =
        "#ffe129";


    ctx.font =
        "900 16px Arial";


    ctx.fillText(
        "𝕏",
        540,
        1128
    );


    ctx.fillStyle =
        "#fff8df";


    ctx.font =
        "900 22px Arial";


    ctx.fillText(
        xID,
        540,
        1162
    );
}


/* ======================================
   OCEAN
   ====================================== */

function drawOcean() {

    const ocean =
        ctx.createLinearGradient(
            0,
            1190,
            0,
            1400
        );


    ocean.addColorStop(
        0,
        "#08a2a0"
    );


    ocean.addColorStop(
        0.45,
        "#087b88"
    );


    ocean.addColorStop(
        1,
        "#034c61"
    );


    ctx.fillStyle =
        ocean;


    ctx.beginPath();


    ctx.moveTo(
        0,
        1250
    );


    ctx.bezierCurveTo(
        180,
        1190,
        300,
        1300,
        500,
        1250
    );


    ctx.bezierCurveTo(
        700,
        1200,
        880,
        1300,
        1080,
        1240
    );


    ctx.lineTo(
        1080,
        1400
    );


    ctx.lineTo(
        0,
        1400
    );


    ctx.closePath();


    ctx.fill();


    /* WAVES */

    ctx.strokeStyle =
        "rgba(255,255,255,.75)";


    ctx.lineWidth =
        3;


    for (
        let y = 1280;
        y < 1390;
        y += 27
    ) {

        ctx.beginPath();


        for (
            let x = -30;
            x < 1110;
            x += 100
        ) {

            ctx.moveTo(
                x,
                y
            );


            ctx.quadraticCurveTo(
                x + 25,
                y - 13,
                x + 50,
                y
            );


            ctx.quadraticCurveTo(
                x + 75,
                y + 13,
                x + 100,
                y
            );
        }


        ctx.stroke();
    }
}


/* ======================================
   FOOTER
   ====================================== */

function drawFooter() {

    ctx.textAlign =
        "center";


    ctx.fillStyle =
        "#fff8df";


    ctx.font =
        "900 12px Arial";


    ctx.fillText(
        "HACKER HOUSE GOA • INDIA",
        540,
        1350
    );


    ctx.fillStyle =
        "#ffe129";


    ctx.font =
        "900 18px Arial";


    ctx.fillText(
        HASHTAG,
        540,
        1380
    );
}


/* ======================================
   ROUNDED RECTANGLE
   ====================================== */

function roundRect(
    x,
    y,
    w,
    h,
    r
) {

    ctx.beginPath();


    ctx.moveTo(
        x + r,
        y
    );


    ctx.lineTo(
        x + w - r,
        y
    );


    ctx.quadraticCurveTo(
        x + w,
        y,
        x + w,
        y + r
    );


    ctx.lineTo(
        x + w,
        y + h - r
    );


    ctx.quadraticCurveTo(
        x + w,
        y + h,
        x + w - r,
        y + h
    );


    ctx.lineTo(
        x + r,
        y + h
    );


    ctx.quadraticCurveTo(
        x,
        y + h,
        x,
        y + h - r
    );


    ctx.lineTo(
        x,
        y + r
    );


    ctx.quadraticCurveTo(
        x,
        y,
        x + r,
        y
    );


    ctx.closePath();
}


/* ======================================
   DOWNLOAD
   ====================================== */

downloadBtn.addEventListener(
    "click",
    function () {

        const link =
            document.createElement("a");


        link.download =
            "BIT-Catalyst-FrameInGoa-2026.png";


        link.href =
            canvas.toDataURL("image/png");


        link.click();
    }
);


/* ======================================
   SHARE TO X
   ====================================== */

shareBtn.addEventListener(
    "click",
    function () {

        const name =
            nameInput.value.trim();


        const xID =
            xInput.value.trim();


        const text =
            "I'm at Hacker House Goa 2026 with BIT Catalyst! 🌴🌊🔥 " +
            name +
            " | " +
            xID +
            " #FrameInGoa";


        const url =
            "https://twitter.com/intent/tweet?text=" +
            encodeURIComponent(text);


        window.open(
            url,
            "_blank"
        );
    }
);


/* ======================================
   RESET
   ====================================== */

resetBtn.addEventListener(
    "click",
    function () {

        uploadedImage =
            null;


        photoInput.value =
            "";


        nameInput.value =
            "";


        skillInput.value =
            "";


        xInput.value =
            "";


        posterWrap.style.display =
            "none";


        actions.style.display =
            "none";


        resetBtn.style.display =
            "none";


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);