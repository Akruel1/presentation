// Инициализация Three.js
let scene, camera, renderer;
let currentSlide = 1;
const totalSlides = 12;
let particles = [];

// Система частиц (оптимизирована для мобильных)
function createParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    // Определяем количество частиц в зависимости от устройства
    const isMobile = window.innerWidth <= 768;
    const particleCount = isMobile ? 20 : 50;
    
    const colors = ['rgba(139, 92, 246, 0.6)', 'rgba(236, 72, 153, 0.6)', 'rgba(6, 182, 212, 0.6)', 'rgba(99, 102, 241, 0.6)'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = isMobile ? (Math.random() * 3 + 1) : (Math.random() * 4 + 2);
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = color;
        particle.style.boxShadow = `0 0 ${size * 5}px ${color}`;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        
        container.appendChild(particle);
        particles.push(particle);
    }
}

// Инициализация 3D сцены
function init3D() {
    if (typeof THREE === 'undefined') {
        console.error('Three.js не загружен!');
        return;
    }
    
    const canvas = document.getElementById('canvas-3d');
    if (!canvas) {
        console.error('Canvas не найден!');
        return;
    }
    
    try {
        scene = new THREE.Scene();
        scene.background = null; // Прозрачный фон
        
        camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 5;
        
        renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            alpha: true,
            antialias: true 
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        // Оптимизация для мобильных устройств
        const isMobile = window.innerWidth <= 768;
        renderer.setPixelRatio(isMobile ? Math.min(window.devicePixelRatio, 2) : window.devicePixelRatio);
        
        // Добавляем освещение
        addLights();
        
        // Создание 3D объектов для разных слайдов
        createSlideObjects();
        
        // Анимация
        animate();
        
        // Обработка изменения размера окна
        window.addEventListener('resize', onWindowResize);
    } catch (error) {
        console.error('Ошибка инициализации 3D:', error);
    }
}

// Создание 3D объектов для каждого слайда
const slideObjects = {
    slide1: [],
    slide2: [],
    slide3: [],
    slide4: [],
    slide5: [],
    slide6: [],
    slide7: [],
    slide8: [],
    slide9: [],
    slide10: [],
    slide11: [],
    slide12: []
};

function createSlideObjects() {
    // Слайд 1: Книга и здание (оставляем как декоративный слой)
    createBook();
    createUniversityBuilding();
    
    // Слайд 2: Глобус (декоративно)
    createGlobe();
    
    // Слайд 3: Плавающие иконки
    createFloatingIcons();
    
    // Слайд 4: Круговая диаграмма (как абстракция)
    createFunctionsDiagram();
    
    // Слайд 6: Сцена
    createStage();
    
    // Слайд 8: Дворец культуры
    createPalace();
}

// Создание 3D книги
function createBook() {
    const bookGroup = new THREE.Group();
    
    // Обложка книги с эффектом свечения
    const coverGeometry = new THREE.BoxGeometry(2, 2.8, 0.2);
    const coverMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x8B4513,
        shininess: 100,
        emissive: 0x4a2c1a,
        emissiveIntensity: 0.3
    });
    const cover = new THREE.Mesh(coverGeometry, coverMaterial);
    cover.position.set(0, 0, 0.1);
    bookGroup.add(cover);
    
    // Страницы
    const pagesGeometry = new THREE.BoxGeometry(1.9, 2.7, 0.3);
    const pagesMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xFFFFFF,
        shininess: 50
    });
    const pages = new THREE.Mesh(pagesGeometry, pagesMaterial);
    bookGroup.add(pages);
    
    // Текст на обложке с эффектом свечения
    const textGeometry = new THREE.PlaneGeometry(1.5, 0.8);
    const textMaterial = new THREE.MeshBasicMaterial({ 
        color: 0xFFD700,
        transparent: true,
        opacity: 0.9
    });
    const textPlane = new THREE.Mesh(textGeometry, textMaterial);
    textPlane.position.set(0, 0.5, 0.21);
    bookGroup.add(textPlane);
    
    // Эффект свечения вокруг книги
    const glowGeometry = new THREE.BoxGeometry(2.2, 3, 0.4);
    const glowMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.2
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    glow.position.set(0, 0, 0);
    bookGroup.add(glow);
    
    bookGroup.position.set(3, 1, -3);
    bookGroup.rotation.y = -0.5;
    scene.add(bookGroup);
    slideObjects.slide1.push(bookGroup);
}

