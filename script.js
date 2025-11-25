const iconContainer = document.querySelector('.skills .tech-skills .iconContainer');
const projectContainer = document.querySelector('.projects .cards');
const ringProgresses = iconContainer.querySelectorAll('.progress-container .circle-progress .circle-progress-main');
const progresses = [{name : 'html', color : '#FC490B', percent : 70},
                    {name : 'css', color : '#2196F3', percent : 75},
                    {name : 'js', color : '#FFDF00', percent : 40},
                    {name : 'java', color : '#DC8D2F', percent : 80},
                    {name : 'python', color : '#FFDF5A', percent : 40},
                    {name : 'cs', color : '#B14796', percent : 50},
                    {name : 'arduino', color : '#19979C', percent : 80},
                    {name : 'unity', color : '#808080', percent : 40}];

const projects = [{name : 'Dictionary', desc : 'Instant meanings at your fingertips', link : 'https://www.github.com/Sutirtha9/dictionary', image : './assets/images/dictionary.png'},
                    {name : 'Dino Game', desc : 'Jump, dodge, survive — break your record', link : 'https://www.github.com/Sutirtha9/dino-game', image : './assets/images/dino.png'},
                    {name : 'Password Validator', desc : 'Stronger passwords, smarter security', link : 'https://www.github.com/Sutirtha9/password-validator', image : './assets/images/password-validator.png'},
                    {name : 'Tic-Tac-Toe', desc : 'Classic battles, clean design', link : 'https://www.github.com/Sutirtha9/tictactoe', image : './assets/images/tictactoe.png'},
                    {name : 'QR Code Generator', desc : 'Create sleek QR codes in a tap', link : 'https://www.github.com/Sutirtha9/qr-code-generator', image : './assets/images/qr-code-generator.png'},
                    {name : 'Temperature Converter', desc : 'Fast, accurate temperature swaps', link : 'https://www.github.com/Sutirtha9/temp-converter', image : './assets/images/temp-converter.png'}];

projects.forEach(e =>
{
    projectContainer.innerHTML += `<div class="card show" style="background-image: url('${e.image}')"><h1 id="name">${e.name}</h1><h2 id="desc">${e.desc}</h2><a href="${e.link}">View Code</a></div>`;
});

progresses.forEach(e =>
{
    const radius = 6;
    const circumference = 2 * Math.PI * radius;

    iconContainer.innerHTML += `
        <div class="progress-container" data-percent="${e.percent}">
            <svg class="circle-progress">
                <circle class="circle-progress-bg"/>
                <circle 
                    class="circle-progress-main"
                    style="stroke: ${e.color};
                           stroke-dasharray: ${circumference}rem;
                           stroke-dashoffset: ${circumference}rem;"
                />
            </svg>
            <div class="progress-value">
                <img src="./assets/icons/${e.name}.png" alt="${e.name}">
            </div>
        </div>`;
});

const ringObserver = new IntersectionObserver((entries) =>
{
    entries.forEach(entry =>
    {
        const el = entry.target;
        const percent = el.dataset.percent;
        const circle = el.querySelector(".circle-progress-main");

        const radius = 6;
        const circumference = 2 * Math.PI * radius;

        if(entry.isIntersecting)
        {
            const offset = circumference - (percent / 100) * circumference;
            circle.style.transition = "stroke-dashoffset 1.4s ease";
            circle.style.strokeDashoffset = `${offset}rem`;
        }
        else
        {
            // reset so it re-animates when entering again
            circle.style.transition = "none";
            circle.style.strokeDashoffset = `${circumference}rem`;
        }
    });
}, { threshold: 0.4 }); // 40% visible

document.querySelectorAll(".progress-container").forEach(el => ringObserver.observe(el));

