document.head.innerHTML += `
    <link href="https://fonts.cdnfonts.com/css/bigshot-one" rel="stylesheet">
    <link href="https://fonts.cdnfonts.com/css/oranienbaum" rel="stylesheet">
    <link href="https://fonts.cdnfonts.com/css/zen-antique" rel="stylesheet">
    <link href="https://fonts.cdnfonts.com/css/playfair-display" rel="stylesheet">
    <link href="https://fonts.cdnfonts.com/css/dm-sans" rel="stylesheet">
    `

document.getElementsByTagName("header")[0].innerHTML = `
    <h1>OpenMic</h1>
    <nav>
        <a href="index.html">Accueil</a>
        <a href="podcasts.html">Épisodes</a>
        <a href="about.html">À propos</a>
        <a href="contact.html">Contact</a>
    </nav>
`

document.getElementsByTagName("footer")[0].innerHTML = `
    <p>${credits}</p>
`


function getPodcastFor(podcast, short) {
    return `
        <div class="card">
            <h3>${podcast.title}</h3>
            <p>${podcast.sujet}</p>
            <p>${short?(podcast.description.slice(0, 50) + "... <a href='podcasts.html'>Voir plus</a>"):podcast.description}</p>
            <audio controls>
                <source src="audio/${podcast.id}.mp3" type="audio/mpeg">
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

if (siteClosed) {
    console.log('check')
    document.body.innerHTML = `
    <div id="closed">
    <h1 class="icon">OpenMic</h1>
    <h2>Site fermé</h2>
    </div>
    <div id="floating-credits">${credits}</div>
    `
}



