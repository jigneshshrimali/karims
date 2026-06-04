/* ==========================================================================
   THE SHAHI AWADH CHRONICLES — GENERATIVE RUNTIME ENGINE WITH MECHANICAL MANUAL DRIFT CONTROLS
   ========================================================================== */

window.addEventListener("DOMContentLoaded", () => {
    
    // Engine Pipeline Bootstrapping
    Splitting();
    initSmoothScrollEngine();
    initFrictionPointerSystem();
    initFlexibleMarqueeEngine();
    initMobilePortalMenu();

    // Three.js Space Simulation Context Matrix
    let glScene, glCamera, glRenderer, highDensityEmbersMesh;
    const canvasContainer = document.getElementById("interactive-canvas-webgl");
    
    let devicePointer = { x: 0, y: 0 };
    let interpolationPointer = { x: 0, y: 0 };

    function buildWebGLContext() {
        glScene = new THREE.Scene();
        glCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
        glCamera.position.z = 5;

        glRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        glRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        glRenderer.setSize(window.innerWidth, window.innerHeight);
        canvasContainer.appendChild(glRenderer.domElement);

        const pointCount = window.innerWidth < 768 ? 600 : 2500;
        const coordinatesBuffer = new THREE.BufferGeometry();
        const absolutePositions = new Float32Array(pointCount * 3);
        const dynamicColors = new Float32Array(pointCount * 3);

        const luxuryPalette = [
            new THREE.Color(0xf3c65f), // Filigree Ancestral Gold
            new THREE.Color(0x5c0f16), // Royal Crimson Incandescence
            new THREE.Color(0xffffff)  // Pure White Embers
        ];

        for(let i=0; i < pointCount * 3; i+=3) {
            absolutePositions[i] = (Math.random() - 0.5) * 12;
            absolutePositions[i+1] = (Math.random() - 0.5) * 12;
            absolutePositions[i+2] = (Math.random() - 0.5) * 8;

            const targetColor = luxuryPalette[Math.floor(Math.random() * luxuryPalette.length)];
            dynamicColors[i] = targetColor.r;
            dynamicColors[i+1] = targetColor.g;
            dynamicColors[i+2] = targetColor.b;
        }

        coordinatesBuffer.setAttribute('position', new THREE.BufferAttribute(absolutePositions, 3));
        coordinatesBuffer.setAttribute('color', new THREE.BufferAttribute(dynamicColors, 3));

        const particleMaterial = new THREE.PointsMaterial({
            size: 0.04,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        highDensityEmbersMesh = new THREE.Points(coordinatesBuffer, particleMaterial);
        glScene.add(highDensityEmbersMesh);

        window.addEventListener('resize', syncViewportBounds);
        window.addEventListener('mousemove', cachePointerCoordinates);
    }

    function cachePointerCoordinates(e) {
        devicePointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        devicePointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }

    function syncViewportBounds() {
        glCamera.aspect = window.innerWidth / window.innerHeight;
        glCamera.updateProjectionMatrix();
        glRenderer.setSize(window.innerWidth, window.innerHeight);
    }

    function frameRenderPipeline() {
        requestAnimationFrame(frameRenderPipeline);
        interpolationPointer.x += (devicePointer.x - interpolationPointer.x) * 0.05;
        interpolationPointer.y += (devicePointer.y - interpolationPointer.y) * 0.05;

        highDensityEmbersMesh.rotation.y += 0.001 + (interpolationPointer.x * 0.002);
        highDensityEmbersMesh.rotation.x += 0.0005 + (interpolationPointer.y * 0.001);
        glRenderer.render(glScene, glCamera);
    }

    function initSmoothScrollEngine() {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true
        });
        function scrollTicker(time) {
            lenis.raf(time);
            requestAnimationFrame(scrollTicker);
        }
        requestAnimationFrame(scrollTicker);
    }

    /* ==========================================================================
       MANUAL INTERACTION OVERLAY ENGINE (Left, Right, Pause, Hover Pause Mechanics)
       ========================================================================== */
    function initFlexibleMarqueeEngine() {
        const track = document.getElementById("food-carousel-track");
        const statusReadout = document.getElementById("marquee-status-readout");
        const btnPause = document.getElementById("vault-toggle-pause");
        const btnLeft = document.getElementById("vault-move-left");
        const btnRight = document.getElementById("vault-move-right");
        
        if (!track) return;

        // Clone tracking elements to establish gapless structural infinite loops
        const initialCards = Array.from(track.children);
        initialCards.forEach(card => {
            const copyNode = card.cloneNode(true);
            track.appendChild(copyNode);
        });

        let totalLength = 0;
        function computeTrackDimensions() {
            totalLength = track.scrollWidth / 2;
        }
        setTimeout(computeTrackDimensions, 500);
        window.addEventListener("resize", computeTrackDimensions);

        let activeProgressX = 0;
        let baseVelocity = -1.1; // Vector speed step direction matrix
        let isSystemSuspended = false; // System Hover State Check Flag
        let isManuallyPaused = false;   // System Button State Check Flag

        const iconPause = btnPause.querySelector(".pause-icon");
        const iconPlay = btnPause.querySelector(".play-icon");

        function updateStatusHUD(text) {
            if(statusReadout) statusReadout.textContent = `[ ${text} ]`;
        }

        function scrollEngineExecutor() {
            if (totalLength > 0 && !isSystemSuspended && !isManuallyPaused) {
                activeProgressX += baseVelocity;

                // Infinite loop boundary constraints logic checking
                if (activeProgressX <= -totalLength) {
                    activeProgressX = 0;
                } else if (activeProgressX > 0) {
                    activeProgressX = -totalLength;
                }
                track.style.transform = `translate3d(${activeProgressX}px, 0, 0)`;
            }
            requestAnimationFrame(scrollEngineExecutor);
        }

        // Mechanical Pause Activation Integration Trigger
        btnPause.addEventListener("click", () => {
            isManuallyPaused = !isManuallyPaused;
            if(isManuallyPaused) {
                iconPause.style.display = "none";
                iconPlay.style.display = "inline";
                updateStatusHUD("System Manually Paused");
            } else {
                iconPause.style.display = "inline";
                iconPlay.style.display = "none";
                updateStatusHUD("System Auto-Drifting");
            }
        });

        // Direction Shift Mechanics Vectors
        btnLeft.addEventListener("click", () => {
            baseVelocity = -3.5; // High velocity step sweep execution leftward
            updateStatusHUD("Steering West");
            setTimeout(() => { if(!isManuallyPaused && !isSystemSuspended) { baseVelocity = -1.1; updateStatusHUD("System Auto-Drifting"); } }, 800);
        });

        btnRight.addEventListener("click", () => {
            baseVelocity = 3.5; // High velocity step sweep execution rightward
            updateStatusHUD("Steering East");
            setTimeout(() => { if(!isManuallyPaused && !isSystemSuspended) { baseVelocity = -1.1; updateStatusHUD("System Auto-Drifting"); } }, 800);
        });

        // Event Listeners for Hover Interference Check Arrays
        track.addEventListener("mouseenter", () => {
            if(!isManuallyPaused) {
                isSystemSuspended = true;
                updateStatusHUD("Hover Suspended Frame");
            }
        });

        track.addEventListener("mouseleave", () => {
            if(!isManuallyPaused) {
                isSystemSuspended = false;
                updateStatusHUD("System Auto-Drifting");
            }
        });

        requestAnimationFrame(scrollEngineExecutor);
    }

    /* ==========================================================================
       HAMBURGER MODAL RESPONSIVE CONTROLLER OVERLAY MECHANICS
       ========================================================================== */
    function initMobilePortalMenu() {
        const trigger = document.getElementById("burger-menu-toggle");
        const overlay = document.getElementById("mobile-navigation-overlay");
        const overlayLinks = document.querySelectorAll(".mobile-overlay-link");

        if(!trigger || !overlay) return;

        function toggleOverlayState() {
            const isOpen = trigger.classList.toggle("burger-is-active");
            overlay.classList.toggle("portal-is-open");
            trigger.setAttribute("aria-expanded", isOpen);
            
            if(isOpen) {
                gsap.fromTo(".mobile-overlay-link", 
                    { opacity: 0, x: -30 }, 
                    { opacity: 1, x: 0, stagger: 0.1, duration: 0.4, ease: "power2.out", delay: 0.2 }
                );
            }
        }

        trigger.addEventListener("click", toggleOverlayState);

        // Closes panel seamlessly when anchor execution pointers are triggered
        overlayLinks.forEach(link => {
            link.addEventListener("click", () => {
                trigger.classList.remove("burger-is-active");
                overlay.classList.remove("portal-is-open");
                trigger.setAttribute("aria-expanded", "false");
            });
        });
    }

    function initFrictionPointerSystem() {
        if(window.innerWidth > 1024) {
            const customCursor = document.getElementById("custom-cursor");
            const outerGlowRing = customCursor.querySelector(".cursor-outer-glow");

            let targetX = 0, targetY = 0;
            let currentX = 0, currentY = 0;
            let magneticLockEngaged = false;

            window.addEventListener("mousemove", (e) => {
                if (!magneticLockEngaged) {
                    targetX = e.clientX;
                    targetY = e.clientY;
                }
            });

            function paintCursorPosition() {
                currentX += (targetX - currentX) * 0.15;
                currentY += (targetY - currentY) * 0.15;
                customCursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
                requestAnimationFrame(paintCursorPosition);
            }
            requestAnimationFrame(paintCursorPosition);

            const criticalButtons = document.querySelectorAll(".magnetic-cta, .food-slide-card, .interactive-shahi-vault-card, .vault-ctrl-btn");
            criticalButtons.forEach(btn => {
                btn.addEventListener("mousemove", (e) => {
                    magneticLockEngaged = true;
                    const limits = btn.getBoundingClientRect();
                    const geoCenterX = limits.left + limits.width / 2;
                    const geoCenterY = limits.top + limits.height / 2;

                    targetX = geoCenterX + (e.clientX - geoCenterX) * 0.25;
                    targetY = geoCenterY + (e.clientY - geoCenterY) * 0.25;

                    gsap.to(btn, {
                        x: (e.clientX - geoCenterX) * 0.12,
                        y: (e.clientY - geoCenterY) * 0.12,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });

                btn.addEventListener("mouseenter", () => {
                    gsap.to(outerGlowRing, { scale: 1.4, borderColor: "#ffffff", backgroundColor: "rgba(255, 255, 255, 0.08)", duration: 0.3 });
                });

                btn.addEventListener("mouseleave", () => {
                    magneticLockEngaged = false;
                    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "power4.out" });
                    gsap.to(outerGlowRing, { scale: 1.0, borderColor: "#f3c65f", backgroundColor: "transparent", duration: 0.3 });
                });
            });
        }
    }

    buildWebGLContext();
    frameRenderPipeline();
});