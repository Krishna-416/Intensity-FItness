

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});


const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
  spans[1].style.opacity   = navLinks.classList.contains('open') ? '0' : '1';
  spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Counter animation on hero stats ───────
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + (target >= 50 ? '+' : '');
  }, 16);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

// ── Scroll reveal ─────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.muscle-card, .ex-card, .gym-ex, .program-card, .tip-card, .day-card'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ── Workout tabs ──────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const tabId = this.dataset.tab;
    const container = this.closest('section');

    container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    container.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    this.classList.add('active');
    const target = document.getElementById(tabId);
    if (target) target.classList.add('active');
  });
});

// ── Muscle Modal Data ─────────────────────
const muscleData = {
  chest: {
    title: 'CHEST',
    subtitle: 'Pectoralis Major & Pectoralis Minor',
    color: '#00E5FF',
    anatomy: 'The pectoralis major is a large fan-shaped muscle divided into clavicular (upper) and sternal (lower) heads. It adducts and medially rotates the arm. The pectoralis minor lies beneath it, protracting and stabilizing the scapula.',
    exercises: ['Barbell Bench Press', 'Incline Dumbbell Press', 'Decline Bench Press', 'Cable Fly', 'Dumbbell Fly', 'Push-Ups', 'Chest Dips'],
    homeExercises: ['Push-Ups', 'Wide Push-Ups', 'Diamond Push-Ups', 'Decline Push-Ups', 'Clap Push-Ups'],
    tips: ['Squeeze your pecs at the top of each rep', 'Use full ROM for maximum stretch and contraction', 'Vary angles (incline/flat/decline) to hit all fibers', 'The upper chest often lags — prioritize incline work'],
    frequency: '2× per week',
    recovery: '48–72 hours'
  },
  back: {
    title: 'BACK',
    subtitle: 'Latissimus Dorsi, Rhomboids, Trapezius, Erector Spinae',
    color: '#FF6B35',
    anatomy: 'The latissimus dorsi is the largest back muscle, responsible for shoulder adduction and extension. The trapezius spans neck to mid-back, controlling scapular movement. Rhomboids retract the scapula, while erector spinae maintain spine extension.',
    exercises: ['Deadlift', 'Pull-Ups / Chin-Ups', 'Bent-Over Row', 'Lat Pulldown', 'Seated Cable Row', 'T-Bar Row', 'Single-Arm DB Row', 'Face Pulls'],
    homeExercises: ['Pull-Ups', 'Inverted Rows', 'Superman Hold', 'Reverse Snow Angels', 'Door Rows'],
    tips: ['Pull with elbows, not hands — imagine elbows to pockets', 'Maintain neutral spine on all rows', 'Full stretch at start of every pull movement', 'Train back with slightly higher volume than chest'],
    frequency: '2× per week',
    recovery: '48–72 hours'
  },
  shoulders: {
    title: 'SHOULDERS',
    subtitle: 'Anterior, Lateral & Posterior Deltoid',
    color: '#A855F7',
    anatomy: 'The deltoid has three distinct heads. The anterior head handles front raises and pressing. The lateral (middle) head creates shoulder width and is targeted by lateral raises. The posterior head is often undertrained and critical for posture and shoulder health.',
    exercises: ['Overhead Press', 'Lateral Raises', 'Front Raises', 'Face Pulls', 'Arnold Press', 'Rear Delt Fly', 'Upright Row', 'Cable Lateral Raise'],
    homeExercises: ['Pike Push-Ups', 'Handstand Push-Ups', 'Lateral Raises (Bottles)', 'Band Pull-Aparts', 'Arm Circles'],
    tips: ['Rear delts are chronically undertrained — add face pulls every session', 'Lateral raises: lead with elbow, not wrist', 'Press from chin height — not from behind the neck', 'Train rear delts 2–3× more than front delts'],
    frequency: '2× per week',
    recovery: '48 hours'
  },
  arms: {
    title: 'ARMS',
    subtitle: 'Biceps Brachii, Triceps Brachii, Forearms',
    color: '#F59E0B',
    anatomy: 'The biceps has a long head (outer) and short head (inner), and is primarily a supinator and elbow flexor. The triceps (three heads: long, lateral, medial) make up ~⅔ of upper arm mass. Forearms include flexors and extensors for grip strength.',
    exercises: ['Barbell Curl', 'Hammer Curl', 'Incline Dumbbell Curl', 'Skull Crushers', 'Tricep Dips', 'Cable Pushdown', 'Overhead Tricep Extension', 'Preacher Curl', 'Wrist Curls'],
    homeExercises: ['Chair Tricep Dips', 'Close-Grip Push-Ups', 'Diamond Push-Ups', 'Reverse Curls', 'Dead Hangs (forearm)'],
    tips: ['Triceps make up more arm mass than biceps — don\'t neglect them', 'Control the eccentric (lowering) phase on curls', 'For bicep peak: incline curls stretch the long head more', 'Train forearms 2× a week with wrist curls and dead hangs'],
    frequency: '2–3× per week',
    recovery: '48 hours'
  },
  core: {
    title: 'CORE',
    subtitle: 'Rectus Abdominis, Obliques, Transverse Abdominis, Lower Back',
    color: '#10B981',
    anatomy: 'The rectus abdominis ("six-pack") runs vertically along the front of the abdomen. External and internal obliques handle rotation and lateral flexion. The transverse abdominis acts as a natural weight belt. Together they protect the spine and transfer force between upper and lower body.',
    exercises: ['Plank Variations', 'Cable Crunches', 'Leg Raises', 'Russian Twists', 'Ab Wheel Rollout', 'Side Plank', 'Hanging Knee Raises', 'Dead Bugs'],
    homeExercises: ['Plank Hold', 'Side Plank', 'Bicycle Crunches', 'Leg Raises', 'Mountain Climbers', 'V-Sit', 'L-Sit', 'Flutter Kicks'],
    tips: ['Abs are made in the kitchen — visible abs = low body fat', 'Train core with anti-extension and anti-rotation, not just crunches', 'The deep core (TA) is best trained with breathing exercises', 'Core should be trained 3–4× per week — it recovers faster'],
    frequency: '3–4× per week',
    recovery: '24–48 hours'
  },
  legs: {
    title: 'LEGS',
    subtitle: 'Quadriceps, Hamstrings, Adductors, Calves',
    color: '#EF4444',
    anatomy: 'The quadriceps (4 muscles) extend the knee and are the largest muscle group in the body. Hamstrings flex the knee and extend the hip — crucial for athleticism. Adductors draw the leg inward and stabilize during movement. Calves plantarflex the foot.',
    exercises: ['Barbell Squat', 'Romanian Deadlift', 'Leg Press', 'Hack Squat', 'Leg Extension', 'Lying Leg Curl', 'Walking Lunges', 'Bulgarian Split Squat', 'Calf Raises'],
    homeExercises: ['Bodyweight Squat', 'Pistol Squat', 'Jump Squat', 'Reverse Lunge', 'Step-Ups', 'Nordic Curl', 'Single-Leg Calf Raise'],
    tips: ['Don\'t skip leg day — legs are half your body', 'Squats past parallel are safe AND better for development', 'Hamstrings respond best to stretch-focused loading (RDLs)', 'Calves need high volume and full range of motion'],
    frequency: '2× per week',
    recovery: '72 hours'
  },
  glutes: {
    title: 'GLUTES',
    subtitle: 'Gluteus Maximus, Medius & Minimus',
    color: '#EC4899',
    anatomy: 'The gluteus maximus is the largest muscle in the body, extending the hip and externally rotating the thigh. The gluteus medius abducts the hip and stabilizes the pelvis during walking. The gluteus minimus assists abduction. Strong glutes are critical for posture, athleticism and injury prevention.',
    exercises: ['Hip Thrusts', 'Barbell Glute Bridge', 'Bulgarian Split Squat', 'Cable Kickback', 'Sumo Deadlift', 'Step-Ups', 'Clamshells (Resistance Band)', 'Abductor Machine'],
    homeExercises: ['Glute Bridge', 'Hip Thrust (on couch)', 'Donkey Kicks', 'Fire Hydrants', 'Sumo Squat', 'Curtsy Lunge', 'Resistance Band Walks'],
    tips: ['Hip thrusts > squats for direct glute activation', 'Posterior pelvic tilt at the top of hip thrusts maximizes contraction', 'Medius exercises (clamshells, band walks) prevent knee valgus', 'Glutes respond well to metabolic stress — add burnout sets'],
    frequency: '2–3× per week',
    recovery: '48–72 hours'
  },
  calves: {
    title: 'CALVES',
    subtitle: 'Gastrocnemius & Soleus',
    color: '#06B6D4',
    anatomy: 'The gastrocnemius has two heads and is visible as the bulge on the back of the lower leg — it crosses both the knee and ankle. The soleus lies beneath it and is more active when the knee is bent. Both muscles plantarflex the foot; soleus is primarily a postural muscle.',
    exercises: ['Standing Calf Raise', 'Seated Calf Raise', 'Leg Press Calf Raise', 'Donkey Calf Raise', 'Single-Leg Calf Raise'],
    homeExercises: ['Bodyweight Calf Raises', 'Single-Leg Calf Raises', 'Jump Rope', 'Towel Calf Raise', 'Wall Calf Stretch'],
    tips: ['Calves are the most undertrained muscle — genetics matter but so does effort', 'Full stretch at the bottom is non-negotiable', 'Seated raises target soleus more; standing targets gastroc', 'High reps (15–25) with slow tempo work well for calves'],
    frequency: '3–4× per week',
    recovery: '24–48 hours'
  }
};

