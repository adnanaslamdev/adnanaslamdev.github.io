/*=============== CONTACT FORM (opens a pre-filled email draft, no backend) ===============*/
const CONTACT_EMAIL = 'contactadnanaslam@proton.me'

const contactForm = document.getElementById('contact-form'),
    contactMessage = document.getElementById('contact-message')

const sendEmail = (e) => {
    e.preventDefault()

    const data = new FormData(contactForm)
    const name = data.get('user_name').trim(),
        email = data.get('user_email').trim(),
        type = data.get('project_type'),
        message = data.get('user_message').trim()

    const subject = `Project inquiry: ${type} (${name})`
    const body = `Hi Adnan,\n\n${message}\n\n---\nName: ${name}\nEmail: ${email}\nProject type: ${type}`

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    contactMessage.textContent = 'Opening your email app with a draft. If nothing opens, email me directly at ' + CONTACT_EMAIL
}
contactForm.addEventListener('submit', sendEmail)

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up')
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
    window.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
        : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)


/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
    const scrollDown = window.scrollY

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector('.nav__list a[href="#' + sectionId + '"]')

        if (!sectionsClass) return

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('active-link')
        } else {
            sectionsClass.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)


/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
    // reset: true
})

sr.reveal('.perfil, .contact__form, .contact__links')
sr.reveal('.info', { origin: 'left', delay: 800 })
sr.reveal('.skills', { origin: 'left', delay: 1000 })
sr.reveal('.reach', { origin: 'right', delay: 1200 })
sr.reveal('.projects__card, .services__card, .experience__card, .about__card', { interval: 100 })
