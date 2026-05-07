/* ============================================================
   main.js  —  Scripts JavaScript du site Grand Hotel
   Programmation Web 2025-2026
   ============================================================ */

/* ---- 1. Initialisation au chargement du DOM ---- */
document.addEventListener('DOMContentLoaded', function () {

    /* Marquer le lien actif dans la navigation */
    marquerLienActif();

    /* Attacher les écouteurs d'événements sur les formulaires */
    var formConnexion = document.getElementById('form-connexion');
    if (formConnexion) {
        formConnexion.addEventListener('submit', validerConnexion);
    }

    var formInscription = document.getElementById('form-inscription');
    if (formInscription) {
        formInscription.addEventListener('submit', validerInscription);
    }

    var formReservation = document.getElementById('form-reservation');
    if (formReservation) {
        formReservation.addEventListener('submit', validerReservation);
    }

    /* Formulaire de contact simple */
    var formContact = document.getElementById('form-contact');
    if (formContact) {
        formContact.addEventListener('submit', validerContact);
    }
});

/* ---- 2. Lien actif dans la navigation ---- */
/* Compare le nom du fichier courant avec le href de chaque lien */
function marquerLienActif() {
    var pageCourante = window.location.pathname.split('/').pop() || 'index.html';
    var liensNav = document.querySelectorAll('nav ul li a');

    liensNav.forEach(function (lien) {
        if (lien.getAttribute('href') === pageCourante) {
            lien.classList.add('active');
        }
    });
}

/* ---- 3. Validation du formulaire de connexion ---- */
function validerConnexion(event) {
    event.preventDefault(); /* Empêche le rechargement de la page */

    var email    = document.getElementById('email-connexion');
    var motDePasse = document.getElementById('mdp-connexion');
    var estValide  = true;

    reinitialiserErreurs();

    /* Vérification de l'email */
    if (email.value.trim() === '') {
        afficherErreur('erreur-email-connexion', 'Veuillez entrer votre adresse email.');
        email.classList.add('invalide');
        estValide = false;
    } else if (!estEmailValide(email.value)) {
        afficherErreur('erreur-email-connexion', 'Format d\'email invalide (exemple : nom@domaine.com).');
        email.classList.add('invalide');
        estValide = false;
    }

    /* Vérification du mot de passe */
    if (motDePasse.value.trim() === '') {
        afficherErreur('erreur-mdp-connexion', 'Veuillez entrer votre mot de passe.');
        motDePasse.classList.add('invalide');
        estValide = false;
    } else if (motDePasse.value.length < 6) {
        afficherErreur('erreur-mdp-connexion', 'Le mot de passe doit contenir au moins 6 caractères.');
        motDePasse.classList.add('invalide');
        estValide = false;
    }

    if (estValide) {
        afficherSucces('succes-connexion', 'Connexion reussie ! Redirection en cours...');
        event.target.reset();
    }
}

/* ---- 4. Validation du formulaire d'inscription ---- */
function validerInscription(event) {
    event.preventDefault();

    var prenom       = document.getElementById('prenom-ins');
    var nom          = document.getElementById('nom-ins');
    var email        = document.getElementById('email-ins');
    var telephone    = document.getElementById('telephone-ins');
    var motDePasse   = document.getElementById('mdp-ins');
    var confirmerMdp = document.getElementById('confirmer-mdp-ins');
    var conditions   = document.getElementById('conditions-ins');
    var estValide    = true;

    reinitialiserErreurs();

    /* Vérification du prénom */
    if (prenom.value.trim().length < 2) {
        afficherErreur('erreur-prenom-ins', 'Le prénom doit contenir au moins 2 caractères.');
        prenom.classList.add('invalide');
        estValide = false;
    }

    /* Vérification du nom */
    if (nom.value.trim().length < 2) {
        afficherErreur('erreur-nom-ins', 'Le nom doit contenir au moins 2 caractères.');
        nom.classList.add('invalide');
        estValide = false;
    }

    /* Vérification de l'email */
    if (!estEmailValide(email.value)) {
        afficherErreur('erreur-email-ins', 'Veuillez entrer une adresse email valide.');
        email.classList.add('invalide');
        estValide = false;
    }

    /* Vérification du téléphone (optionnel, mais validé si rempli) */
    if (telephone.value.trim() !== '' && !estTelephoneValide(telephone.value)) {
        afficherErreur('erreur-telephone-ins', 'Format de téléphone invalide (chiffres et espaces uniquement).');
        telephone.classList.add('invalide');
        estValide = false;
    }

    /* Vérification du mot de passe */
    if (motDePasse.value.length < 6) {
        afficherErreur('erreur-mdp-ins', 'Le mot de passe doit contenir au moins 6 caractères.');
        motDePasse.classList.add('invalide');
        estValide = false;
    }

    /* Vérification de la confirmation du mot de passe */
    if (confirmerMdp.value !== motDePasse.value) {
        afficherErreur('erreur-confirmer-mdp-ins', 'Les mots de passe ne correspondent pas.');
        confirmerMdp.classList.add('invalide');
        estValide = false;
    }

    /* Vérification de l'acceptation des conditions */
    if (!conditions.checked) {
        afficherErreur('erreur-conditions-ins', 'Vous devez accepter les conditions d\'utilisation.');
        estValide = false;
    }

    if (estValide) {
        afficherSucces('succes-inscription', 'Compte cree avec succes ! Vous pouvez maintenant vous connecter.');
        event.target.reset();
    }
}