// Создание здания университета
function createUniversityBuilding() {
    const buildingGroup = new THREE.Group();
    
    // Основное здание
    const mainGeometry = new THREE.BoxGeometry(3, 2, 2);
    const mainMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x708090,
        shininess: 50
    });
    const mainBuilding = new THREE.Mesh(mainGeometry, mainMaterial);
    buildingGroup.add(mainBuilding);
    
    // Колонны
    for (let i = 0; i < 4; i++) {
        const columnGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1.5, 8);
        const columnMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF });
        const column = new THREE.Mesh(columnGeometry, columnMaterial);
        column.position.set(-1 + i * 0.7, 0.75, 1.1);
        buildingGroup.add(column);
    }
    
    // Крыша
    const roofGeometry = new THREE.ConeGeometry(2.2, 0.8, 4);
    const roofMaterial = new THREE.MeshPhongMaterial({ color: 0x8B4513 });
    const roof = new THREE.Mesh(roofGeometry, roofMaterial);
    roof.position.set(0, 1.4, 0);
    roof.rotation.y = Math.PI / 4;
    buildingGroup.add(roof);
    
    buildingGroup.position.set(-4, -1, -4);
    buildingGroup.scale.set(0.8, 0.8, 0.8);
    scene.add(buildingGroup);
    slideObjects.slide1.push(buildingGroup);
}

// Создание глобуса
function createGlobe() {
    const globeGeometry = new THREE.SphereGeometry(1, 32, 32);
    const globeMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x4169E1,
        shininess: 100,
        transparent: true,
        opacity: 0.9,
        emissive: 0x1e3a8a,
        emissiveIntensity: 0.3
    });
    const globe = new THREE.Mesh(globeGeometry, globeMaterial);
    
    // Добавляем линии меридианов и параллелей с эффектом свечения
    const wireframe = new THREE.WireframeGeometry(globeGeometry);
    const line = new THREE.LineSegments(wireframe, new THREE.LineBasicMaterial({ 
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.6
    }));
    globe.add(line);
    
    // Иконки учреждений культуры (маленькие сферы с свечением)
    for (let i = 0; i < 12; i++) {
        const iconGeometry = new THREE.SphereGeometry(0.08, 8, 8);
        const iconMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xFFD700,
            transparent: true,
            opacity: 0.9
        });
        const icon = new THREE.Mesh(iconGeometry, iconMaterial);
        
        const phi = (Math.PI / 2) - (Math.PI * i / 12);
        const theta = (2 * Math.PI * i) / 12;
        icon.position.set(
            Math.cos(phi) * Math.cos(theta) * 1.1,
            Math.sin(phi) * 1.1,
            Math.cos(phi) * Math.sin(theta) * 1.1
        );
        
        // Эффект свечения вокруг иконки
        const glowGeometry = new THREE.SphereGeometry(0.12, 8, 8);
        const glowMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xFFD700,
            transparent: true,
            opacity: 0.3
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        glow.position.copy(icon.position);
        globe.add(glow);
        globe.add(icon);
    }
    
    // Внешнее свечение глобуса
    const outerGlow = new THREE.SphereGeometry(1.15, 32, 32);
    const outerMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.2
    });
    const outer = new THREE.Mesh(outerGlow, outerMaterial);
    globe.add(outer);
    
    globe.position.set(4, 2, -3);
    scene.add(globe);
    slideObjects.slide2.push(globe);
}

