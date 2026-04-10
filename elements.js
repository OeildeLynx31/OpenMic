document.getElementsByTagName("header")[0].innerHTML = `
    <h1>Podcast Lycéen</h1>
    <nav>
        <a href="index.html">Accueil</a>
        <a href="#episodes">Épisodes</a>
        <a href="about.html">À propos</a>
        <a href="#contact">Contact</a>
    </nav>
`

document.getElementsByTagName("footer")[0].innerHTML = `
    <p>© 2026 Podcast Lycéen</p>
`

if (document.getElementById("podcasts")) {
    document.getElementById("podcasts").innerHTML += `
        <div class="episodes-grid">
        </div>
        <br>
        <a class="more" href="podcasts.html">Voir tous nos podcasts</a>
    `
    podcasts.forEach(podcast => {
        document.getElementsByClassName("episodes-grid")[0].innerHTML += `
            <div class="card">
                <h3>${podcast.title}</h3>
                <p>${podcast.description}</p>
                <audio controls>
                    <source src="${podcast.id}.mp3" type="audio/mpeg">
                </audio>
                <p class="tags">${podcast.tags}</p>
            </div>
        `
    });
}

if (document.getElementsByClassName("team-grid")) {
    eleves.forEach(eleve => {
        document.getElementsByClassName("team-grid")[0].innerHTML += `
        <div class="team-card">
            <div class="avatar" style="background:linear-gradient(${eleve.couleur})">${eleve.nom[0]}</div>
            <h4>${eleve.nom}</h4>
            <p>${eleve.boulo}</p>
        </div>
        `
    })
    profs.forEach(prof => {
        document.getElementsByClassName("team-grid")[1].innerHTML += `
        <div class="team-card">
            <h4>${prof.nom}</h4>
            <p>Professeur de ${prof.matiere}</p>
        </div>
        `
    })
}



