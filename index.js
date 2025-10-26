// Homepage Content
fetch('data.json')
  .then(response => response.json())
  .then(data => {
    // Access the homepage content
    const content = data.homepage[0];
    const container = document.getElementById('homepage-content');
    container.innerHTML = `
      <div class="homepage-text text-center text-white d-flex flex-column justify-content-center align-items-center">
        <h1 class="homepage-title">${content.title}</h1>
        <h2 class="homepage-subtitle">${content.subtitle}</h2>
        <p class="homepage-desc">${content.description}</p>
      </div>
      <img src="${content.image}" alt="${content.title}" class="homepage-bg">
    `;
  })
  .catch(error => console.error('Found Error', error));



// Contact Page Content
fetch('data.json')
  .then(response => response.json())
  .then(data => {
    // Getting all the contact page items
    const contactItems = data.contactpage;
    const container = document.getElementById('contact-content');
    const backgroundImg = document.getElementById('contact-bg');
    const footer = document.getElementById('contact-footer');

    // Getting the background and footer objects
    const bgItem = contactItems.find(item => item.background);
    const footerItem = contactItems.find(item => item.footer);

    // Applying background and footer if found
    if (bgItem) backgroundImg.src = bgItem.background;
    if (footerItem) footer.textContent = footerItem.footer;

    // Create contact cards (while ignoring background and footer items)
    const filteredItems = contactItems.filter(item => item.icon);

    let html = '<div class="row justify-content-center text-center g-4">';
    filteredItems.forEach(item => {
      html += `
        <div class="col-md-5 contact-block p-4 rounded shadow">
          <i class="bi ${item.icon} display-6 mb-3"></i>
          <h4>${item.title}</h4>
          ${item.details.map(line => `<p>${line}</p>`).join('')}
        </div>
      `;
    });
    html += '</div>';

    container.innerHTML = html;
  })
  .catch(error => console.error('Found Error', error));



  // Meet the Team Content
fetch("data.json")
  .then(response => response.json())
  .then(data => {
    const team = data.mtteampage;
    const teamContainer = document.getElementById("team-content");

    let html = `
    `;

    // Looping through each team member
    team.forEach(member => {
      html += `
        <div class="col-12 col-md-6 col-lg-4 text-center">
          <img src="${member.image}" alt="${member.name}" class="rounded-circle mb-3" width="160" height="160">
          <h4>${member.name}</h4>
          <h6 class="text-primary">${member.title}</h6>
          <p class="mx-auto" style="max-width: 400px;">${member.description}</p>
        </div>
      `;
    });

    html += `</div></div>`;
    teamContainer.innerHTML = html;
  })
  .catch(error => console.error('Found Error', error));


// ABOUT PAGE CONTENT
fetch('data.json')
  .then(response => response.json())
  .then(data => {
    const aboutContent = data.about[0];
    const container = document.getElementById('aboutpage-content');

    if (!container) return; // stop if not on about.html

    container.innerHTML = `
      <div class="homepage-text text-center text-white d-flex flex-column justify-content-center align-items-center">
        <h1 class="homepage-title">${aboutContent.title}</h1>
        <h2 class="homepage-subtitle">${aboutContent.subtitle}</h2>
        <p class="homepage-desc">${aboutContent.description}</p>
      </div>
    `;
  })
  .catch(error => console.error('Found Error', error));





/* global bootstrap: false */
(() => {
  'use strict'
  const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  tooltipTriggerList.forEach(tooltipTriggerEl => {
    new bootstrap.Tooltip(tooltipTriggerEl)
  })
})()