// Создание плавающих иконок
function createFloatingIcons() {
    const icons = [
        { shape: 'person', color: 0x3498db },
        { shape: 'brush', color: 0xe74c3c },
        { shape: 'stage', color: 0xf39c12 },
        { shape: 'graph', color: 0x2ecc71 }
    ];
    
    icons.forEach((icon, index) => {
        let geometry, material, mesh;
        
        switch(icon.shape) {
            case 'person':
                geometry = new THREE.ConeGeometry(0.3, 0.8, 8);
                break;
            case 'brush':
                geometry = new THREE.CylinderGeometry(0.1, 0.1, 0.6, 8);
                break;
            case 'stage':
                geometry = new THREE.BoxGeometry(0.5, 0.2, 0.5);
                break;
            case 'graph':
                geometry = new THREE.OctahedronGeometry(0.3);
                break;
        }
        
        material = new THREE.MeshPhongMaterial({ 
            color: icon.color,
            shininess: 100
        });
        mesh = new THREE.Mesh(geometry, material);
        
        const angle = (Math.PI * 2 * index) / icons.length;
        mesh.position.set(
            Math.cos(angle) * 2,
            Math.sin(angle * 2) * 0.5,
            -3
        );
        
        mesh.userData = {
            originalY: mesh.position.y,
            floatSpeed: 0.02 + Math.random() * 0.02,
            floatAmount: 0.3 + Math.random() * 0.2
        };
        
        scene.add(mesh);
        slideObjects.slide3.push(mesh);
    });
}

// Создание круговой диаграммы функций
function createFunctionsDiagram() {
    const diagramGroup = new THREE.Group();
    const segments = 5;
    const radius = 1.5;
    
    const colors = [0x667eea, 0x764ba2, 0xf093fb, 0xf5576c, 0x4facfe];
    
    for (let i = 0; i < segments; i++) {
        const angleStart = (Math.PI * 2 * i) / segments;
        const angleEnd = (Math.PI * 2 * (i + 1)) / segments;
        
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.lineTo(Math.cos(angleStart) * radius, Math.sin(angleStart) * radius);
        shape.arc(0, 0, radius, angleStart, angleEnd, false);
        shape.lineTo(0, 0);
        
        const geometry = new THREE.ShapeGeometry(shape);
        const material = new THREE.MeshPhongMaterial({ 
            color: colors[i],
            shininess: 100,
            transparent: true,
            opacity: 0.8
        });
        const segment = new THREE.Mesh(geometry, material);
        segment.rotation.z = -Math.PI / 2;
        segment.position.z = i * 0.1;
        
        segment.userData = {
            originalZ: segment.position.z,
            rotationSpeed: 0.01
        };
        
        diagramGroup.add(segment);
    }
    
    diagramGroup.position.set(0, 0, -4);
    scene.add(diagramGroup);
    slideObjects.slide4.push(diagramGroup);
}

// Создание сцены
function createStage() {
    const stageGroup = new THREE.Group();
    
    // Пол сцены
    const floorGeometry = new THREE.PlaneGeometry(3, 2);
    const floorMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x8B4513,
        shininess: 30
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.5;
    stageGroup.add(floor);
    
    // Фигуры танцоров (упрощенные)
    for (let i = 0; i < 4; i++) {
        const dancerGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.8, 8);
        const dancerMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x3498db + i * 0x111111
        });
        const dancer = new THREE.Mesh(dancerGeometry, dancerMaterial);
        dancer.position.set(-1 + i * 0.6, 0, 0);
        dancer.userData = {
            originalY: dancer.position.y,
            bounceSpeed: 0.05 + i * 0.02
        };
        stageGroup.add(dancer);
    }
    
    stageGroup.position.set(4, 0, -3);
    scene.add(stageGroup);
    slideObjects.slide6.push(stageGroup);
}

// Создание дворца культуры
function createPalace() {
    const palaceGroup = new THREE.Group();
    
    // Основное здание
    const mainGeometry = new THREE.BoxGeometry(2.5, 1.5, 2.5);
    const mainMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xDAA520,
        shininess: 80
    });
    const main = new THREE.Mesh(mainGeometry, mainMaterial);
    palaceGroup.add(main);
    
    // Купол
    const domeGeometry = new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const domeMaterial = new THREE.MeshPhongMaterial({ color: 0xFFD700 });
    const dome = new THREE.Mesh(domeGeometry, domeMaterial);
    dome.position.y = 1;
    palaceGroup.add(dome);
    
    // Колонны
    for (let i = 0; i < 6; i++) {
        const columnGeometry = new THREE.CylinderGeometry(0.08, 0.08, 1.2, 8);
        const columnMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF });
        const column = new THREE.Mesh(columnGeometry, columnMaterial);
        const angle = (Math.PI * 2 * i) / 6;
        column.position.set(
            Math.cos(angle) * 1.3,
            0.6,
            Math.sin(angle) * 1.3
        );
        palaceGroup.add(column);
    }
    
    palaceGroup.position.set(4, -0.5, -3);
    scene.add(palaceGroup);
    slideObjects.slide8.push(palaceGroup);
}

