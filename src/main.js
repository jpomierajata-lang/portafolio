import { createProjectModal } from './components/project-modal.js';
import { renderProjects } from './components/project-list.js';
import { projects } from './data/projects.js';
import { initializeContactForm } from './features/contact-form.js';
import { initializeNavigation } from './features/navigation.js';
import { initializeRevealAnimations } from './features/reveal.js';

document.documentElement.classList.replace('no-js', 'js');

const projectGrid = document.querySelector('[data-project-grid]');
const projectModal = createProjectModal(document.querySelector('[data-project-modal]'));

renderProjects(projectGrid, projects);
projectGrid?.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest('[data-project-index]');
    if (!(trigger instanceof HTMLButtonElement)) return;
    const project = projects[Number(trigger.dataset.projectIndex)];
    if (project) projectModal?.open(project, trigger);
});

initializeNavigation();
initializeContactForm();
initializeRevealAnimations();
