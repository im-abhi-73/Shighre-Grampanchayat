// Function to fetch and inject HTML content
function includeHTML() {
  const elements = document.querySelectorAll('[data-include-html]');

  elements.forEach(element => {
    const file = element.getAttribute('data-include-html');
    if (file) {
      // Use the Fetch API to load the HTML fragment
      fetch(file)
        .then(response => {
          if (response.ok) {
            return response.text();
          }
          // Handle file not found or other errors
          throw new Error(`Could not fetch file: ${file} (Status: ${response.status})`);
        })
        .then(html => {
          // Inject the fetched HTML content into the element
          element.innerHTML = html;
          
          // --- Special logic for active links (optional but recommended) ---
          if (element.id === 'header-placeholder') {
             // Find the current page URL path (e.g., /index.html or /members.html)
             const currentPath = window.location.pathname.split('/').pop();
             
             // Remove 'active' class from all links first
             const navLinks = element.querySelectorAll('.nav-link');
             navLinks.forEach(link => link.classList.remove('active'));
             
             // Set 'active' class on the link that matches the current page
             if (currentPath === '' || currentPath === 'index.html') {
                 // For the homepage
                 const homeLink = element.querySelector('a[href="./"]');
                 if (homeLink) homeLink.classList.add('active');
             } else {
                 // For other pages, look for an exact match
                 const activeLink = element.querySelector(`a[href="./${currentPath}"]`);
                 if (activeLink) activeLink.classList.add('active');
             }
          }
          // --- End special logic ---
        })
        .catch(error => {
          console.error(`Error including HTML fragment (${file}):`, error);
          // Show a message if the inclusion fails
          element.innerHTML = `<p style="color: red;">Error loading ${file}</p>`;
        });
    }
  });
}

// Run the function when the page loads
document.addEventListener('DOMContentLoaded', includeHTML);