// ── Open Modal ────────────────────────────
function openMuscleModal(muscle) {
  const data    = muscleData[muscle];
  const overlay = document.getElementById('muscle-modal');
  const content = document.getElementById('modal-content');

  content.innerHTML = `
    <p class="modal-subtitle" style="color: ${data.color}">${data.subtitle}</p>
    <h2 class="modal-muscle-title">${data.title}</h2>

    <div class="modal-section">
      <h4>Anatomy</h4>
      <p class="modal-anatomy-note">${data.anatomy}</p>
    </div>

    <div class="modal-section">
      <h4>Top Gym Exercises</h4>
      <div class="modal-exercises">
        ${data.exercises.map(ex => `<span class="modal-ex-pill">${ex}</span>`).join('')}
      </div>
    </div>

    <div class="modal-section">
      <h4>Home Exercises</h4>
      <div class="modal-exercises">
        ${data.homeExercises.map(ex => `<span class="modal-ex-pill" style="border-color: rgba(255,107,53,0.3)">${ex}</span>`).join('')}
      </div>
    </div>

    <div class="modal-section">
      <h4>Training Tips</h4>
      <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.6rem;">
        ${data.tips.map(tip => `
          <li style="font-size: 0.85rem; color: #D8E1EE; display: flex; gap: 0.6rem; align-items: flex-start;">
            <span style="color: ${data.color}; flex-shrink: 0; font-size: 1rem;">✓</span>
            ${tip}
          </li>
        `).join('')}
      </ul>
    </div>

    <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; margin-top: 1rem; padding: 1rem; background: #1B2332; border-radius: 8px; border: 1px solid #1E2D3D;">
      <div>
        <p style="font-size: 0.7rem; letter-spacing: 2px; color: #6B7A93; text-transform: uppercase; margin-bottom: 3px;">Training Frequency</p>
        <p style="font-size: 0.9rem; color: ${data.color}; font-weight: 600;">${data.frequency}</p>
      </div>
      <div>
        <p style="font-size: 0.7rem; letter-spacing: 2px; color: #6B7A93; text-transform: uppercase; margin-bottom: 3px;">Recovery Time</p>
        <p style="font-size: 0.9rem; color: #FF6B35; font-weight: 600;">${data.recovery}</p>
      </div>
    </div>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMuscleModal(e) {
  if (e && e.target !== document.getElementById('muscle-modal') && !e.target.classList.contains('modal-close')) return;
  document.getElementById('muscle-modal').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('muscle-modal').classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ── Smooth active nav highlight on scroll ──
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === `#${entry.target.id}`) {
          a.style.color = 'var(--clr-cyan)';
        }
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => navObserver.observe(s));

