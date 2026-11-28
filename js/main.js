const sections = {
    profile: document.getElementById('profile-section'),
    system: document.getElementById('system-section'),
    internship: document.getElementById('internship-section')
  };
  const projectView = document.getElementById('project-view');
  const projectGrid = document.getElementById('project-grid');

  function openSection(name){
    Object.values(sections).forEach(s => s.classList.remove('show'));
    projectView.classList.remove('show');

    const gallery = document.getElementById('feed-gallery');

    if(name === 'profile'){
      if(gallery) gallery.style.display = 'none';
      sections.profile.classList.add('show');
      setTimeout(() => sections.profile.scrollIntoView({behavior:'smooth', block:'start'}), 30);
      return;
    }

    if(name === 'project'){
      if(gallery) gallery.style.display = 'none';
      projectView.classList.add('show');
      setTimeout(() => projectView.scrollIntoView({behavior:'smooth', block:'start'}), 30);
      return;
    }

    if(name === 'system'){
      if(gallery) gallery.style.display = 'none';
      sections.system.classList.add('show');
      setTimeout(() => sections.system.scrollIntoView({behavior:'smooth', block:'start'}), 30);
      return;
    }

    if(name === 'internship'){
      if(gallery) gallery.style.display = 'none';
      sections.internship.classList.add('show');
      setTimeout(() => sections.internship.scrollIntoView({behavior:'smooth', block:'start'}), 30);
      return;
    }

    if(gallery) gallery.style.display = 'grid';
    const target = sections[name];
    if(!target) return;
    target.classList.add('show');
    setTimeout(() => target.scrollIntoView({behavior:'smooth', block:'start'}), 30);
  }


  document.querySelectorAll('[data-open]').forEach(el => {
    el.addEventListener('click', () => openSection(el.dataset.open));
  });

  let hireEmail = 'jiae0604@naver.com';
  async function copyHireEmail(){
    if(navigator.clipboard && window.isSecureContext){
      await navigator.clipboard.writeText(hireEmail);
      return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = hireEmail;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    textarea.remove();
    if(!copied) throw new Error('copy failed');
  }
  document.querySelectorAll('[data-copy-email]').forEach(el => {
    el.addEventListener('click', async () => {
      const originalText = el.textContent;
      try{
        await copyHireEmail();
        el.textContent = '이메일 복사 완료';
      }catch(error){
        window.location.href = 'mailto:' + hireEmail;
      }
      window.setTimeout(() => { el.textContent = originalText; }, 1800);
    });
  });

  document.querySelectorAll('[data-tab-open]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-tab-open]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      openSection(tab.dataset.tabOpen);
    });
  });

  document.querySelectorAll('[data-target="top"]').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('[data-tab-open]').forEach(t => t.classList.remove('active'));
      const profileTab = document.querySelector('[data-tab-open="profile"]');
      if(profileTab) profileTab.classList.add('active');
      openSection('profile');
      window.scrollTo({top:0, behavior:'smooth'});
    });
  });

  const panel = document.getElementById('contact-panel');
  document.querySelectorAll('[data-contact]').forEach(el => {
    el.addEventListener('click', () => panel.classList.toggle('open'));
  });

  document.addEventListener('click', (e) => {
    const clickedContact = e.target.closest('[data-contact]') || e.target.closest('#contact-panel');
    if(!clickedContact) panel.classList.remove('open');
  });

  // Initial screen: PROFILE
  document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('feed-gallery');
    if(gallery) gallery.style.display = 'none';

    Object.values(sections).forEach(s => s.classList.remove('show'));
    projectView.classList.remove('show');
    sections.profile.classList.add('show');

    document.querySelectorAll('[data-tab-open]').forEach(t => t.classList.remove('active'));
    const profileTab = document.querySelector('[data-tab-open="profile"]');
    if(profileTab) profileTab.classList.add('active');
  });


  document.addEventListener('DOMContentLoaded', () => {
    const imageModal = document.getElementById('image-modal');
    const imageModalImg = document.getElementById('image-modal-img');
    const imageModalClose = document.getElementById('image-modal-close');

    if(!imageModal || !imageModalImg || !imageModalClose) return;

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.image-zoom');
      if(!btn) return;
      const src = btn.dataset.imageSrc || btn.querySelector('img')?.src;
      if(!src) return;
      imageModalImg.src = src;
      imageModal.classList.add('open');
      imageModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });

    function closeImageModal(){
      imageModal.classList.remove('open');
      imageModal.setAttribute('aria-hidden', 'true');
      imageModalImg.src = '';
      document.body.style.overflow = '';
    }

    imageModalClose.addEventListener('click', closeImageModal);

    imageModal.addEventListener('click', (e) => {
      if(e.target === imageModal) closeImageModal();
    });

    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape' && imageModal.classList.contains('open')){
        closeImageModal();
      }
    });
  });


  document.querySelectorAll('[data-placeholder-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.placeholderAction;
      const message = type === 'resume'
        ? '이력서 PDF 파일을 연결하면 이 버튼에서 바로 다운로드할 수 있습니다.'
        : '신앙 에세이 링크를 연결하면 이 버튼에서 바로 열 수 있습니다.';
      alert(message);
    });
  });