// Освещение
function addLights() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    
    // Цветное освещение для эффектности
    const purpleLight = new THREE.DirectionalLight(0x8b5cf6, 1.2);
    purpleLight.position.set(5, 5, 5);
    scene.add(purpleLight);
    
    const pinkLight = new THREE.DirectionalLight(0xec4899, 1.0);
    pinkLight.position.set(-5, 5, -5);
    scene.add(pinkLight);
    
    const cyanLight = new THREE.DirectionalLight(0x06b6d4, 0.8);
    cyanLight.position.set(0, -5, 5);
    scene.add(cyanLight);
    
    const pointLight1 = new THREE.PointLight(0x8b5cf6, 1.5, 100);
    pointLight1.position.set(5, 5, 0);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xec4899, 1.5, 100);
    pointLight2.position.set(-5, -5, 0);
    scene.add(pointLight2);
}

// Анимация (оптимизирована для мобильных)
let lastFrameTime = 0;
const targetFPS = 60;
const frameInterval = 1000 / targetFPS;

function animate(currentTime) {
    requestAnimationFrame(animate);
    
    // Проверяем, что сцена и рендерер инициализированы
    if (!scene || !renderer || !camera) {
        return;
    }
    
    // Оптимизация FPS для мобильных устройств
    const isMobile = window.innerWidth <= 768;
    if (isMobile && currentTime - lastFrameTime < frameInterval * 1.5) {
        return;
    }
    lastFrameTime = currentTime;
    
    const time = currentTime * 0.001;
    
    // Анимация объектов в зависимости от текущего слайда
    updateSlideObjects(currentSlide, time);
    
    // Вращение камеры (менее интенсивное на мобильных)
    const cameraIntensity = isMobile ? 0.5 : 1;
    camera.position.x = Math.sin(time * 0.15) * 1 * cameraIntensity;
    camera.position.y = Math.cos(time * 0.2) * 0.5 * cameraIntensity;
    camera.position.z = 5 + Math.sin(time * 0.1) * 0.5 * cameraIntensity;
    camera.lookAt(0, 0, 0);
    
    renderer.render(scene, camera);
}

function updateSlideObjects(slideNum, time) {
    const slideKey = `slide${slideNum}`;
    const objects = slideObjects[slideKey] || [];
    
    objects.forEach(obj => {
        switch(slideNum) {
            case 1:
                // Книга вращается с эффектом свечения
                if (obj.children && obj.children.length > 0) {
                    obj.rotation.y += 0.02;
                    obj.rotation.x = Math.sin(time * 0.5) * 0.1;
                    obj.position.y = Math.sin(time) * 0.3;
                    // Пульсация свечения
                    if (obj.children[3]) {
                        obj.children[3].material.opacity = 0.2 + Math.sin(time * 2) * 0.1;
                    }
                }
                // Здание статично
                break;
            case 2:
                // Глобус вращается с эффектом
                obj.rotation.y += 0.03;
                obj.rotation.x = Math.sin(time * 0.3) * 0.2;
                obj.position.y = Math.sin(time * 2) * 0.4;
                // Анимация иконок
                obj.children.forEach((child, i) => {
                    if (child.material && child.material.color) {
                        const intensity = Math.sin(time * 2 + i) * 0.3 + 0.7;
                        child.material.opacity = intensity;
                    }
                });
                break;
            case 3:
                // Плавающие иконки
                if (obj.userData.originalY !== undefined) {
                    obj.position.y = obj.userData.originalY + Math.sin(time * obj.userData.floatSpeed) * obj.userData.floatAmount;
                    obj.rotation.y += 0.01;
                }
                break;
            case 4:
                // Диаграмма вращается
                obj.rotation.z += 0.01;
                obj.children.forEach((child, i) => {
                    if (child.userData.originalZ !== undefined) {
                        child.position.z = child.userData.originalZ + Math.sin(time + i) * 0.1;
                    }
                });
                break;
            case 6:
                // Танцоры на сцене
                obj.children.forEach((child, i) => {
                    if (child.userData.originalY !== undefined) {
                        child.position.y = child.userData.originalY + Math.abs(Math.sin(time * child.userData.bounceSpeed)) * 0.2;
                        child.rotation.y += 0.02;
                    }
                });
                break;
            case 8:
                // Дворец культуры
                obj.rotation.y += 0.005;
                obj.position.y = -0.5 + Math.sin(time * 0.5) * 0.1;
                break;
        }
    });
}