// ── Muscle card SVG pulse on hover ────────
document.querySelectorAll('.muscle-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    const svgEls = card.querySelectorAll('ellipse, path, circle, rect');
    svgEls.forEach(el => {
      const fill = el.getAttribute('fill');
      if (fill && fill !== 'none') {
        el.style.transition = 'opacity 0.3s';
        el.style.opacity = '0.45';
      }
    });
  });
  card.addEventListener('mouseleave', () => {
    const svgEls = card.querySelectorAll('ellipse, path, circle, rect');
    svgEls.forEach(el => el.style.opacity = '');
  });
});

// ── Gym exercise expand/collapse detail ───
document.querySelectorAll('.gym-ex').forEach(ex => {
  ex.style.cursor = 'pointer';
  const tipBox = ex.querySelector('.tip-box');
  if (tipBox) {
    tipBox.style.display = 'none';
    ex.addEventListener('click', () => {
      const isOpen = tipBox.style.display !== 'none';
      document.querySelectorAll('.tip-box').forEach(t => t.style.display = 'none');
      document.querySelectorAll('.gym-ex-num').forEach(n => n.style.color = '');
      if (!isOpen) {
        tipBox.style.display = 'block';
        tipBox.style.animation = 'fadeIn 0.3s ease';
        ex.querySelector('.gym-ex-num').style.color = 'var(--clr-cyan)';
      }
    });
  }
});

// ── Day card collapse toggle ───────────────
document.querySelectorAll('.day-header').forEach(header => {
  header.style.cursor = 'pointer';
  header.addEventListener('click', () => {
    const exercises = header.nextElementSibling;
    if (!exercises) return;
    const isHidden = exercises.style.display === 'none';
    exercises.style.display = isHidden ? 'block' : 'none';
    const indicator = header.querySelector('.collapse-indicator');
    if (indicator) indicator.textContent = isHidden ? '−' : '+';
  });

  // Add collapse indicator
  const indicator = document.createElement('span');
  indicator.className = 'collapse-indicator';
  indicator.textContent = '−';
  indicator.style.cssText = 'margin-left: auto; font-size: 1.2rem; color: var(--clr-muted); font-family: var(--ff-body)';
  header.appendChild(indicator);
});

console.log('%c🏋️ IRONFORM — Loaded', 'color: #00E5FF; font-size: 14px; font-weight: bold;');