/* ---- 5. Validation du formulaire de réservation ---- */
function validerReservation(event) {
    event.preventDefault();

    var prenom  = document.getElementById('prenom-resa');
    var nom     = document.getElementById('nom-resa');
    var email   = document.getElementById('email-resa');
    var arrivee = document.getElementById('arrivee-resa');
    var depart  = document.getElementById('depart-resa');
    var chambre = document.getElementById('chambre-resa');
    var estValide = true;

    /* Date d'aujourd'hui (sans heure) pour la comparaison */
    var aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);

    reinitialiserErreurs();

    if (prenom.value.trim().length < 2) {
        afficherErreur('erreur-prenom-resa', 'Veuillez entrer un prénom valide.');
        prenom.classList.add('invalide');
        estValide = false;
    }

    if (nom.value.trim().length < 2) {
        afficherErreur('erreur-nom-resa', 'Veuillez entrer un nom valide.');
        nom.classList.add('invalide');
        estValide = false;
    }

    if (!estEmailValide(email.value)) {
        afficherErreur('erreur-email-resa', 'Veuillez entrer une adresse email valide.');
        email.classList.add('invalide');
        estValide = false;
    }

    /* La date d'arrivée ne peut pas être dans le passé */
    if (arrivee.value === '') {
        afficherErreur('erreur-arrivee-resa', 'Veuillez sélectionner une date d\'arrivée.');
        arrivee.classList.add('invalide');
        estValide = false;
    } else if (new Date(arrivee.value) < aujourdhui) {
        afficherErreur('erreur-arrivee-resa', 'La date d\'arrivée ne peut pas être dans le passé.');
        arrivee.classList.add('invalide');
        estValide = false;
    }

    /* La date de départ doit être après l'arrivée */
    if (depart.value === '') {
        afficherErreur('erreur-depart-resa', 'Veuillez sélectionner une date de départ.');
        depart.classList.add('invalide');
        estValide = false;
    } else if (new Date(depart.value) <= new Date(arrivee.value)) {
        afficherErreur('erreur-depart-resa', 'La date de départ doit être postérieure à la date d\'arrivée.');
        depart.classList.add('invalide');
        estValide = false;
    }

    if (chambre.value === '') {
        afficherErreur('erreur-chambre-resa', 'Veuillez sélectionner un type de chambre.');
        chambre.classList.add('invalide');
        estValide = false;
    }

    if (estValide) {
        /* Calcul du nombre de nuits */
        var nuits = Math.round(
            (new Date(depart.value) - new Date(arrivee.value)) / (1000 * 60 * 60 * 24)
        );
        afficherSucces(
            'succes-reservation',
            'Reservation confirmee pour ' + nuits + ' nuit(s) ! Nous vous contacterons par email sous 24h.'
        );
        event.target.reset();
    }
}

/* ---- 6. Validation du formulaire de contact ---- */
function validerContact(event) {
    event.preventDefault();

    var prenom  = document.getElementById('prenom-contact');
    var nom     = document.getElementById('nom-contact');
    var email   = document.getElementById('email-contact');
    var message = document.getElementById('message-contact');
    var estValide = true;

    /* Verifications minimales */
    if (prenom.value.trim().length < 2) {
        prenom.classList.add('invalide');
        estValide = false;
    }
    if (nom.value.trim().length < 2) {
        nom.classList.add('invalide');
        estValide = false;
    }
    if (!estEmailValide(email.value)) {
        email.classList.add('invalide');
        estValide = false;
    }
    if (message.value.trim().length < 10) {
        message.classList.add('invalide');
        estValide = false;
    }

    if (estValide) {
        afficherSucces('succes-contact', 'Message envoye ! Nous vous repondrons dans les plus brefs delais.');
        event.target.reset();
    }
}

/* ---- 7. Fonctions utilitaires ---- */

/* Réinitialise tous les messages d'erreur et les styles invalides */
function reinitialiserErreurs() {
    document.querySelectorAll('.erreur').forEach(function (el) {
        el.textContent = '';
    });
    document.querySelectorAll('.invalide').forEach(function (el) {
        el.classList.remove('invalide');
    });
}

/* Vérifie le format d'une adresse email avec une expression régulière */
function estEmailValide(email) {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
}

/* Vérifie le format d'un numéro de téléphone */
function estTelephoneValide(telephone) {
    var regex = /^[\d\s\+\-\(\)]{8,15}$/;
    return regex.test(telephone.trim());
}

/* Affiche un message d'erreur sous un champ */
function afficherErreur(idElement, message) {
    var element = document.getElementById(idElement);
    if (element) {
        element.textContent = message;
    }
}

/* Affiche un message de succès et le cache après 5 secondes */
function afficherSucces(idElement, message) {
    var element = document.getElementById(idElement);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        setTimeout(function () {
            element.style.display = 'none';
        }, 5000);
    }
}
