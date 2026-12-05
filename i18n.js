/* ===========================================================
   Laura Rosero — i18n + shared behaviour
   All copy lives here so every page can switch ES <-> EN.
=========================================================== */

const STRINGS = {
  es: {
    nav_home: "Inicio",
    nav_about: "Sobre mí",
    nav_portfolio: "Portafolio",
    nav_contact: "Contacto",
    nav_cta: "Escríbeme",

    hero_eyebrow: "Diseño + comunicación",
    hero_title: "Laura Rosero\nChavarriaga",
    hero_lede: "Diseñadora gráfica y comunicadora social. Identidad de marca, diseño editorial y contenido digital.",
    hero_btn_work: "Ver portafolio",
    hero_btn_contact: "Hablemos",
    hero_tag: "Rionegro, Antioquia\nDisponible para proyectos",

    services_strip: "Branding · Diseño editorial · Contenido digital · Comunicación institucional · UX/UI",

    work_eyebrow: "Trabajo seleccionado",
    work_title: "Proyectos recientes.",
    work_desc: "Una muestra de identidades de marca, campañas y piezas editoriales que he desarrollado para empresas, entidades públicas y emprendimientos.",
    work_view_all: "Ver todo el portafolio →",

    method_eyebrow: "Cómo trabajo",
    method_title: "El método.",
    method_desc: "Diseño acompañado de estrategia, para marcas que quieren crecer con coherencia.",
    method_1_title: "Estratégico.",
    method_1_desc: "Cada pieza responde a un objetivo de marca, no solo a una tendencia visual.",
    method_2_title: "Cercano y claro.",
    method_2_desc: "Comunico ideas complejas de forma simple, tanto en el diseño como en el texto.",
    method_3_title: "Centrado en las personas.",
    method_3_desc: "Integro diseño, comunicación y experiencia de usuario alrededor de quien recibe el mensaje.",
    method_4_title: "De punta a punta.",
    method_4_desc: "Desde el concepto de marca hasta la pieza final lista para imprimir o publicar.",

    cta_band_title: "¿Tienes un proyecto en mente?",
    cta_band_btn: "Conversemos",

    about_eyebrow: "Sobre mí",
    about_title: "Laura Rosero\nChavarriaga",
    about_p1: "Comunicadora Social y especialista en Diseño Publicitario en Contenidos Digitales, con experiencia en comunicación institucional, branding, diseño gráfico y desarrollo de contenidos digitales.",
    about_p2: "He participado en proyectos de comunicación pública, marca ciudad y posicionamiento de marca, integrando estrategia, creatividad y diseño para construir identidades visuales y fortalecer la comunicación de las organizaciones con sus audiencias.",
    about_p3: "Cuento con experiencia en el desarrollo de identidades visuales y Brand Kits, diseño de campañas publicitarias y promocionales, creación de piezas gráficas para medios digitales e impresos y gestión de recursos visuales. También incorporo herramientas de inteligencia artificial para la generación y edición de imágenes, como parte de mis procesos creativos.",
    about_location: "📍 Rionegro / Medellín, Colombia",

    edu_title: "Educación",
    edu_1_when: "2024",
    edu_1_title: "Especialista en Diseño Publicitario en Contenidos Digitales",
    edu_1_where: "Universidad Autónoma de Occidente",
    edu_2_when: "2014 – 2019",
    edu_2_title: "Comunicadora Social",
    edu_2_where: "Universidad Católica de Oriente",
    edu_3_when: "2026",
    edu_3_title: "Diplomado en Diseño de Experiencias UX/UI",
    edu_3_where: "Universidad Pontificia Bolivariana",
    edu_4_when: "2020 – 2021",
    edu_4_title: "Técnica por Competencias en Diseño Gráfico",
    edu_4_where: "Politécnico ASDI",

    exp_title: "Experiencia",
    fomo_s_billboard: "Valla publicitaria",
    fomo_s_mini: "Valla en miniatura",
    fomo_s_booth: "Boletería y cartel de tickets",
    fomo_s_wall: "Muro navideño para fotos",
    fomo_s_flyers: "Flyers",
    fomo_s_rollup: "Roll-up de próximos festivales",
    fomo_s_sf: "Cartel de festivales de South Florida",
    fomo_s_flyer27: "Flyer Fomo Festivals",
    fomo_s_onsite: "Cartel de festivales",
    fomo_s_social: "Contenido redes sociales",
    art_sub: "Empresa organizadora de festivales",
    art_s_banners: "Banners de check-in y expositores",
    art_s_access: "Banner de acceso para expositores",
    art_s_setup: "Ambientación en Earth Expo Center",
    bounce_sister: "Empresa hermana de Fomo Festivals",
    bounce_s_flyer: "Flyer de alquileres",
    bounce_s_cover: "Portada del carrusel",
    svc_1: "Branding",
    svc_2: "Diseño editorial",
    svc_3: "Contenido digital",
    svc_4: "Comunicación institucional",
    svc_5: "UX/UI",
    fomo_when: "Abr. 2026 — Presente",
    fomo_title: "Diseñadora Gráfica Independiente",
    fomo_where: "Fomo Festivals, EE. UU.",
    client_fomo_desc: "Diseño la comunicación visual de los festivales de Fomo Festivals, en Estados Unidos: piezas publicitarias, flyers, banners, carteles y señalización, material impreso y digital, contenido para redes sociales y campañas publicitarias y promocionales. También desarrollo identidad visual y Brand Kits, aplico y mantengo la identidad visual de las marcas, y actualizo y corrijo piezas gráficas. Adapto y redimensiono los diseños para cada formato, preparo los archivos para impresión y medios digitales, genero y edito imágenes con inteligencia artificial, organizo y gestiono los recursos gráficos, y desarrollo propuestas creativas y conceptos visuales.",
    fomo_f1: "Diseño de piezas publicitarias",
    fomo_f2: "Desarrollo de identidad visual y Brand Kits",
    fomo_f3: "Diseño de contenido para redes sociales",
    fomo_f4: "Diseño de material impreso y digital",
    fomo_f5: "Diseño de flyers, banners, carteles y señalización",
    fomo_f6: "Generación y edición de imágenes con inteligencia artificial",
    fomo_f7: "Adaptación y redimensionamiento de diseños",
    fomo_f8: "Preparación de archivos para impresión y medios digitales",
    fomo_f9: "Aplicación y mantenimiento de la identidad visual de las marcas",
    fomo_f10: "Actualización y corrección de piezas gráficas",
    fomo_f11: "Diseño de campañas publicitarias y promocionales",
    fomo_f12: "Organización y gestión de recursos gráficos",
    fomo_f13: "Desarrollo de propuestas creativas y conceptos visuales",
    exp_1_when: "Oct. 2025 — Presente",
    exp_1_title: "Diseñadora Gráfica Independiente",
    exp_1_where: "Profesional independiente",
    exp_2_when: "Jun. 2024 — Oct. 2025",
    exp_2_title: "Diseñadora Gráfica",
    exp_2_where: "Tierra Querida S.A.S.",
    exp_3_when: "Jul. 2024 — Dic. 2024",
    exp_3_title: "Comunicadora Social",
    exp_3_where: "Alcaldía de Rionegro",
    exp_4_when: "Oct. 2022 — Dic. 2023",
    exp_4_title: "Diseñadora Gráfica",
    exp_4_where: "Alcaldía de Medellín",
    exp_5_when: "Feb. 2022 — Oct. 2022",
    exp_5_title: "Community Manager",
    exp_5_where: "Calzado Cosmos",
    exp_6_when: "Ene. 2021 — Jul. 2021",
    exp_6_title: "Aprendiz en Diseño Gráfico",
    exp_6_where: "Calcetines Crystal",
    exp_7_when: "Ago. 2018 — Dic. 2018",
    exp_7_title: "Practicante en Comunicación Social",
    exp_7_where: "Gobernación de Antioquia",

    tools_title: "Herramientas",
    tools_desc: "El software con el que trabajo día a día.",

    port_eyebrow: "Portafolio",
    port_title: "Proyectos.",
    port_desc: "Trabajo organizado por empresa: identidad de marca, contenido digital y aplicaciones para cada cliente.",
    port_independent: "Desde octubre de 2025 trabajo como diseñadora gráfica independiente, desarrollando identidad de marca, diseño editorial y comunicación estratégica para empresas y emprendimientos — acompañando cada proceso de construcción de marca con soluciones visuales alineadas a sus objetivos de posicionamiento.",

    filter_editorial: "Diseño editorial",
    tag_identity: "Identidad de marca",
    tag_applications: "Aplicaciones corporativas",
    tag_social: "Contenido digital",
    tag_illustration: "Ilustración",
    tag_redessociales: "Redes sociales",

    client_tierra_desc: "Cadena de hamburgueserías con presencia en Colombia. Lideré la evolución de su identidad visual, fortaleciendo su consistencia y posicionamiento en entornos físicos y digitales: desde el manual de marca hasta activaciones en punto de venta y participación en ferias del sector.",
    tierra_1_title: "Logotipo y manual de marca",
    tierra_2_title: "Vallas, vehículos y carné",
    tierra_3_title: "Piezas para nuevas sedes",
    tierra_4_title: "Campaña aniversario 5 años",

    client_rionegro_desc: "Como comunicadora social participé en la estrategia de Marca Ciudad Rionegro, fortaleciendo la identidad territorial y la conexión entre la administración municipal, la ciudadanía y los actores del territorio. Apoyé la planeación y ejecución de eventos de ciudad de alto impacto.",
    rionegro_1_title: "Organización y ejecución de eventos",
    rionegro_2_title: "Cobertura y registro de eventos institucionales",

    client_alaya_desc: "Escuela de equitación. Piezas de comunicación para clases y contenido de marca, además del portafolio de servicios de su línea social: el Plan Padrino.",
    alaya_1_title: "Redes sociales",
    alaya_2_title: "Redes sociales",
    alaya_social_1_title: "Portafolio Plan Padrino",

    client_viora_desc: "Estudio de arquitectura. Contenido digital para comunicar el proceso de diseño, la identidad de marca y los cinco símbolos que definen su filosofía de trabajo.",
    viora_1_title: "Redes sociales",
    viora_2_title: "Redes sociales",
    viora_3_title: "Redes sociales",
    viora_flipbook_btn: "Ver flipbook interactivo →",
    viora_flipbook_label: "Presentación de marca",
    viora_flipbook_title: "Portafolio de marca Viora Arquitectura",

    rpac_title: "Red de Prácticas Artísticas y Culturales",
    rpac_full_name: "Red de Prácticas Artísticas y Culturales | Alcaldía de Medellín",
    client_rpac_desc: "Alcaldía de Medellín. Identidad, aplicaciones corporativas, contenido digital, ilustración y diseño editorial para el programa Nos Mueve la Cultura.",
    rpac_1_title: "Exploración de línea gráfica",
    rpac_2_title: "Cuaderno, paraguas y merchandising",
    rpac_3_title: "Piezas para Instagram",
    rpac_4_title: "Diseño piezas gráficas redes sociales",
    rpac_5_title: "Serie ilustrada — llegada a Medellín",
    rpac_6_title: "Tiempos de Imaginar",

    client_unrespiro_desc: "Taller de bordado artesanal. Identidad de marca, materiales y contenido de producto.",
    unrespiro_1_title: "Logotipo y aplicaciones",
    unrespiro_2_title: "Producto y redes sociales",

    client_palacio_desc: "Restaurante con 40 años de trayectoria. Línea gráfica conmemorativa para publicidad exterior.",
    palacio_1_title: "Campaña 40 años",
    palacio_2_title: "Valla instalada en punto",

    editorial_1_title: "Diagramación de revistas anuales",
    editorial_2_title: "Portadas de revistas anuales",
    editorial_3_title: "Maquetación de páginas interiores",

    contact_eyebrow: "Contacto",
    contact_title: "Hablemos de tu\npróximo proyecto.",
    contact_desc: "Cuéntame qué estás construyendo. Respondo en 1–2 días hábiles.",
    contact_email_label: "Correo",
    contact_phone_label: "Teléfono / WhatsApp",
    contact_location_label: "Ubicación",
    contact_behance_label: "Behance",

    form_name: "Nombre",
    form_email: "Correo electrónico",
    form_message: "Cuéntame sobre tu proyecto",
    form_submit: "Enviar mensaje",
    form_note: "Este formulario abre tu cliente de correo con el mensaje listo para enviar.",

    footer_tagline: "Diseño gráfico + comunicación estratégica.",
    footer_rights: "Todos los derechos reservados.",
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_portfolio: "Portfolio",
    nav_contact: "Contact",
    nav_cta: "Get in touch",

    hero_eyebrow: "Design + communication",
    hero_title: "Laura Rosero\nChavarriaga",
    hero_lede: "Graphic designer and social communicator. Brand identity, editorial design and digital content.",
    hero_btn_work: "View portfolio",
    hero_btn_contact: "Let's talk",
    hero_tag: "Rionegro, Antioquia\nAvailable for projects",

    services_strip: "Branding · Editorial design · Digital content · Institutional communication · UX/UI",

    work_eyebrow: "Selected work",
    work_title: "Recent projects.",
    work_desc: "A sample of brand identities, campaigns and editorial pieces developed for companies, public institutions and small businesses.",
    work_view_all: "See full portfolio →",

    method_eyebrow: "How I work",
    method_title: "The method.",
    method_desc: "Design backed by strategy, for brands that want to grow with consistency.",
    method_1_title: "Strategic.",
    method_1_desc: "Every piece answers to a brand goal, not just a visual trend.",
    method_2_title: "Clear and approachable.",
    method_2_desc: "I communicate complex ideas simply, in both design and copy.",
    method_3_title: "People-centered.",
    method_3_desc: "I bring design, communication and user experience together around who receives the message.",
    method_4_title: "End to end.",
    method_4_desc: "From brand concept to the final file, ready to print or publish.",

    cta_band_title: "Have a project in mind?",
    cta_band_btn: "Let's talk",

    about_eyebrow: "About me",
    about_title: "Laura Rosero\nChavarriaga",
    about_p1: "Social Communicator and Advertising Design specialist in Digital Content, with experience in institutional communication, branding, graphic design and digital content development.",
    about_p2: "I've worked on public communication, city-branding and brand positioning projects, blending strategy, creativity and design to build visual identities and strengthen organizations' communication with their audiences.",
    about_p3: "I have experience developing visual identities and Brand Kits, designing advertising and promotional campaigns, creating graphic pieces for digital and print media, and managing visual assets. I also use artificial intelligence tools to generate and edit images as part of my creative process.",
    about_location: "📍 Rionegro / Medellín, Colombia",

    edu_title: "Education",
    edu_1_when: "2024",
    edu_1_title: "Specialization in Advertising Design for Digital Content",
    edu_1_where: "Universidad Autónoma de Occidente",
    edu_2_when: "2014 – 2019",
    edu_2_title: "Social Communicator",
    edu_2_where: "Universidad Católica de Oriente",
    edu_3_when: "2026",
    edu_3_title: "Diploma in UX/UI Experience Design",
    edu_3_where: "Universidad Pontificia Bolivariana",
    edu_4_when: "2020 – 2021",
    edu_4_title: "Technical Certificate in Graphic Design",
    edu_4_where: "Politécnico ASDI",

    exp_title: "Experience",
    fomo_s_billboard: "Billboard",
    fomo_s_mini: "Miniature billboard",
    fomo_s_booth: "Ticket booth and ticket sign",
    fomo_s_wall: "Christmas photo wall",
    fomo_s_flyers: "Flyers",
    fomo_s_rollup: "Upcoming festivals roll-up",
    fomo_s_sf: "South Florida festivals sign",
    fomo_s_flyer27: "Fomo Festivals flyer",
    fomo_s_onsite: "Festivals sign",
    fomo_s_social: "Social media content",
    art_sub: "Festival production company",
    art_s_banners: "Check-in and exhibitor banners",
    art_s_access: "Exhibitor access banner",
    art_s_setup: "Event setup at Earth Expo Center",
    bounce_sister: "Sister company of Fomo Festivals",
    bounce_s_flyer: "Rentals flyer",
    bounce_s_cover: "Carousel cover",
    svc_1: "Branding",
    svc_2: "Editorial design",
    svc_3: "Digital content",
    svc_4: "Institutional communication",
    svc_5: "UX/UI",
    fomo_when: "Apr 2026 — Present",
    fomo_title: "Independent Graphic Designer",
    fomo_where: "Fomo Festivals, USA",
    client_fomo_desc: "I design the visual communication for Fomo Festivals' festivals in the United States: advertising pieces, flyers, banners, posters and signage, print and digital material, social media content, and advertising and promotional campaigns. I also develop visual identities and Brand Kits, apply and maintain the brands' visual identity, and update and correct graphic pieces. I adapt and resize designs for each format, prepare files for print and digital media, generate and edit images with artificial intelligence, organize and manage graphic assets, and develop creative proposals and visual concepts.",
    fomo_f1: "Advertising piece design",
    fomo_f2: "Visual identity development and Brand Kits",
    fomo_f3: "Social media content design",
    fomo_f4: "Print and digital material design",
    fomo_f5: "Flyer, banner, poster and signage design",
    fomo_f6: "AI image generation and editing",
    fomo_f7: "Design adaptation and resizing",
    fomo_f8: "File preparation for print and digital media",
    fomo_f9: "Application and upkeep of brands' visual identity",
    fomo_f10: "Graphic piece updates and corrections",
    fomo_f11: "Advertising and promotional campaign design",
    fomo_f12: "Graphic asset organization and management",
    fomo_f13: "Creative proposals and visual concepts",
    exp_1_when: "Oct 2025 — Present",
    exp_1_title: "Independent Graphic Designer",
    exp_1_where: "Self-employed",
    exp_2_when: "Jun 2024 — Oct 2025",
    exp_2_title: "Graphic Designer",
    exp_2_where: "Tierra Querida S.A.S.",
    exp_3_when: "Jul 2024 — Dec 2024",
    exp_3_title: "Social Communicator",
    exp_3_where: "Municipality of Rionegro",
    exp_4_when: "Oct 2022 — Dec 2023",
    exp_4_title: "Graphic Designer",
    exp_4_where: "Municipality of Medellín",
    exp_5_when: "Feb 2022 — Oct 2022",
    exp_5_title: "Community Manager",
    exp_5_where: "Calzado Cosmos",
    exp_6_when: "Jan 2021 — Jul 2021",
    exp_6_title: "Graphic Design Apprentice",
    exp_6_where: "Calcetines Crystal",
    exp_7_when: "Aug 2018 — Dec 2018",
    exp_7_title: "Social Communicator — Intern",
    exp_7_where: "Antioquia Governor's Office",

    tools_title: "Tools",
    tools_desc: "The software I work with every day.",

    port_eyebrow: "Portfolio",
    port_title: "Projects.",
    port_desc: "Work organized by client: brand identity, digital content and applications for each company.",
    port_independent: "Since October 2025 I've worked as an independent graphic designer, developing brand identity, editorial design and strategic communication for companies and small businesses — supporting each brand-building process with visual solutions aligned to their positioning goals.",

    filter_editorial: "Editorial design",
    tag_identity: "Brand identity",
    tag_applications: "Corporate applications",
    tag_social: "Digital content",
    tag_illustration: "Illustration",
    tag_redessociales: "Social media",

    client_tierra_desc: "Burger restaurant chain with presence in Colombia. I led the evolution of its visual identity, strengthening consistency and positioning across physical and digital touchpoints: from the brand manual to point-of-sale activations and trade-fair appearances.",
    tierra_1_title: "Logo and brand manual",
    tierra_2_title: "Billboards, vehicles and ID badge",
    tierra_3_title: "New-location content",
    tierra_4_title: "5th anniversary campaign",

    client_rionegro_desc: "As social communicator I took part in the Marca Ciudad Rionegro communication strategy, strengthening territorial identity and the connection between the local government, residents and community stakeholders. I helped plan and run high-impact city events.",
    rionegro_1_title: "Event organization and execution",
    rionegro_2_title: "Institutional event coverage",

    client_alaya_desc: "Riding school. Communication pieces for classes and brand content, plus the service portfolio for its social program: the Godparent Plan.",
    alaya_1_title: "Social media",
    alaya_2_title: "Social media",
    alaya_social_1_title: "Godparent Plan Portfolio",

    client_viora_desc: "Architecture studio. Digital content communicating the design process, brand identity and the five symbols that define its work philosophy.",
    viora_1_title: "Social media",
    viora_2_title: "Social media",
    viora_3_title: "Social media",
    viora_flipbook_btn: "View interactive flipbook →",
    viora_flipbook_label: "Brand presentation",
    viora_flipbook_title: "Viora Arquitectura brand portfolio",

    rpac_title: "Network of Artistic and Cultural Practices",
    rpac_full_name: "Network of Artistic and Cultural Practices | City of Medellín",
    client_rpac_desc: "City of Medellín. Identity, corporate applications, digital content, illustration and editorial design for the Nos Mueve la Cultura program.",
    rpac_1_title: "Visual identity exploration",
    rpac_2_title: "Notebook, umbrella and merch",
    rpac_3_title: "Instagram content",
    rpac_4_title: "Social media graphic pieces",
    rpac_5_title: "Illustrated series — arrival in Medellín",
    rpac_6_title: "Tiempos de Imaginar",

    client_unrespiro_desc: "Handmade embroidery workshop. Brand identity, materials and product content.",
    unrespiro_1_title: "Logo and applications",
    unrespiro_2_title: "Product and social content",

    client_palacio_desc: "40-year-old restaurant. Commemorative visual line for outdoor advertising.",
    palacio_1_title: "40th anniversary campaign",
    palacio_2_title: "Billboard installed on site",

    editorial_1_title: "Annual magazine layout",
    editorial_2_title: "Annual magazine covers",
    editorial_3_title: "Interior page layout",

    contact_eyebrow: "Contact",
    contact_title: "Let's talk about your\nnext project.",
    contact_desc: "Tell me what you're building. I reply within 1–2 business days.",
    contact_email_label: "Email",
    contact_phone_label: "Phone / WhatsApp",
    contact_location_label: "Location",
    contact_behance_label: "Behance",

    form_name: "Name",
    form_email: "Email",
    form_message: "Tell me about your project",
    form_submit: "Send message",
    form_note: "This form opens your email client with the message ready to send.",

    footer_tagline: "Graphic design + strategic communication.",
    footer_rights: "All rights reserved.",
  }
};

