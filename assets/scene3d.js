import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js';

const root = document.documentElement;
const canvas = document.querySelector('#gl3');
const stage = document.querySelector('.t3k');
const story = document.querySelector('#t3');
const panelHost = document.querySelector('#t3p');
const navHost = document.querySelector('#t3n');
const services = window.S || [];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = THREE.MathUtils.clamp;
const photos = [
  { src: './assets/service-lessive.jpg', alt: 'Linge plié dans une blanchisserie professionnelle' },
  { src: './assets/service-repassage.jpg', alt: 'Repassage soigné d’une chemise sur une table à repasser' },
  { src: './assets/service-menage.jpg', alt: 'Entretien d’un intérieur lumineux' },
  { src: './assets/service-airbnb.jpg', alt: 'Chambre préparée pour accueillir des voyageurs' },
  { src: './assets/service-professionnels.jpg', alt: 'Entretien professionnel de bureaux' }
];

function showFallback() {
  root.classList.add('no3d');
  root.classList.remove('has3d');
}

function buildPanels() {
  if (!panelHost || panelHost.children.length || !services.length) return;

  services.forEach((service, index) => {
    const panel = document.createElement('article');
    panel.className = 't3c ' + (index % 2 ? 'R' : 'L');
    panel.innerHTML = '<div class="t3photo"><img src="' + photos[index].src + '" alt="' + photos[index].alt + '" loading="lazy"></div><span class="eb">0' + (index + 1) + ' / SERVICE</span><h3>' + service.n + '</h3><p class="t3r">À partir de <b>' + service.f + ' F</b></p><ul>' + service.r.slice(0, 3).map((row) => '<li><span>' + row[0] + '</span><b>' + row[1] + '</b></li>').join('') + '</ul><a class="btn" href="#devis">Composer ma prestation <span aria-hidden="true">↗</span></a>';
    panelHost.appendChild(panel);

    if (navHost) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = '<i>0' + (index + 1) + '</i>' + service.n;
      button.addEventListener('click', () => {
        const rect = story.getBoundingClientRect();
        const start = rect.top + window.scrollY;
        const distance = Math.max(1, story.offsetHeight - window.innerHeight);
        window.scrollTo({ top: start + distance * index / (services.length - 1), behavior: 'smooth' });
      });
      item.appendChild(button);
      navHost.appendChild(item);
    }
  });
}