// Обработка изменения размера окна
function onWindowResize() {
    if (!camera || !renderer) return;
    
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // Пересоздаем частицы при изменении размера (для адаптивности)
    const isMobile = window.innerWidth <= 768;
    const container = document.getElementById('particles-container');
    if (container) {
        const currentParticles = container.querySelectorAll('.particle');
        const shouldHaveParticles = !isMobile;
        
        if (shouldHaveParticles && currentParticles.length < 20) {
            // Добавляем частицы если их мало
            createParticles();
        } else if (!shouldHaveParticles && currentParticles.length > 0) {
            // Удаляем частицы на мобильных
            currentParticles.forEach(p => p.remove());
        }
    }
}

// Навигация между слайдами
function initNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.getElementById('indicators');
    const progressFill = document.getElementById('progressFill');
    
    if (!prevBtn || !nextBtn || !indicators || !progressFill) {
        console.error('Элементы навигации не найдены!');
        return;
    }
    
    // Создание индикаторов
    for (let i = 1; i <= totalSlides; i++) {
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (i === 1) indicator.classList.add('active');
        indicator.addEventListener('click', () => {
            goToSlide(i);
        });
        indicators.appendChild(indicator);
    }
    
    // Кнопки навигации
    prevBtn.addEventListener('click', () => {
        if (currentSlide > 1) {
            goToSlide(currentSlide - 1);
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentSlide < totalSlides) {
            goToSlide(currentSlide + 1);
        }
    });
    
    // Клавиатурная навигация
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && currentSlide > 1) {
            goToSlide(currentSlide - 1);
        } else if (e.key === 'ArrowRight' && currentSlide < totalSlides) {
            goToSlide(currentSlide + 1);
        }
    });
    
    // Touch-жесты для мобильных устройств
    let touchStartX = 0;
    let touchEndX = 0;
    let touchStartY = 0;
    let touchEndY = 0;
    
    const slidesContainer = document.getElementById('slides-container');
    
    slidesContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    
    slidesContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        const minSwipeDistance = 50;
        
        // Проверяем, что это горизонтальный свайп (не вертикальный скролл)
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX > 0 && currentSlide > 1) {
                // Свайп вправо - предыдущий слайд
                goToSlide(currentSlide - 1);
            } else if (deltaX < 0 && currentSlide < totalSlides) {
                // Свайп влево - следующий слайд
                goToSlide(currentSlide + 1);
            }
        }
    }
    
    // Предотвращаем скролл при свайпе
    let lastTouchY = 0;
    slidesContainer.addEventListener('touchmove', (e) => {
        const currentY = e.touches[0].clientY;
        const currentX = e.touches[0].clientX;
        
        // Если горизонтальный свайп больше вертикального, предотвращаем скролл
        if (Math.abs(currentX - touchStartX) > Math.abs(currentY - touchStartY)) {
            e.preventDefault();
        }
        lastTouchY = currentY;
    }, { passive: false });
    
    // Обновление состояния кнопок
    function updateButtons() {
        prevBtn.disabled = currentSlide === 1;
        nextBtn.disabled = currentSlide === totalSlides;
        
        // Обновление индикаторов
        document.querySelectorAll('.indicator').forEach((ind, index) => {
            if (index + 1 === currentSlide) {
                ind.classList.add('active');
            } else {
                ind.classList.remove('active');
            }
        });
        
        // Обновление прогресс-бара
        progressFill.style.width = `${(currentSlide / totalSlides) * 100}%`;
    }
    
    window.updateButtons = updateButtons;
    
    // Инициализация состояния кнопок
    updateButtons();
}