function getLang(){
  return localStorage.getItem('lrc_lang') || 'es';
}

function applyTranslations(lang){
  const dict = STRINGS[lang];
  document.documentElement.setAttribute('lang', lang === 'es' ? 'es' : 'en');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined){
      el.innerHTML = dict[key].replace(/\n/g, '<br>');
    }
  });
  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

function setLang(lang){
  localStorage.setItem('lrc_lang', lang);
  applyTranslations(lang);
}

document.addEventListener('DOMContentLoaded', () => {
  const lang = getLang();
  applyTranslations(lang);

  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
  });

  const burger = document.querySelector('.burger');
  const links = document.querySelector('.nav-links');
  if (burger && links){
    burger.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // portfolio carousels: build dots + track active slide on scroll
  document.querySelectorAll('.carousel-track').forEach(track => {
    const slides = Array.from(track.children);
    const dotsWrap = track.closest('.carousel-card')?.querySelector('.carousel-dots');
    if (!dotsWrap || slides.length < 2) return;

    slides.forEach((slide, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `${i + 1} / ${slides.length}`);
      dot.addEventListener('click', () => {
        slide.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
      dotsWrap.appendChild(dot);
    });

    const dots = Array.from(dotsWrap.children);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = slides.indexOf(entry.target);
          dots.forEach((d) => d.classList.remove('active'));
          if (dots[idx]) dots[idx].classList.add('active');
        }
      });
    }, { root: track, threshold: 0.6 });

    slides.forEach((s) => observer.observe(s));
  });

  // contact form -> mailto
  const form = document.querySelector('.contact-form');
  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name').value;
      const email = form.querySelector('#email').value;
      const message = form.querySelector('#message').value;
      const subject = encodeURIComponent(`Proyecto — ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:laurarosero2@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
