/* ============================================================ */
/* LANGUAGE                                                     */
/* ============================================================ */

function setLanguage(language) {

    if (
        typeof translations === "undefined"
    ) {
        return;
    }


    if (!translations[language]) {
        language = "en";
    }


    localStorage.setItem(
        "language",
        language
    );


    const elements =
        document.querySelectorAll(
            "[data-i18n]"
        );


    elements.forEach(element => {

        const key =
            element.dataset.i18n;


        const translation =
            translations[language][key];


        if (translation) {

            element.textContent =
                translation;

        }

    });


    const currentLanguage =
        document.getElementById(
            "current-language"
        );


    if (
        currentLanguage &&
        languageLabels[language]
    ) {

        currentLanguage.textContent =
            languageLabels[language];

    }


    document.documentElement.lang =
        language;

}


/* ============================================================ */
/* LANGUAGE BUTTONS                                             */
/* ============================================================ */

const languageButtons =
    document.querySelectorAll(
        "[data-lang]"
    );


languageButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            setLanguage(
                button.dataset.lang
            );

        }
    );

});


/* ============================================================ */
/* INITIAL LANGUAGE                                             */
/* ============================================================ */

const savedLanguage =
    localStorage.getItem(
        "language"
    );

/* ============================================================ */
/* PERSONAL ACCESS                                              */
/* ============================================================ */

const personalItem =
    document.querySelector(".menu-item.locked");


if (personalItem) {

    personalItem.addEventListener(
        "click",
        () => {

            const code =
                prompt("Enter the access code");


            if (code === "aurore42") {

                window.location.href =
                    "/personal/";

            } else if (code !== null) {

                alert("Incorrect code.");

            }

        }
    );

}


setLanguage(
    savedLanguage || "en"
);
