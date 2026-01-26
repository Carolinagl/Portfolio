document.addEventListener('DOMContentLoaded', () => {

  /*VIews*/
  const views = document.querySelectorAll('.view');

  function showView(viewId) {
    views.forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
  }

  /*click al logo para volver*/
  document.getElementById('home-link').addEventListener('click', (e) => {
    e.preventDefault();
    showView('index-view');
  });

  /*CV**/
  document.getElementById('cv-link').addEventListener('click', (e) => {
    e.preventDefault();
    showView('cv-view');
  });

  /*info el html en java*/
  const projectsData = {
    1: { 
      title: "Accesgrip Temi con fundación Laonce",
      description: `
        La Fundación ONCE, a través del programa ACCESSROBOTS impulsa el uso de la robótica asistencial 
        para mejorar la accesibilidad en entornos públicos.<br><br>
        Se plantea el uso del robot Temi, un asistente autónomo capaz de guiar y acompañar a los usuarios 
        en sus desplazamientos dentro de hospitales u otros espacios complejos.<br><br>
        <strong>Se propone crear un sistema de agarre accesible que se acople al robot Temi.</strong>
      `,
      images: [
        "img/project1-1.png",
        "img/project1-2.JPG",
        "img/project1-3.PNG"
      ]
    },
    2: {
      title: "Concept car Raya",
      description: `
        RAYA es un proyecto de diseño de concept car inspirado en la manta raya, un animal cuya estructura y fluidez han servido como base para generar formas dinámicas y orgánicas en la parte delantera del coche.<br><br>
         Este concepto no solo explora una estética biomórfica, sino que también traduce esas formas naturales en un diseño agresivo y veloz, acorde con la identidad de un coche eléctrico deportivo.

      `,
      images: [
        "img/project2-1.jpg",
        "img/project2-2.jpg",
        "img/project2-3.jpg",
        "img/project2-4.JPG",
        "img/project2-5.JPG",
        "img/project2-6.jpg",
        "img/project2-7.JPG"
      ]
    },
    3: {
      title: "Taburete Trim",
      description: `
        El reto consiste en diseñar un taburete formado por tres o cuatro piezas planas del mismo grosor, ensambladas sin tornillos ni elementos externos.<br><br>
        <strong>De esto nace la idea de diseñar un taburete donde las piezas que normalmente se descartan se convierten en la propia estructura del producto</strong> <br><br>TRIM se origina a partir de una tabla de madera, y como su nombre implica, de los cortes que se realizan se obtienen todas las piezas que conforman el taburete en sí. Este enfoque garantiza la mayor portabilidad y ligereza posibles.
      `,
      images: [
        "img/project3-1.png",
        "img/project3-2.png"
      ]
    }
  };

  let currentProjectImages = [];
  let currentImageIndex = 0;

  const projectLinks = document.querySelectorAll('.work a[data-project]');
  projectLinks.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const id = el.getAttribute('data-project');
      openProject(id);
    });
  });

  function openProject(id) {
    const project = projectsData[id];
    if (!project) return;

    document.getElementById('project-title').textContent = project.title;
    document.getElementById('project-description').innerHTML = project.description;

    /*imagenes */
    currentProjectImages = [];
    currentImageIndex = 0;

    project.images.forEach(src => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        if (!currentProjectImages.includes(src)) {
          currentProjectImages.push(src);
          if (currentProjectImages.length === 1) {
            document.getElementById('project-image').src = src;
          }
        }
      };
      img.onerror = () => {
        console.warn(`Imagen no encontrada: ${src}`);
      };
    });

    showView('project-view');
  }

  /* boton para paasar */
  document.querySelector('.next').addEventListener('click', () => {
    if (!currentProjectImages.length) return;
    currentImageIndex = (currentImageIndex + 1) % currentProjectImages.length;
    document.getElementById('project-image').src = currentProjectImages[currentImageIndex];
  });

  document.querySelector('.prev').addEventListener('click', () => {
    if (!currentProjectImages.length) return;
    currentImageIndex =
      (currentImageIndex - 1 + currentProjectImages.length) % currentProjectImages.length;
    document.getElementById('project-image').src = currentProjectImages[currentImageIndex];
  });

  /*circulitos nivel*/
  const tools = document.querySelectorAll('.tool');

  tools.forEach(tool => {
    const circles = tool.querySelectorAll('.circle');
    const level = parseInt(tool.dataset.level);

    tool.addEventListener('mouseenter', () => {
      circles.forEach((circle, i) => {
        circle.style.backgroundColor = (i < level) ? "#e13aa7ff" : "#ccccccff";
      });
    });

    tool.addEventListener('mouseleave', () => {
      circles.forEach(circle => circle.style.backgroundColor = "#ccc");
    });
  });

/* rastro ratón */
const trailContainer = document.createElement('div');
trailContainer.style.position = 'fixed';
trailContainer.style.top = 0;
trailContainer.style.left = 0;
trailContainer.style.width = '100%';
trailContainer.style.height = '100%';
trailContainer.style.pointerEvents = 'none';
trailContainer.style.overflow = 'visible';
document.body.appendChild(trailContainer);

function getTrailColor() {
  /*inicio y CV rosa */
  if (document.getElementById('index-view').classList.contains('active') ||
      document.getElementById('cv-view').classList.contains('active')) {
    return 'rgba(191, 51, 147, 0.6)';
  }

  /*proyectos */
  if (document.getElementById('project-view').classList.contains('active')) {
    const title = document.getElementById('project-title').textContent;

    if (title.includes('Accesgrip Temi')) return 'rgba(96, 85, 85, 0.6)';   
    if (title.includes('Concept car Raya')) return 'rgba(12, 41, 95, 0.6)'; 
    if (title.includes('Taburete Trim')) return 'rgba(104, 63, 22, 0.6)'; 
  }

  
  return 'rgba(56, 36, 169, 0.6)';
}

document.addEventListener('mousemove', (e) => {
  const trail = document.createElement('div');
  trail.classList.add('trail-shape');

  trail.style.background = getTrailColor();

  trail.style.left = (e.clientX + (Math.random() - 0.5) * 10) + 'px';
  trail.style.top = (e.clientY + (Math.random() - 0.5) * 10) + 'px';

  trailContainer.appendChild(trail);

  setTimeout(() => {
    trail.remove();
  }, 800);
});

});