buildPanels();
if (!canvas || !stage || reducedMotion || !services.length) {
  showFallback();
} else {
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, matchMedia('(max-width:760px)').matches ? 1.35 : 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x171d19);
    scene.fog = new THREE.Fog(0x171d19, 20, 52);
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 1.5, 12.5);

    scene.add(new THREE.HemisphereLight(0xe4e9e1, 0x282e29, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(-4, 7, 9);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc9d5bd, 0.8);
    rim.position.set(5, 3, -4);
    scene.add(rim);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: 0x202820, roughness: 0.9, metalness: 0 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -4.1;
    floor.receiveShadow = true;
    scene.add(floor);

    const loader = new THREE.TextureLoader();
    const photoPlanes = [];
    const panels = Array.from(document.querySelectorAll('.t3c'));
    const navItems = navHost ? Array.from(navHost.children) : [];
    let isMobile = matchMedia('(max-width:760px)').matches;
    let targetProgress = 0;
    let progress = 0;
    let frameId = 0;
    let previousTime = performance.now();
    let loadFailures = 0;

    photos.forEach((photo, index) => {
      const frameMaterial = new THREE.MeshBasicMaterial({ color: 0xd6ff3f, transparent: true, opacity: 0 });
      const backingMaterial = new THREE.MeshBasicMaterial({ color: 0x0d110e, transparent: true, opacity: 0 });
      const imageMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, toneMapped: false });
      const frame = new THREE.Mesh(new THREE.PlaneGeometry(isMobile ? 4.98 : 8.62, isMobile ? 3.57 : 6.12), frameMaterial);
      const backing = new THREE.Mesh(new THREE.PlaneGeometry(isMobile ? 4.88 : 8.52, isMobile ? 3.47 : 6.02), backingMaterial);
      const picture = new THREE.Mesh(new THREE.PlaneGeometry(isMobile ? 4.76 : 8.22, isMobile ? 3.4 : 5.86), imageMaterial);
      const imageGroup = new THREE.Group();
      const direction = index % 2 ? -1 : 1;
      imageGroup.position.set(index * 9.2 + (isMobile ? 0 : direction * 2.45), isMobile ? 2.25 : 0.12, -0.3);
      imageGroup.rotation.y = isMobile ? 0 : direction * -0.055;
      imageGroup.rotation.z = direction * -0.012;
      frame.position.z = -0.06;
      backing.position.z = -0.025;
      imageGroup.add(frame, backing, picture);
      scene.add(imageGroup);
      photoPlanes.push({ group: imageGroup, picture, imageMaterial, backingMaterial, frameMaterial });

      loader.load(photo.src, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        imageMaterial.map = texture;
        imageMaterial.needsUpdate = true;
      }, undefined, () => {
        loadFailures += 1;
        if (loadFailures === photos.length) showFallback();
      });
    });

    const pointer = new THREE.Vector2();

    function measure() {
      const width = Math.max(1, stage.clientWidth);
      const height = Math.max(1, stage.clientHeight);
      isMobile = width < 760;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = width < 760 ? 52 : 36;
      camera.updateProjectionMatrix();
    }

    function updateProgress() {
      const rect = story.getBoundingClientRect();
      const distance = Math.max(1, story.offsetHeight - window.innerHeight);
      const nextProgress = -rect.top / distance;
      targetProgress = Number.isFinite(nextProgress) ? clamp(nextProgress, 0, 1) : 0;
    }

    function animate(now) {
      frameId = requestAnimationFrame(animate);
      if (document.hidden) return;
      const stageRect = stage.getBoundingClientRect();
      if (stageRect.bottom < 0 || stageRect.top > window.innerHeight) return;

      const delta = Math.min(0.05, Math.max(0, (now - previousTime) / 1000));
      previousTime = now;
      progress = THREE.MathUtils.damp(progress, targetProgress, 7.5, delta);
      if (!Number.isFinite(progress)) progress = targetProgress;
      const track = clamp(progress * (photos.length - 1), 0, photos.length - 1);
      const activeIndex = Math.round(track);
      canvas.setAttribute('aria-label', photos[activeIndex].alt);
      const targetX = track * 9.2;
      const blend = THREE.MathUtils.smoothstep(track - Math.floor(track), 0, 1);
      const orbit = Math.sin(blend * Math.PI);
      const pointerX = isMobile ? 0 : pointer.x * 0.25;
      const pointerY = isMobile ? 0 : pointer.y * 0.1;
      camera.position.set(
        targetX + (isMobile ? orbit * 0.45 : 1.35 + orbit * 1.15 + pointerX * 1.8),
        (isMobile ? 1.45 : 1.55) + orbit * (isMobile ? 0.55 : 1.0) + pointerY * 2.2,
        (isMobile ? 10.1 : 12.5) - orbit * (isMobile ? 1.15 : 2.5)
      );
      camera.lookAt(targetX, isMobile ? 0.25 : 0.45, 0);

      photoPlanes.forEach((photo, index) => {
        const distance = Math.abs(track - index);
        const opacity = isMobile ? (index === activeIndex ? 1 : 0) : clamp(1.18 - distance * 1.55, 0, 1);
        photo.imageMaterial.opacity = opacity;
        photo.backingMaterial.opacity = opacity * 0.8;
        photo.frameMaterial.opacity = opacity * 0.92;
        photo.group.position.y = (isMobile ? 2.25 : 0.12) + Math.sin(track * 2.1 + index) * 0.1;
        photo.group.position.z = -0.3 + Math.max(0, 1 - distance) * 1.5;
        photo.group.rotation.x = isMobile ? Math.sin(track * Math.PI) * 0.055 : (index % 2 ? -1 : 1) * (0.035 + orbit * 0.12);
        photo.group.rotation.y = isMobile ? Math.sin(track * Math.PI) * 0.1 : (index % 2 ? 1 : -1) * (0.14 + orbit * 0.2 + pointer.x * 0.035);
        photo.group.rotation.z = (index % 2 ? 1 : -1) * (0.018 + orbit * 0.035);
        photo.group.scale.setScalar(0.84 + Math.max(0, 1 - distance) * 0.24);
      });

      panels.forEach((panel, index) => {
        const opacity = isMobile ? (index === activeIndex ? 1 : 0) : clamp(1.18 - Math.abs(track - index) * 1.55, 0, 1);
        panel.style.opacity = opacity;
        panel.style.pointerEvents = opacity > 0.35 ? 'auto' : 'none';
        const offset = (1 - opacity) * (index % 2 ? 36 : -36);
        panel.style.transform = isMobile
          ? 'translateY(' + ((1 - opacity) * 18) + 'px)'
          : 'translate(' + offset + 'px,-50%)';
      });
      navItems.forEach((item, index) => item.classList.toggle('on', index === activeIndex));
      renderer.render(scene, camera);
    }

    function onPointerMove(event) {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
      root.style.setProperty('--hero-rotate-y', (pointer.x * 4).toFixed(2) + 'deg');
      root.style.setProperty('--hero-rotate-x', (pointer.y * -2.5).toFixed(2) + 'deg');
    }

    measure();
    updateProgress();
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) previousTime = performance.now(); });
    root.classList.remove('no3d');
    root.classList.add('has3d');
    frameId = requestAnimationFrame(animate);
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      cancelAnimationFrame(frameId);
      showFallback();
    });
  } catch (error) {
    console.error('La galerie photo 3D ne peut pas être initialisée.', error);
    showFallback();
  }
}
