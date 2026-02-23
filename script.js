var statesAPI = [
    {
        shteti: "Kosova",
        kryeqyteti: "Prishtina",
        popullsia: "1.8 milion",
        siperfaqja: "10,887 km²",
        kufizohet_me: ["Serbia", "Maqedonia e Veriut", "Shqipëria", "Mali i Zi"],
        detaj_interesant: "Kosova ka popullsine me te re ne Europe, me nje moshe mesatare prej 30 vjet.",
        flamuri: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Flag_of_Kosovo.svg/2560px-Flag_of_Kosovo.svg.png",
        link: "https://en.wikipedia.org/wiki/Kosovo"
    },
    {
        shteti: "Shqipëria",
        kryeqyteti: "Tirana",
        popullsia: "2.8 milion",
        siperfaqja: "28,748 km²",
        kufizohet_me: ["Mali i Zi", "Kosova", "Maqedonia e Veriut", "Greqia"],
        detaj_interesant: "Shqipëria ka një bregdet të bukur me plazhe të mrekullueshme dhe është e njohur për mikpritjen e saj.",
        flamuri: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Flag_of_Albania.svg/2560px-Flag_of_Albania.svg.png",
        link: "https://en.wikipedia.org/wiki/Albania"
    },
    {
        shteti: "Italia",
        kryeqyteti: "Roma",
        popullsia: "60 milion",
        siperfaqja: "301,340 km²",
        kufizohet_me: ["Francë", "Zvicër", "Austri", "Slloveni"],
        detaj_interesant: "Italia është e njohur për artin, kulturën dhe historinë e saj të pasur, duke përfshirë qytete si Roma, Venecia dhe Firence.",
        flamuri: "https://upload.wikimedia.org/wikipedia/en/thumb/0/03/Flag_of_Italy.svg/2560px-Flag_of_Italy.svg.png",
        link: "https://en.wikipedia.org/wiki/Italy"
    }
]


var loadBtn = document.getElementById("loadBtn");
var countriesDiv = document.getElementById("countries");

loadBtn.addEventListener("click", () => {
    countriesDiv.innerHTML = "";

    statesAPI.forEach(country => {
        var div = document.createElement("div");

        div.className = "country";

        div.innerHTML = `
            <img src="${country.flamuri}" alt="Flamuri i ${country.shteti}">
            <div class="country-info">
                <h2>${country.shteti}</h2>
                <p><strong>Kryeqyteti:</strong> ${country.kryeqyteti}</p>
                <p><strong>Popullsia:</strong> ${country.popullsia}</p>
                <p><strong>Siperfaqja:</strong> ${country.siperfaqja}</p>
                <p><strong>Kufizohet me:</strong> ${country.kufizohet_me.join(", ")}</p>
                <p><strong>Detaj interesant:</strong> ${country.detaj_interesant}</p>
                <p><a href="${country.link}" target="_blank">Më shumë info</a></p>
            </div>
        `;

        countriesDiv.appendChild(div);
    });
});