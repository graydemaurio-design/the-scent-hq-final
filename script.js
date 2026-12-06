document.getElementById("fragranceForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let category = document.getElementById("category").value;
    let occasion = document.getElementById("occasion").value;
    let scent = document.getElementById("scent").value;

    let recommendation = "";

    if (category === "men") {
        if (scent === "sweet") {
            recommendation = "Versace Eros";
        } else if (scent === "woody" || occasion === "date") {
            recommendation = "Valentino Uomo Born in Roma";
        } else {
            recommendation = "Dior Sauvage";
        }
    } else if (category === "women") {
        if (scent === "sweet" || occasion === "date") {
            recommendation = "Valentino Donna Born in Roma";
        } else if (scent === "fresh") {
            recommendation = "Chanel Chance Eau Tendre";
        } else {
            recommendation = "Yves Saint Laurent Libre";
        }
    } else {
        if (scent === "sweet" || occasion === "formal") {
            recommendation = "Baccarat Rouge 540";
        } else if (scent === "woody") {
            recommendation = "Tom Ford Oud Wood";
        } else {
            recommendation = "Le Labo Santal 33";
        }
    }

    document.getElementById("result").textContent =
        "Your recommended fragrance is: " + recommendation;

});
