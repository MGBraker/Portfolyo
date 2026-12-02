// ============================================================================
// PORTFOLYO İÇERİK DOSYASI — Eray Turhan
// Tüm kişisel bilgiler, projeler, yetenekler ve linkler bu tek dosyadan yönetilir.
// Yeni proje veya link eklemek için sadece bu dosyayı düzenlemen yeterli!
// ============================================================================

export const PROFILE = {
  name: 'Eray Turhan',
  initials: 'ET',
  email: 'erayturhan.336@gmail.com',
  phoneDisplay: '+90 555 886 46 91',
  phoneHref: 'tel:+905558864691',
  location: {
    tr: 'Çanakkale / Merkez, Türkiye',
    en: 'Çanakkale, Turkey',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/eray-turhan/',
    github: 'https://github.com/MGBraker',
  },
}

export const CONTENT = {
  tr: {
    nav: {
      about: 'Hakkımda',
      skills: 'Yetkinlikler',
      projects: 'Projeler',
      journey: 'Eğitim & Etkinlik',
      contact: 'İletişim',
    },
    hero: {
      statusBadge: 'Teknopark Staj & Proje Fırsatlarına Açık',
      greeting: 'Merhaba, ben',
      role: 'Bilgisayar Mühendisliği Öğrencisi',
      headline: 'Oyun mekanikleri, akıcı arayüzler ve sağlam yazılım temelleri inşa ediyorum.',
      summary:
        'Çanakkale Onsekiz Mart Üniversitesi Bilgisayar Mühendisliği öğrencisiyim. Unity ile oyun geliştirme, UI tasarımı, yapay zekâ ve yazılım geliştirme alanlarında üretiyor; Ar-Ge ve yazılım odaklı ekiplerde değer katmayı hedefliyorum.',
      primaryCta: 'Projelerimi İncele',
      secondaryCta: 'İletişime Geç',
      scrollHint: 'Keşfetmek için kaydır',
      terminalTitle: 'eray@comu:~/profile.json',
      terminalData: {
        role: 'Bilgisayar Mühendisliği Öğrencisi',
        university: 'ÇOMÜ (2024 – Devam)',
        focus: ['Unity Game Dev', 'AI & Python (Comolokko AI)', 'UI & Yazılım Geliştirme'],
        achievement: 'QJam 2026 — 4.lük (14 Proje)',
        status: 'Staj / Proje Bazlı Geliştirici',
        location: 'Çanakkale, TR',
      },
    },
    stats: [
      { value: '3+', label: 'Öne Çıkan Proje & Derece' },
      { value: '4. / 14', label: 'QJam 2026 Derecesi' },
      { value: 'Unity & AI', label: 'Oyun & Yapay Zekâ' },
      { value: '2024+', label: 'ÇOMÜ Bilgisayar Müh.' },
    ],
    about: {
      eyebrow: '01 // HAKKIMDA',
      title: 'Mühendislik disipliniyle interaktif deneyimler geliştiriyorum',
      paragraphs: [
        'Çanakkale Onsekiz Mart Üniversitesi Mühendislik Fakültesi Bilgisayar Mühendisliği lisans öğrencisiyim. Oyun geliştirme, kullanıcı arayüzü (UI) tasarımı, yapay zekâ ve yazılım geliştirme üzerine pratik projeler geliştiriyorum.',
        'Teknopark ekosistemindeki Ar-Ge ve yazılım odaklı ekiplerde stajyer veya proje bazlı geliştirici olarak sorumluluk almak, yeni teknolojiler öğrenerek gerçek üretim süreçlerine katkı sağlamak istiyorum.',
      ],
      pillars: [
        {
          id: 'gamedev',
          title: 'Oyun & UI Geliştirme',
          desc: 'Unity motoru üzerinde oyun mekanikleri, seviye akışı ve oyuncu odaklı kullanıcı arayüzü sistemleri tasarlayıp uyguluyorum.',
        },
        {
          id: 'hardware',
          title: 'Sistem & Donanım',
          desc: 'Dizüstü bilgisayar donanım yükseltme, arıza tespiti, teknik bakım ve sistem optimizasyonu konularında uygulamalı deneyime sahibim.',
        },
        {
          id: 'teamwork',
          title: 'Hızlı Prototipleme & Ekip',
          desc: 'Game jam ve yarışma ortamlarında kısıtlı sürede çalışan prototipler üretip ekip içi görev paylaşımını etkin şekilde yönetiyorum.',
        },
      ],
      quickFactsTitle: 'Hızlı Bilgiler',
      quickFacts: [
        { label: 'Üniversite', value: 'ÇOMÜ — Bilgisayar Mühendisliği' },
        { label: 'Konum', value: 'Çanakkale / Merkez' },
        { label: 'Yabancı Dil', value: 'İngilizce (Orta — Teknik Dokümantasyon)' },
        { label: 'Askerlik Durumu', value: 'Tecilli (Öğrencilik sebebiyle)' },
      ],
    },
    skills: {
      eyebrow: '02 // TEKNİK YETKİNLİKLER',
      title: 'Araçlar, Teknolojiler ve Uzmanlık Alanları',
      subtitle: 'Yazılım, oyun geliştirme ve donanım optimizasyonu ekseninde geliştirdiğim teknik yetkinlikler.',
      categories: [
        {
          id: 'gamedev',
          title: 'Oyun Geliştirme',
          tag: 'CORE FOCUS',
          items: [
            'Unity Oyun Motoru',
            'Oyun Mekanikleri Tasarımı',
            'Kullanıcı Arayüzü (UI) Yönetimi',
            'Seviye Akışı & Prototipleme',
          ],
        },
        {
          id: 'hardware',
          title: 'Sistem ve Donanım',
          tag: 'SYSTEMS',
          items: [
            'Dizüstü Bilgisayar Donanım Yükseltme',
            'Arıza Tespiti (Troubleshooting)',
            'Teknik Bakım ve Optimizasyon',
          ],
        },
        {
          id: 'office',
          title: 'Ofis ve Dokümantasyon',
          tag: 'WORKFLOW',
          items: [
            'MS Office Araçları',
            'Teknik Raporlama',
            'Süreç ve Görev Takibi',
          ],
        },
        {
          id: 'language',
          title: 'Yabancı Dil',
          tag: 'COMMUNICATION',
          items: [
            'İngilizce — Orta Seviye',
            'Teknik Dokümantasyon Takibi',
            'İngilizce Kaynak Araştırması',
          ],
        },
      ],
    },
    projects: {
      eyebrow: '03 // PROJELER VE YARIŞMALAR',
      title: 'Öne Çıkan Çalışmalar',
      subtitle: 'Geliştirdiğim projeler ve derece elde ettiğim yarışma deneyimleri.',
      viewDetails: 'Detayları İncele',
      closeModal: 'Kapat',
      highlightsLabel: 'Öne Çıkan Katkılar',
      roleLabel: 'Rol',
      periodLabel: 'Dönem / Derece',
      githubHintTitle: 'Yeni Projeler Yolda',
      githubHintDesc:
        'Yeni yazılım ve oyun projelerimi düzenli olarak GitHub üzerinden paylaşmaya devam ediyorum.',
      githubCta: 'GitHub Profiline Git',
      items: [
        {
          id: 'comolokko-ai',
          featured: true,
          title: 'Comolokko AI',
          category: 'Çok Modlu Yapay Zekâ Asistanı & Medya Stüdyosu',
          role: 'Kurucu Geliştirici',
          badge: 'Python • Streamlit • Gemini Live',
          period: '2026 • Aktif Proje',
          theme: 'emerald',
          summary:
            'Python ve Streamlit üzerine inşa edilmiş; gerçek zamanlı sesli/görüntülü sohbet, biyometrik ses izi tanıma, kalıcı kişisel hafıza ve çok katmanlı AI görsel, video ve müzik üretim stüdyosu sunan kapsamlı yapay zekâ platformu.',
          highlights: [
            'Gemini Live WebSocket ve güvenli Ephemeral Token mimarisiyle anlık sesli görüşme, canlı kamera/ekran yorumlama ve çok dilli sesli tercüman.',
            '16-bant log-formant FFT ve F0 perde (pitch) analiziyle gerçek zamanlı biyometrik ses izi doğrulama ve yabancı konuşmacılara karşı gizlilik kalkanı.',
            'Çok motorlu AI medya üretim hattı: metinden görsel, AI video (Veo / Wan / LTX-Video / sinematik MP4) ve AI müzik/synth stüdyosu.',
            'Yerel Ollama (Qwen2.5) + bulut LLM desteği, kullanıcı kimlik yönetimi, kalıcı bulut hafıza senkronizasyonu ve Streamlit Cloud canlı dağıtımı.',
          ],
          tags: ['Python', 'Streamlit', 'Gemini Live API', 'Ollama', 'WebSocket', 'Audio DSP'],
          repoUrl: 'https://github.com/MGBraker/comolokko-ai',
        },
        {
          id: 'quantum-parkour',
          title: 'Quantum Parkour',
          category: 'Unity Oyun Projesi',
          role: 'Geliştirici',
          badge: 'Unity • Game Dev',
          period: 'Oyun Projesi',
          theme: 'cyan',
          summary:
            'Unity oyun motoru üzerinde oyun mekanikleri, seviye akışı ve kullanıcı arayüzü (UI) yönetimini tasarlayıp uyguladığım aksiyon/parkur odaklı oyun projesi.',
          highlights: [
            'Oyuncu hareket hissiyatını destekleyen temel parkur ve oyun mekaniklerinin tasarlanması ve uygulanması.',
            'Oyuncuyu akışta tutan kademeli seviye tasarımı ve bölüm geçiş yapısının kurulması.',
            'Menüler, oyun içi göstergeler (HUD) ve kullanıcı geri bildirimlerini kapsayan temiz UI yönetiminin geliştirilmesi.',
          ],
          tags: ['Unity', 'Oyun Mekanikleri', 'Seviye Akışı', 'UI Yönetimi'],
          // Repo linkini hazır olduğunda buraya ekleyebilirsin (ör: 'https://github.com/erayturhan/quantum-parkour')
          repoUrl: '',
        },
        {
          id: 'qjam-2026',
          title: 'QJam Yarışması',
          category: 'ÇOMÜ Quantum Technologies Club',
          role: 'Geliştirici & Ekip Üyesi',
          badge: '4.lük Derecesi • 14 Proje',
          period: '2026',
          theme: 'indigo',
          summary:
            'ÇOMÜ Quantum Technologies Club tarafından düzenlenen QJam yarışmasında kısıtlı sürede çalışan prototip geliştirerek 14 proje arasından 4. sırada yer aldım.',
          highlights: [
            'Sıkı zaman kısıtı altında fikirden oynanabilir prototipe hızlı iterasyon süreci.',
            'Ekip içi görev paylaşımı, koordinasyon ve teslimat takibinin etkin yürütülmesi.',
            'Yarışmaya katılan 14 proje arasında ilk 4’e girerek jüri değerlendirmesinde 4.lük derecesi elde edilmesi.',
          ],
          tags: ['Game Jam', 'Hızlı Prototipleme', 'Ekip Çalışması', '4.lük / 14'],
          repoUrl: '',
        },
      ],
    },
    journey: {
      eyebrow: '04 // EĞİTİM VE ETKİNLİKLER',
      title: 'Akademik Yolculuk ve Topluluk Katılımı',
      educationTitle: 'Eğitim',
      eventsTitle: 'Sektörel Etkinlikler',
      education: [
        {
          school: 'Çanakkale Onsekiz Mart Üniversitesi (ÇOMÜ)',
          degree: 'Mühendislik Fakültesi — Bilgisayar Mühendisliği (Lisans)',
          period: '2024 – Devam Ediyor',
          desc: 'Bilgisayar mühendisliği temelleri, algoritma geliştirme, oyun teknolojileri ve modern sistem mimarileri üzerine lisans eğitimi.',
        },
      ],
      events: [
        {
          name: 'DevFest Çanakkale 2025',
          role: 'Katılımcı',
          year: '2025',
          desc: 'Yazılım geliştirme ekosistemindeki güncel teknolojiler, topluluk oturumları ve sektörel networking etkinliği.',
        },
        {
          name: 'Yapay Zekâ Zirvesi',
          role: 'Katılımcı',
          year: 'Sektörel Zirve',
          desc: 'Yapay zekâ trendleri, güncel mühendislik uygulamaları ve gelecek vizyonuna odaklanan konferans katılımı.',
        },
      ],
    },
    contact: {
      eyebrow: '05 // İLETİŞİM',
      title: 'Birlikte Çalışalım',
      subtitle:
        'Teknopark staj fırsatları, proje bazlı yazılım/oyun geliştirme iş birlikleri veya tanışmak için bana dilediğin kanaldan ulaşabilirsin.',
      copy: 'Kopyala',
      copied: 'Kopyalandı!',
      directChannels: 'Doğrudan İletişim Kanalları',
      cards: {
        email: 'E-posta',
        phone: 'Telefon',
        linkedin: 'LinkedIn',
        github: 'GitHub',
        location: 'Konum',
      },
      form: {
        title: 'Hızlı Mesaj Gönder',
        subtitle: 'Formu doldurduğunda varsayılan e-posta uygulaman hazır mesajla açılır.',
        nameLabel: 'Adın Soyadın',
        namePlaceholder: 'Örn. Ahmet Yılmaz',
        subjectLabel: 'Konu',
        subjectPlaceholder: 'Staj / Proje Görüşmesi',
        messageLabel: 'Mesajın',
        messagePlaceholder: 'Merhaba Eray, ...',
        submit: 'E-posta Uygulamasında Aç',
      },
    },
    footer: {
      builtWith: 'React, Vite ve Tailwind CSS ile geliştirildi.',
      backToTop: 'Yukarı Çık',
    },
  },

  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      journey: 'Education & Events',
      contact: 'Contact',
    },
    hero: {
      statusBadge: 'Open to Technopark Internships & Projects',
      greeting: "Hi, I'm",
      role: 'Computer Engineering Student',
      headline: 'Building engaging game mechanics, clean interfaces, and solid software foundations.',
      summary:
        'I am a Computer Engineering undergraduate at Çanakkale Onsekiz Mart University. I build projects in Unity game development, UI design, AI, and software development, aiming to contribute to R&D and software teams.',
      primaryCta: 'Explore Projects',
      secondaryCta: 'Get in Touch',
      scrollHint: 'Scroll to explore',
      terminalTitle: 'eray@comu:~/profile.json',
      terminalData: {
        role: 'Computer Engineering Student',
        university: 'ÇOMÜ (2024 – Present)',
        focus: ['Unity Game Dev', 'AI & Python (Comolokko AI)', 'UI & Software Dev'],
        achievement: 'QJam 2026 — 4th Place (of 14)',
        status: 'Intern / Project-Based Dev',
        location: 'Çanakkale, TR',
      },
    },
    stats: [
      { value: '3+', label: 'Featured Projects & Awards' },
      { value: '4th / 14', label: 'QJam 2026 Ranking' },
      { value: 'Unity & AI', label: 'Game Dev & AI Systems' },
      { value: '2024+', label: 'ÇOMÜ Computer Eng.' },
    ],
    about: {
      eyebrow: '01 // ABOUT ME',
      title: 'Crafting interactive experiences with engineering fundamentals',
      paragraphs: [
        'I am an undergraduate Computer Engineering student at Çanakkale Onsekiz Mart University. I develop hands-on projects focused on game development, user interface (UI) design, AI, and software development.',
        'I am eager to take on responsibilities as an intern or project-based developer in R&D and software-driven teams within the Technopark ecosystem—learning new technologies while contributing directly to production workflows.',
      ],
      pillars: [
        {
          id: 'gamedev',
          title: 'Game & UI Development',
          desc: 'Designing and implementing game mechanics, level flow, and intuitive player-facing UI systems using Unity.',
        },
        {
          id: 'hardware',
          title: 'Systems & Hardware',
          desc: 'Hands-on experience in laptop hardware upgrades, fault diagnostics, technical maintenance, and system optimization.',
        },
        {
          id: 'teamwork',
          title: 'Rapid Prototyping & Teamwork',
          desc: 'Delivering playable prototypes under tight deadlines in game jams while effectively coordinating team tasks.',
        },
      ],
      quickFactsTitle: 'Quick Profile',
      quickFacts: [
        { label: 'University', value: 'ÇOMÜ — Computer Engineering' },
        { label: 'Location', value: 'Çanakkale, Turkey' },
        { label: 'Language', value: 'English (Intermediate — Tech Docs)' },
        { label: 'Military Service', value: 'Deferred (Student)' },
      ],
    },
    skills: {
      eyebrow: '02 // TECHNICAL SKILLS',
      title: 'Tools, Technologies & Core Competencies',
      subtitle: 'Technical capabilities spanning game development, systems maintenance, and engineering documentation.',
      categories: [
        {
          id: 'gamedev',
          title: 'Game Development',
          tag: 'CORE FOCUS',
          items: [
            'Unity Game Engine',
            'Game Mechanics Design',
            'User Interface (UI) Management',
            'Level Flow & Prototyping',
          ],
        },
        {
          id: 'hardware',
          title: 'Systems & Hardware',
          tag: 'SYSTEMS',
          items: [
            'Laptop Hardware Upgrades',
            'Fault Diagnostics & Troubleshooting',
            'Technical Maintenance & Optimization',
          ],
        },
        {
          id: 'office',
          title: 'Office & Documentation',
          tag: 'WORKFLOW',
          items: [
            'MS Office Suite',
            'Technical Reporting',
            'Process & Task Tracking',
          ],
        },
        {
          id: 'language',
          title: 'Languages',
          tag: 'COMMUNICATION',
          items: [
            'English — Intermediate',
            'Technical Documentation Fluency',
            'Research & Reference Reading',
          ],
        },
      ],
    },
    projects: {
      eyebrow: '03 // PROJECTS & COMPETITIONS',
      title: 'Featured Work',
      subtitle: 'Selected game development work and competitive prototyping achievements.',
      viewDetails: 'View Details',
      closeModal: 'Close',
      highlightsLabel: 'Key Contributions',
      roleLabel: 'Role',
      periodLabel: 'Period / Award',
      githubHintTitle: 'More Projects Coming Soon',
      githubHintDesc:
        'I continuously share new software development, AI, and Unity game development projects on GitHub.',
      githubCta: 'Visit GitHub Profile',
      items: [
        {
          id: 'comolokko-ai',
          featured: true,
          title: 'Comolokko AI',
          category: 'Multimodal AI Assistant & Media Studio',
          role: 'Lead Developer',
          badge: 'Python • Streamlit • Gemini Live',
          period: '2026 • Active Project',
          theme: 'emerald',
          summary:
            'A full-featured multimodal AI assistant built with Python and Streamlit, combining real-time voice/video conversation, biometric speaker verification, persistent cloud memory, and multi-engine AI image, video, and music studios.',
          highlights: [
            'Real-time voice, camera, and screen-sharing assistant powered by Gemini Live WebSocket with secure short-lived Ephemeral Tokens and live voice translation.',
            'Browser & Python biometric voiceprint engine using 16-band log-formant FFT + F0 pitch matching to verify speakers in real time and protect private memory.',
            'Multi-engine generative media pipeline supporting AI image synthesis, AI video generation (Veo / Wan / LTX-Video / cinematic MP4), and AI music/synth studio.',
            'Hybrid local Ollama (Qwen2.5) + cloud LLM orchestration, user authentication, persistent cloud memory sync, and Streamlit Cloud deployment.',
          ],
          tags: ['Python', 'Streamlit', 'Gemini Live API', 'Ollama', 'WebSocket', 'Audio DSP'],
          repoUrl: 'https://github.com/MGBraker/comolokko-ai',
        },
        {
          id: 'quantum-parkour',
          title: 'Quantum Parkour',
          category: 'Unity Game Project',
          role: 'Developer',
          badge: 'Unity • Game Dev',
          period: 'Game Project',
          theme: 'cyan',
          summary:
            'A parkour-focused Unity game project where I designed and implemented core gameplay mechanics, level progression flow, and user interface (UI) management.',
          highlights: [
            'Designed and implemented responsive core parkour and gameplay mechanics in Unity.',
            'Structured progressive level flow to keep players engaged and challenged.',
            'Built and managed clean UI systems covering menus, HUD elements, and player feedback.',
          ],
          tags: ['Unity', 'Game Mechanics', 'Level Flow', 'UI Management'],
          repoUrl: '',
        },
        {
          id: 'qjam-2026',
          title: 'QJam Competition',
          category: 'ÇOMÜ Quantum Technologies Club',
          role: 'Developer & Team Member',
          badge: '4th Place • 14 Projects',
          period: '2026',
          theme: 'indigo',
          summary:
            'Secured 4th place out of 14 competing projects at QJam (hosted by ÇOMÜ Quantum Technologies Club) through rapid prototyping and coordinated team execution.',
          highlights: [
            'Executed rapid concept-to-prototype iteration under tight competition time constraints.',
            'Managed effective task distribution and collaboration across team roles.',
            'Ranked 4th overall among 14 participating projects.',
          ],
          tags: ['Game Jam', 'Rapid Prototyping', 'Teamwork', '4th / 14'],
          repoUrl: '',
        },
      ],
    },
    journey: {
      eyebrow: '04 // EDUCATION & EVENTS',
      title: 'Academic Background & Tech Community',
      educationTitle: 'Education',
      eventsTitle: 'Industry Events',
      education: [
        {
          school: 'Çanakkale Onsekiz Mart University (ÇOMÜ)',
          degree: 'Faculty of Engineering — B.Sc. in Computer Engineering',
          period: '2024 – Present',
          desc: 'Undergraduate studies focusing on computer engineering fundamentals, algorithms, game development, and computer systems.',
        },
      ],
      events: [
        {
          name: 'DevFest Çanakkale 2025',
          role: 'Attendee',
          year: '2025',
          desc: 'Participated in developer community talks, modern technology sessions, and local tech networking.',
        },
        {
          name: 'AI Summit (Yapay Zekâ Zirvesi)',
          role: 'Attendee',
          year: 'Tech Summit',
          desc: 'Attended sessions exploring artificial intelligence trends, practical engineering applications, and emerging tools.',
        },
      ],
    },
    contact: {
      eyebrow: '05 // CONTACT',
      title: "Let's Connect",
      subtitle:
        'Feel free to reach out regarding Technopark internships, project-based software/game development collaborations, or networking.',
      copy: 'Copy',
      copied: 'Copied!',
      directChannels: 'Direct Channels',
      cards: {
        email: 'Email',
        phone: 'Phone',
        linkedin: 'LinkedIn',
        github: 'GitHub',
        location: 'Location',
      },
      form: {
        title: 'Send a Quick Message',
        subtitle: 'Submitting opens your default email client pre-filled with your message.',
        nameLabel: 'Your Name',
        namePlaceholder: 'e.g. Jane Doe',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Internship / Project Inquiry',
        messageLabel: 'Message',
        messagePlaceholder: 'Hi Eray, ...',
        submit: 'Open in Email App',
      },
    },
    footer: {
      builtWith: 'Built with React, Vite & Tailwind CSS.',
      backToTop: 'Back to Top',
    },
  },
}
