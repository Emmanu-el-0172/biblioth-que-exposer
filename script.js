
let total 
const boutonTheme = document.getElementById("btn-theme")
boutonTheme.addEventListener("click", function(){
    document.body.classList.toggle("sombre")
})

const stockExposer = [
    {
        titre : "L'impacte de l'IA en Afrique",
        auteur : " Groupe Assemian",
        fichier: "pdf/Eco.pdf"
    },
    {
        titre : "L'impacte de l'IA en Afrique",
        auteur : " Groupe kouadio",
        fichier: "pdf/Eco.pdf"
    },
    {
        titre : "L'impacte de l'IA en Afrique",
        auteur : " Groupe kobi",
        fichier: "pdf/Eco.pdf"
    },
    {
        titre : "L'impacte de l'IA en Afrique",
        auteur : " Groupe grace",
        fichier: "pdf/Eco.pdf"
    },
    {
        titre : "L'impacte de l'IA en Afrique",
        auteur : " Groupe Naomi",
        fichier: "pdf/Eco.pdf"
    },
    {
        titre : "L'impacte de l'IA en Afrique",
        auteur : " Groupe steve",
        fichier: "pdf/Eco.pdf"
    },
    {
        titre : "L'impacte de l'IA en Afrique",
        auteur : " Groupe christelle",
        fichier: "pdf/Eco.pdf"
    },
    {
        titre : "L'impacte de l'IA en Afrique",
        auteur : " Groupe seka",
        fichier: "pdf/Eco.pdf"
    },   
]

const listExposer = document.getElementById("affExpo")

 stockExposer.forEach(doc =>{
    listExposer.innerHTML += `
        <div class="doc-card">
            <h3>${doc.titre}</h3>
            <div class="doc-auteur" style="color: #000;">
                <p>${doc.auteur}</p>
            </div>

            <div>
                <a href="${doc.fichier}" target="_blanc" class="btn-open">Ouvrir</a>
                <a href="${doc.fichier}" download class="btn-download">Télécharger</a>
                <a href=""></a>
            </div>

        </div>
    `
 });

 const boutonDownload = document.querySelectorAll(".btn-download")
 boutonDownload.forEach(bouton => {
    bouton.addEventListener("click", function(){
        alert("ce document sera téléchargé faisez en bonne usage, le bute n'est pas de faire du plagiat mais de  l'utiliser consciemment pour votre exposé")
     });
 });
 