function goToSlide(slideNum) {
    if (slideNum < 1 || slideNum > totalSlides) {
        return;
    }
    
    const newSlideEl = document.getElementById(`slide-${slideNum}`);
    
    if (!newSlideEl) {
        return;
    }
    
    // Тактильная обратная связь на мобильных устройствах
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
    
    // Удаляем класс active у всех слайдов (на всякий случай)
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Добавляем класс active новому слайду
    newSlideEl.classList.add('active');
    
    currentSlide = slideNum;
    
    // Обновляем кнопки и индикаторы
    if (window.updateButtons) {
        window.updateButtons();
    }
    
    // Показ/скрытие 3D объектов
    if (typeof update3DObjectsVisibility === 'function') {
        update3DObjectsVisibility();
    }

    // hash routing (удобно для шаринга)
    try {
        history.replaceState(null, '', `#${slideNum}`);
    } catch (_) {
        // ignore
    }
    
    // Прокрутка к началу слайда на мобильных
    if (window.innerWidth <= 768) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function update3DObjectsVisibility() {
    // Скрываем все объекты
    Object.keys(slideObjects).forEach(key => {
        slideObjects[key].forEach(obj => {
            obj.visible = false;
        });
    });
    
    // Показываем объекты текущего слайда
    const slideKey = `slide${currentSlide}`;
    if (slideObjects[slideKey]) {
        slideObjects[slideKey].forEach(obj => {
            obj.visible = true;
        });
    }
}

// ======================
// Interactivity (modals, quizzes, spotlight)
// ======================

function setPointerVars(el, ev) {
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max((ev.clientX - rect.left) / rect.width, 0), 1);
    const y = Math.min(Math.max((ev.clientY - rect.top) / rect.height, 0), 1);
    el.style.setProperty('--px', `${Math.round(x * 100)}%`);
    el.style.setProperty('--py', `${Math.round(y * 100)}%`);
    el.style.setProperty('--mx', `${Math.round(x * 100)}%`);
    el.style.setProperty('--my', `${Math.round(y * 100)}%`);
}

function initSpotlight() {
    const targets = document.querySelectorAll('.interactive, .panel');
    targets.forEach(el => {
        el.addEventListener('pointermove', (ev) => setPointerVars(el, ev));
    });
}

function initTOC() {
    document.querySelectorAll('[data-goto]').forEach(btn => {
        btn.addEventListener('click', () => {
            const slide = Number(btn.getAttribute('data-goto'));
            if (Number.isFinite(slide)) goToSlide(slide);
        });
    });
}

function initModal() {
    const modal = document.getElementById('modal');
    const body = document.getElementById('modalBody');
    if (!modal || !body) return;

    let lastFocus = null;

    const open = (key) => {
        const tpl = document.getElementById(`tpl-${key}`);
        if (!tpl) return;
        body.innerHTML = '';
        body.appendChild(tpl.content.cloneNode(true));
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        lastFocus = document.activeElement;
        document.body.style.overflow = 'hidden';
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();
    };

    const close = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        body.innerHTML = '';
        if (lastFocus && typeof lastFocus.focus === 'function') {
            try { lastFocus.focus(); } catch (_) { /* ignore */ }
        }
    };

    modal.addEventListener('click', (e) => {
        const t = e.target;
        if (t && t.matches && t.matches('[data-modal-close]')) close();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });

    document.querySelectorAll('[data-modal]').forEach(el => {
        el.addEventListener('click', () => {
            const key = el.getAttribute('data-modal');
            if (key) open(key);
        });
    });

    // expose for other interactions
    window.__openModal = open;
    window.__closeModal = close;
}

