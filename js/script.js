// ===== LOGIN =====
function checkLogin() {
  const username = document.getElementById('username')?.value.trim().toLowerCase();
  const password = document.getElementById('password')?.value.trim();
  const errorMsg = document.getElementById('errorMsg');

  // Update these with the real credentials
  const correctName = 'bhavana';
  const correctPassword = 'naana';

  if (username === correctName && password === correctPassword) {
    window.location.href = 'home.html';
  } else {
    if (errorMsg) {
      errorMsg.textContent = '❌ Wrong name or password. Try again!';
    }
  }
}

// ===== QUIZ =====
function checkQuiz() {
  // Update these with the correct answers
  const answers = {
    q1: 'biriyani',
    q2: 'thangoo',
    q3: 'naana',
    q4: 'jan 5 2026',
    q5: '1000'
  };

  let allCorrect = true;

  for (const [name, correct] of Object.entries(answers)) {
    const selected = document.querySelector(`input[name="${name}"]:checked`);
    if (!selected || selected.value !== correct) {
      allCorrect = false;
      break;
    }
  }

  const result = document.getElementById('quizResult');
  if (allCorrect) {
    result.textContent = '🎉 Amazing! You know me so well!';
    result.style.color = '#ff85a1';
    setTimeout(() => {
      window.location.href = 'gift.html';
    }, 1200);
  } else {
    result.textContent = '❌ Some answers are wrong. Try again! 💕';
    result.style.color = '#ff6b8a';
  }
}

// ===== THREE.JS BACKGROUND (Login page) =====
if (document.getElementById('bg3d') && typeof THREE !== 'undefined') {
  const container = document.getElementById('bg3d');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const particles = [];
  const geometry = new THREE.SphereGeometry(0.05, 6, 6);
  const material = new THREE.MeshBasicMaterial({ color: 0xff6b8a });

  for (let i = 0; i < 80; i++) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 10
    );
    scene.add(mesh);
    particles.push({ mesh, speed: Math.random() * 0.005 + 0.002 });
  }

  camera.position.z = 8;

  function animate() {
    requestAnimationFrame(animate);
    particles.forEach(p => {
      p.mesh.position.y += p.speed;
      if (p.mesh.position.y > 10) p.mesh.position.y = -10;
    });
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}