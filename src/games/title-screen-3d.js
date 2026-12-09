// 3D Title Screen - Fully immersive 3D environment with robots and equipment
// No 2D overlays - everything rendered in 3D space with clickable buttons

export function titleScreenDefinition(onStart, onExit) {
  return {
    title: "Pavin Station - 3D Title",
    create(kit) {
      const { THREE, scene, camera, renderer, keys } = kit;
      
      // Clear scene and set up lighting
      scene.background = new THREE.Color(0x0a0e27);
      scene.fog = new THREE.Fog(0x0a0e27, 100, 300);
      
      // Ground
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(400, 400),
        new THREE.MeshStandardMaterial({ color: 0x1a2540, roughness: 0.8 })
      );
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      scene.add(ground);
      
      // Lighting - bright and dramatic
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
      scene.add(ambientLight);
      
      const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
      directionalLight.position.set(50, 50, 50);
      directionalLight.castShadow = true;
      directionalLight.shadow.mapSize.width = 4096;
      directionalLight.shadow.mapSize.height = 4096;
      directionalLight.shadow.camera.far = 200;
      directionalLight.shadow.camera.left = -100;
      directionalLight.shadow.camera.right = 100;
      directionalLight.shadow.camera.top = 100;
      directionalLight.shadow.camera.bottom = -100;
      scene.add(directionalLight);
      
      // Add dramatic neon glow lights
      const neonLight1 = new THREE.PointLight(0x00d4ff, 100, 150);
      neonLight1.position.set(-60, 30, -80);
      scene.add(neonLight1);
      
      const neonLight2 = new THREE.PointLight(0xff6b9d, 80, 130);
      neonLight2.position.set(60, 30, -80);
      scene.add(neonLight2);
      
      const neonLight3 = new THREE.PointLight(0xffd700, 60, 110);
      neonLight3.position.set(0, 20, -100);
      scene.add(neonLight3);
      
      // Create 3D "PAVIN STATION" text
      const textGroup = new THREE.Group();
      textGroup.position.set(0, 25, -60);
      scene.add(textGroup);
      
      // Large glowing title boxes
      const createTitleLetters = () => {
        const letterMaterial = new THREE.MeshStandardMaterial({
          color: 0x00d4ff,
          emissive: 0x00d4ff,
          emissiveIntensity: 0.8,
          metalness: 0.9,
          roughness: 0.1
        });
        
        for (let i = 0; i < 12; i++) {
          const letter = new THREE.Mesh(
            new THREE.BoxGeometry(2.5, 5, 0.3),
            letterMaterial.clone()
          );
          letter.position.x = (i - 5.5) * 3;
          letter.castShadow = true;
          letter.receiveShadow = true;
          textGroup.add(letter);
        }
      };
      
      createTitleLetters();
      
      // Create animated robots in background
      const createRobot = (x, z, scale = 1, color = 0x3fb27a) => {
        const robot = new THREE.Group();
        const metalMaterial = new THREE.MeshStandardMaterial({
          color: 0xd8dde6,
          metalness: 0.9,
          roughness: 0.2
        });
        
        const accentMaterial = new THREE.MeshStandardMaterial({
          color: color,
          emissive: color,
          emissiveIntensity: 0.6,
          metalness: 0.7,
          roughness: 0.3
        });
        
        // Base/legs
        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(0.6 * scale, 0.8 * scale, 0.5 * scale, 24),
          metalMaterial
        );
        base.position.y = 0.25 * scale;
        base.castShadow = true;
        robot.add(base);
        
        // Torso
        const torso = new THREE.Mesh(
          new THREE.BoxGeometry(0.8 * scale, 1.6 * scale, 0.6 * scale),
          metalMaterial
        );
        torso.position.y = 1.3 * scale;
        torso.castShadow = true;
        robot.add(torso);
        
        // Head
        const head = new THREE.Mesh(
          new THREE.SphereGeometry(0.5 * scale, 16, 16),
          metalMaterial
        );
        head.position.y = 2.6 * scale;
        head.castShadow = true;
        robot.add(head);
        
        // Visor/eye with glow
        const visor = new THREE.Mesh(
          new THREE.BoxGeometry(0.6 * scale, 0.15 * scale, 0.1 * scale),
          accentMaterial
        );
        visor.position.set(0, 2.6 * scale, 0.5 * scale);
        robot.add(visor);
        
        robot.position.set(x, 0, z);
        robot.userData.baseRotationY = robot.rotation.y;
        return robot;
      };
      
      // Add multiple robots in background - spread around
      const robot1 = createRobot(-80, -120, 1.2, 0x00d4ff);
      scene.add(robot1);
      
      const robot2 = createRobot(80, -130, 1.4, 0xff6b9d);
      scene.add(robot2);
      
      const robot3 = createRobot(-40, -150, 1, 0xffd700);
      scene.add(robot3);
      
      const robot4 = createRobot(40, -140, 1.1, 0x06d6a0);
      scene.add(robot4);
      
      // Add lab equipment - beakers with liquid
      const createBeaker = (x, y, z, color, liquidColor) => {
        const group = new THREE.Group();
        
        // Beaker body
        const beaker = new THREE.Mesh(
          new THREE.ConeGeometry(0.5, 2, 12),
          new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            metalness: 0.3,
            roughness: 0.6,
            transparent: true,
            opacity: 0.6
          })
        );
        group.add(beaker);
        
        // Liquid inside
        const liquid = new THREE.Mesh(
          new THREE.CylinderGeometry(0.4, 0.4, 1.2, 12),
          new THREE.MeshStandardMaterial({
            color: liquidColor || color,
            emissive: liquidColor || color,
            emissiveIntensity: 0.4,
            transparent: true,
            opacity: 0.8
          })
        );
        liquid.position.y = -0.4;
        group.add(liquid);
        
        group.position.set(x, y, z);
        group.castShadow = true;
        scene.add(group);
        return group;
      };
      
      // Create beakers scattered around
      createBeaker(-70, 5, -80, 0xff6b9d, 0xff1493);
      createBeaker(-50, 5, -100, 0x00d4ff, 0x0099ff);
      createBeaker(-30, 5, -90, 0xffd700, 0xffaa00);
      createBeaker(30, 5, -100, 0x06d6a0, 0x00ff88);
      createBeaker(50, 5, -85, 0xff6b9d, 0xff1493);
      createBeaker(70, 5, -95, 0x00d4ff, 0x0099ff);
      
      // Potion orbs floating in air
      const createOrbParticles = () => {
        const orbs = [];
        for (let i = 0; i < 15; i++) {
          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(0.3, 16, 16),
            new THREE.MeshStandardMaterial({
              color: [0xff6b9d, 0x00d4ff, 0xffd700, 0x06d6a0][i % 4],
              emissive: [0xff6b9d, 0x00d4ff, 0xffd700, 0x06d6a0][i % 4],
              emissiveIntensity: 0.7,
              metalness: 0.5
            })
          );
          orb.position.set(
            (Math.random() - 0.5) * 150,
            10 + Math.random() * 20,
            -60 - Math.random() * 60
          );
          orb.userData.startPos = orb.position.clone();
          orb.userData.time = Math.random() * Math.PI * 2;
          scene.add(orb);
          orbs.push(orb);
        }
        return orbs;
      };
      
      const orbs = createOrbParticles();
      
      // Create interactive menu buttons as large 3D planes
      const menuButtons = [];
      
      const createMenuButton = (text, x, y, z, onClick, color = 0x00ff00) => {
        const button = new THREE.Group();
        button.position.set(x, y, z);
        
        // Button background box (clickable area)
        const bgBox = new THREE.Mesh(
          new THREE.BoxGeometry(8, 2.5, 0.3),
          new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.4,
            metalness: 0.8,
            roughness: 0.2
          })
        );
        bgBox.castShadow = true;
        bgBox.receiveShadow = true;
        button.add(bgBox);
        
        // Button border highlight
        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(bgBox.geometry),
          new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 3 })
        );
        button.add(edges);
        
        button.userData = {
          onClick: onClick,
          color: color,
          isButton: true,
          originalScale: 1
        };
        
        scene.add(button);
        menuButtons.push({ group: button, mesh: bgBox });
        return button;
      };
      
      // Create menu buttons - simple and clear
      const startGameButton = createMenuButton('NEW GAME', 0, 12, -40, () => {
        startGame();
      }, 0x00ff00);
      
      const continueButton = createMenuButton('CONTINUE', 0, 8, -40, () => {
        // Load saved game
        startGame();
      }, 0xffd700);
      
      const optionsButton = createMenuButton('OPTIONS', 0, 4, -40, () => {
        // Show options
        startGame();
      }, 0xff6b9d);
      
      // Camera positioning
      camera.position.set(0, 20, 50);
      camera.lookAt(0, 15, -40);
      
      // Animation loop
      let time = 0;
      const startGame = () => {
        // Transition to game
        onStart();
      };
      
      // Raycaster for mouse clicks on 3D buttons
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();
      
      const onMouseClick = (event) => {
        // Calculate mouse position in normalized device coordinates
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        
        // Update the picking ray with the camera and mouse position
        raycaster.setFromCamera(mouse, camera);
        
        // Calculate objects intersecting the picking ray
        const intersects = raycaster.intersectObjects(
          menuButtons.map(b => b.mesh),
          true
        );
        
        if (intersects.length > 0) {
          // Find which button was clicked
          const clickedMesh = intersects[0].object;
          const buttonData = menuButtons.find(b => b.mesh === clickedMesh);
          if (buttonData && buttonData.group.userData.onClick) {
            buttonData.group.userData.onClick();
          }
        }
      };
      
      renderer.domElement.addEventListener('click', onMouseClick);
      
      // Keyboard input
      const keyHandler = (e) => {
        if (e.key === 'Enter') startGame();
      };
      document.body.addEventListener('keydown', keyHandler);
      
      // Return game object
      return {
        update(dt) {
          time += dt;
          
          // Animate robots - rotate and move slightly
          if (robot1) {
            robot1.rotation.y += 0.01;
            robot1.position.y = Math.sin(time * 0.5) * 1;
          }
          if (robot2) {
            robot2.rotation.y -= 0.015;
            robot2.position.y = Math.cos(time * 0.5) * 1.2;
          }
          if (robot3) {
            robot3.rotation.y += 0.012;
            robot3.position.y = Math.sin(time * 0.5 + 2) * 0.8;
          }
          if (robot4) {
            robot4.rotation.y -= 0.011;
            robot4.position.y = Math.cos(time * 0.5 + 2) * 1;
          }
          
          // Animate title text - bob and rotate
          textGroup.rotation.y = Math.sin(time * 0.3) * 0.3;
          textGroup.position.y = 25 + Math.sin(time * 0.5) * 3;
          
          // Animate orbs - float and move
          orbs.forEach((orb, i) => {
            orb.position.x = orb.userData.startPos.x + Math.sin(time * 0.5 + i) * 5;
            orb.position.y = orb.userData.startPos.y + Math.cos(time * 0.4 + i * 0.3) * 4;
            orb.position.z = orb.userData.startPos.z + Math.sin(time * 0.3 + i * 0.5) * 3;
            orb.rotation.x += 0.01;
            orb.rotation.y += 0.015;
          });
          
          // Pulsing button glow and hover effects
          menuButtons.forEach((btn, i) => {
            const material = btn.mesh.material;
            if (material.emissiveIntensity) {
              material.emissiveIntensity = 0.4 + Math.sin(time * 3 + i * Math.PI / 3) * 0.4;
            }
            // Slight bob animation
            btn.group.position.y += Math.sin(time * 2 + i) * 0.005;
          });
          
          // Animate lights
          neonLight1.position.x = -60 + Math.sin(time * 0.3) * 10;
          neonLight2.position.x = 60 + Math.cos(time * 0.3) * 10;
        },
        end() {
          renderer.domElement.removeEventListener('click', onMouseClick);
          document.body.removeEventListener('keydown', keyHandler);
        }
      };
    }
  };
}