function initQuiz() {
    document.querySelectorAll('[data-quiz]').forEach(quiz => {
        const out = quiz.querySelector('.quiz-result');
        if (!out) return;
        quiz.querySelectorAll('[data-answer]').forEach(btn => {
            btn.addEventListener('click', () => {
                const a = btn.getAttribute('data-answer');
                if (a === 'good') {
                    out.textContent = 'Сильный выбор: усиливает доверие, вовлечённость и качество. Это логика школы человеческих отношений.';
                } else if (a === 'mid') {
                    out.textContent = 'Частично работает, но быстро «упирается в потолок». В СКД особенно важны нематериальные факторы.';
                } else {
                    out.textContent = 'Риск: напряжение, выгорание, падение инициативы. Контроль нужен, но дозировано и по смыслу.';
                }
            });
        });
    });
}

function initKeyboardClickables() {
    // Support Enter/Space for elements pretending to be buttons
    document.querySelectorAll('[role="button"][data-modal], .step[role="button"][data-modal]').forEach(el => {
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const key = el.getAttribute('data-modal');
                if (key && window.__openModal) window.__openModal(key);
            }
        });
    });
}

function initMeter() {
    const meter = document.querySelector('[data-meter]');
    if (!meter) return;
    const fill = meter.querySelector('.meter-fill');
    const out = meter.querySelector('.meter-text');
    const btn = meter.querySelector('[data-meter-action="rand"]');
    if (!fill || !out || !btn) return;

    const render = (value) => {
        const v = Math.min(Math.max(value, 0), 100);
        fill.style.width = `${v}%`;
        if (v < 35) out.textContent = `Низкая нагрузка (${v}%). Можно усилить рекламу/партнёрства, улучшить тайминг.`;
        else if (v < 75) out.textContent = `Нормальная нагрузка (${v}%). Стабильный поток, удобно планировать сервис.`;
        else out.textContent = `Высокая нагрузка (${v}%). Проверьте очереди, гардероб, навигацию, безопасность.`;
    };

    btn.addEventListener('click', () => {
        const v = Math.floor(15 + Math.random() * 80);
        render(v);
    });

    render(42);
}

function initScenario() {
    const wrap = document.querySelector('[data-scenario]');
    if (!wrap) return;
    const out = wrap.querySelector('.scenario-out');
    if (!out) return;

    const map = {
        a: 'Срочно: комбинируйте научный подход (чёткие шаги, чек‑лист) + поддержка (снять стресс, дать наставника).',
        b: 'Конфликт: фокус на человеческие отношения (медиация, правила команды) + административная ясность ролей.',
        c: 'Бюджет: количественная школа (план‑факт, оптимизация) + системный взгляд (что можно заменить без потери ценности).',
    };

    wrap.querySelectorAll('[data-scenario-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-scenario-id');
            out.textContent = map[id] || 'Выберите ситуацию.';
        });
    });

    out.textContent = 'Выберите ситуацию слева — появится подсказка.';
}

function initHashRouting() {
    const m = window.location.hash.match(/^#(\d+)$/);
    if (m) {
        const n = Number(m[1]);
        if (Number.isFinite(n)) {
            // defer to ensure navigation exists
            setTimeout(() => goToSlide(Math.min(Math.max(n, 1), totalSlides)), 0);
        }
    }
}

// Инициализация при загрузке страницы
window.addEventListener('DOMContentLoaded', () => {
    try {
        // Создаем систему частиц
        createParticles();
        
        // Сначала инициализируем навигацию (она критична)
        initNavigation();
        initHashRouting();
        
        // Убеждаемся, что первый слайд активен
        const firstSlide = document.getElementById('slide-1');
        if (firstSlide) {
            firstSlide.classList.add('active');
        }

        // Интерактивность (кликабельные элементы)
        initSpotlight();
        initTOC();
        initModal();
        initKeyboardClickables();
        initQuiz();
        initMeter();
        initScenario();
        
        // Затем инициализируем 3D (может не загрузиться, но это не критично)
        try {
            if (typeof THREE !== 'undefined') {
                init3D();
                update3DObjectsVisibility();
            } else {
            }
        } catch (error3d) {
        }

        // Делаем функцию goToSlide доступной глобально для тестирования
        window.goToSlide = goToSlide;
        window.currentSlide = () => currentSlide;
    } catch (error) {
        // Все равно инициализируем навигацию
        try {
            initNavigation();
        } catch (navError) {
        }
    }
});

