document.addEventListener('DOMContentLoaded', () => {
    const linksContainer = document.getElementById('links-container');
    const toggleAdminBtn = document.getElementById('toggle-admin-btn');
    const adminForm = document.getElementById('admin-form');
    const addBtn = document.getElementById('add-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const titleInput = document.getElementById('link-title');
    const urlInput = document.getElementById('link-url');

    // Initial Data (if empty)
    const defaultLinks = [
        { id: 1, title: 'Meu Instagram', url: 'https://instagram.com' },
        { id: 2, title: 'Portfólio Profissional', url: 'https://github.com' },
        { id: 3, title: 'Entre em contato', url: 'mailto:email@exemplo.com' }
    ];

    // Load links from localStorage
    let links = JSON.parse(localStorage.getItem('myLinks')) || defaultLinks;

    function saveLinks() {
        localStorage.setItem('myLinks', JSON.stringify(links));
    }

    function renderLinks() {
        linksContainer.innerHTML = '';
        
        links.forEach(link => {
            const linkCard = document.createElement('div');
            linkCard.style.position = 'relative'; // Container for positioning delete button
            
            // Create the main link element
            const anchor = document.createElement('a');
            anchor.href = link.url;
            anchor.target = '_blank';
            anchor.className = 'link-card';
            anchor.textContent = link.title;
            
            // Create delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
            deleteBtn.onclick = (e) => {
                e.preventDefault(); // Prevent link click
                e.stopPropagation();
                deleteLink(link.id);
            };

            // Append delete button to anchor so it appears inside the card
            anchor.appendChild(deleteBtn);
            
            linksContainer.appendChild(anchor);
        });
    }

    function addLink() {
        const title = titleInput.value.trim();
        let url = urlInput.value.trim();

        if (!title || !url) {
            alert('Por favor, preencha o título e a URL.');
            return;
        }

        // Basic URL validation/fix
        if (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('mailto:')) {
            url = 'https://' + url;
        }

        const newLink = {
            id: Date.now(),
            title: title,
            url: url
        };

        links.push(newLink);
        saveLinks();
        renderLinks();
        
        // Reset form
        titleInput.value = '';
        urlInput.value = '';
        adminForm.classList.add('hidden');
        toggleAdminBtn.style.display = 'flex';
    }

    function deleteLink(id) {
        if(confirm('Tem certeza que deseja remover este link?')) {
            links = links.filter(link => link.id !== id);
            saveLinks();
            renderLinks();
        }
    }

    // Event Listeners
    toggleAdminBtn.addEventListener('click', () => {
        adminForm.classList.remove('hidden');
        toggleAdminBtn.style.display = 'none';
        titleInput.focus();
    });

    cancelBtn.addEventListener('click', () => {
        adminForm.classList.add('hidden');
        toggleAdminBtn.style.display = 'flex';
    });

    addBtn.addEventListener('click', addLink);

    // Initial Render
    renderLinks();
});
