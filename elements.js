document.getElementsByTagName("header")[0].innerHTML = `
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bigshot+One&family=Oranienbaum&family=Zen+Antique+Soft&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&amp;family=DM+Sans:wght@300;400;500&amp;display=swap" rel="stylesheet">

    <h1>OpenMic</h1>
    <nav>
        <a href="index.html">Accueil</a>
        <a href="podcasts.html">Épisodes</a>
        <a href="about.html">À propos</a>
        <a href="contact.html">Contact</a>
    </nav>
`

document.getElementsByTagName("footer")[0].innerHTML = `
    <p>© 2026 OpenMic - Podcast Lycéen</p>
`


function getPodcastFor(podcast, short) {
    return `
        <div class="card">
            <h3>${podcast.title}</h3>
            <p>${podcast.sujet}</p>
            <p>${short?(podcast.description.slice(0, 50) + "... <a href='podcasts.html'>Voir plus</a>"):podcast.description}</p>
            <audio controls>
                <source src="${podcast.id}.mp3" type="audio/mpeg">
            </audio>
            <p>avec <a href="about.html">${podcast.prof}</a>, professeur de ${podcast.matiere}.</p>
            <p class="tags">${podcast.tags}</p>
        </div>
    `
}


if (document.getElementById("podcasts")) {
    document.getElementById("podcasts").innerHTML += `
        <div class="episodes-grid">
        </div>
        <br>
        <a class="more" href="podcasts.html">Voir tous nos podcasts</a>
    `
    podcasts.slice(0, 3).forEach(podcast => {
        document.getElementsByClassName("episodes-grid")[0].innerHTML += getPodcastFor(podcast, true)
    });
}

if (document.getElementById("podcasts-list")) {
    document.getElementById("podcasts-list").innerHTML += `
        <div class="episodes-grid">
        </div>
        <br>
        <hr>
        <p>Et c'est tout ! Mais c'est déjà bien</p>
    `
    podcasts.forEach(podcast => {
        document.getElementsByClassName("episodes-grid")[0].innerHTML += getPodcastFor(podcast, false)
    });
}

if (document.getElementsByClassName("team-grid")[0]) {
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