/* Profile, resume, internship summary, and contact details live in data/portfolio.json. */
function escapeHTML(value){
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[character]);
}

function renderResumeBlock(title, icon, items, type, datePosition){
  const rows = (items || []).map(item => {
    const classes = ['resume-item'];
    if(type === 'education') classes.push('education-item');
    if(type === 'award') classes.push('award-item');
    if(datePosition === 'side' || item.datePosition === 'side') classes.push('resume-item-date-side');
    return `<div class="${classes.join(' ')}">
      <div class="resume-item-heading">
        <div class="resume-main">${escapeHTML(item.title)}</div>
        ${item.date ? `<div class="resume-date">${escapeHTML(item.date)}</div>` : ''}
      </div>
      ${item.detail || item.gpa ? `<div class="resume-item-meta">
        ${item.detail ? `<div class="resume-detail">${escapeHTML(item.detail)}</div>` : ''}
        ${item.gpa ? `<div class="resume-gpa">${escapeHTML(item.gpa)}</div>` : ''}
      </div>` : ''}
    </div>`;
  }).join('');
  return `<div class="resume-block">
    <div class="resume-title"><span class="resume-icon">${icon}</span><h3>${escapeHTML(title)}</h3></div>
    ${rows}
  </div>`;
}

function renderResumeColumn(categories){
  return `<div class="resume-column">${categories.map(category =>
    renderResumeBlock(category.heading, category.icon, category.items, category.type, category.datePosition)
  ).join('')}</div>`;
}

function applyPortfolioContent(data){
  if(!data) return;
  if(data.site){
    if(data.site.title) document.title = data.site.title;
    const description = document.querySelector('meta[name="description"]');
    if(description && data.site.description) description.content = data.site.description;
  }
  const profile = data.profile || {};
  const setText = (selector, value) => {
    const node = document.querySelector(selector);
    if(node && value !== undefined) node.textContent = value;
  };
  setText('.profile .handle', profile.handle);
  setText('.profile .bio .name', profile.name);
  setText('.profile .scripture-line', profile.introLine);
  setText('#profile-section .profile-resume-head h2', profile.resumeHeading);
  setText('.profile .tagline', profile.tagline);
  setText('.profile [data-copy-email]', profile.primaryButton);
  setText('.profile [data-contact]', profile.secondaryButton);
  if(profile.avatarAlt !== undefined) {
    const avatar = document.querySelector('.profile .avatar img');
    if(avatar) avatar.alt = profile.avatarAlt;
  }
  const stats = profile.stats || {};
  const statNodes = document.querySelectorAll('.profile .stats b');
  ['posts','projects','skills'].forEach((key, index) => {
    if(statNodes[index] && stats[key] !== undefined) statNodes[index].textContent = stats[key];
  });
  if(profile.email) hireEmail = profile.email;
  if(profile.email){
    const emailLink = document.querySelector('#contact-panel a[href^="mailto:"]');
    if(emailLink){ emailLink.href = `mailto:${profile.email}`; emailLink.textContent = `Email · ${profile.email}`; }
  }
  if(profile.phone){
    const phoneLink = document.querySelector('#contact-panel a[href^="tel:"]');
    if(phoneLink){ phoneLink.href = `tel:${profile.phoneLink || profile.phone}`; phoneLink.textContent = `Phone · ${profile.phone}`; }
  }
  const resume = data.resume || {};
  const resumeGrid = document.querySelector('.profile-resume-grid');
  if(resumeGrid && Array.isArray(resume.columns)){
    resumeGrid.innerHTML = resume.columns.map(renderResumeColumn).join('');
  }
  const internship = data.internship || {};
  setText('.internship-kicker', internship.kicker);
  setText('.internship-intro', internship.intro);
  const headline = document.querySelector('.internship-title');
  if(headline && Array.isArray(internship.headline)){
    headline.innerHTML = internship.headline.map(line => `<span class="internship-title-line">${escapeHTML(line)}</span>`).join('');
  }
  const tags = document.querySelector('.internship-meta');
  if(tags && Array.isArray(internship.tags)){
    tags.innerHTML = internship.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join('');
  }
  if(projectGrid && Array.isArray(data.projects)){
    projectGrid.innerHTML = data.projects.map(project => `<article class="project-card">
      <a class="project-cover" href="${escapeHTML(project.file)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(project.fileLabel)}">
        <img src="${escapeHTML(project.cover)}" alt="${escapeHTML(project.title)} PDF 표지">
      </a>
      <div class="project-card-body">
        <div class="project-category">${escapeHTML(project.category)}</div>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.summary)}</p>
        <div class="project-tags">${(project.tags || []).map(tag => `<span>${escapeHTML(tag)}</span>`).join('')}</div>
        <a class="project-pdf-link" href="${escapeHTML(project.file)}" target="_blank" rel="noopener noreferrer">
          PDF 프로젝트 보기 <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>`).join('');
  }
  const contact = data.contact || {};
  setText('#contact-panel h3', contact.heading);
  setText('#contact-panel p', contact.intro);
}

fetch('./data/portfolio.json')
  .then(response => {
    if(!response.ok) throw new Error(`portfolio.json: ${response.status}`);
    return response.json();
  })
  .then(applyPortfolioContent)
  .catch(error => console.error('Could not load portfolio content.', error));


