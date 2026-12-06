export type Language = "id" | "en";

export const copy = {
  id: {
    pageTitle: "Tiandry Simatupang — Full-Stack Developer",
    pageDescription:
      "Portofolio Tiandry Simatupang, Full-Stack Developer lulusan Teknik Informatika UNIKOM.",
    nav: {
      label: "Navigasi utama",
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      contact: "Kontak",
      switchLanguage: "Ganti bahasa ke Inggris",
      switchTheme: "Ganti ke mode terang",
      switchToDark: "Ganti ke mode gelap",
    },
    hero: {
      eyebrow: "Tentang saya",
      title: "Saya Tiandry",
      titleAccent: "Simatupang",
      intro:
        "Saya seorang full-stack developer dan lulusan Teknik Informatika yang tertarik pada Software Engineering dan Data Science.",
      explore: "Lihat proyek saya",
      contact: "Hubungi saya",
      imageAlt: "Foto Tiandry Simatupang",
    },
    about: {
      eyebrow: "Tentang saya",
      title: "Membangun solusi digital yang andal.",
      description:
        "Lulusan S1 Teknik Informatika Universitas Komputer Indonesia (UNIKOM) dengan minat pada Software Engineering dan Data Science, serta pengalaman mengembangkan aplikasi web full-stack, sistem inventori multi-cabang, dan proyek machine learning.",
      features: [
        {
          title: "Bahasa pemrograman",
          description: "Python, PHP, JavaScript, TypeScript, dan SQL.",
        },
        {
          title: "Framework & library",
          description:
            "Laravel 11, Next.js, React, Tailwind CSS, FastAPI, dan Leaflet.",
        },
        {
          title: "Database & tools",
          description:
            "MySQL, PostgreSQL, MongoDB, Cloud Firestore, Git, GitHub, dan Microsoft Excel.",
        },
        {
          title: "Pendidikan & bahasa",
          description:
            "Teknik Informatika, UNIKOM. Bahasa Indonesia (native) dan Inggris (pasif–menengah).",
        },
      ],
    },
    projects: {
      eyebrow: "Portofolio · 2025—2026",
      title: "Proyek pilihan.",
      description:
        "Beberapa proyek aplikasi web, machine learning, dan produktivitas yang saya kerjakan menggunakan teknologi modern.",
      label: "PROYEK",
      items: [
        {
          title: "Sistem Manajemen Inventori Terintegrasi Multi-Cabang",
          type: "SKRIPSI · 2025–2026",
          role: "Full-Stack Developer",
          description:
            "Membangun sistem inventori berbasis web yang menyinkronkan stok secara real-time antara cabang Bandung dan Pontianak, dilengkapi alur persetujuan transfer dan bukti penerimaan digital.",
          alt: "Dasbor inventori toko snack dengan perbandingan stok Bandung dan Pontianak",
          linkLabel: "Diskusikan proyek",
          repositoryLabel: "Buka repositori GitHub",
        },
        {
          title: "Klasifikasi Tingkat Keganasan Kanker Kulit dari Citra Dermoskopi",
          type: "MACHINE LEARNING · 2025",
          role: "Machine Learning Developer",
          description:
            "Membangun pipeline klasifikasi citra dermoskopi dengan segmentasi lesi, ekstraksi fitur tekstur dan bentuk, serta evaluasi dan tuning beberapa kernel SVM.",
          alt: "Perbandingan citra lesi kulit asli, mask lesi, dan hasil segmentasi",
          linkLabel: "Diskusikan proyek",
          repositoryLabel: "Buka repositori GitHub",
        },
        {
          title: "Sistem Manajemen Sumber Daya Manusia",
          type: "PROYEK AKADEMIK · 2025",
          role: "Full-Stack Developer",
          description:
            "Mengembangkan aplikasi web terpusat untuk mendukung pengelolaan data karyawan dan administrasi HR menggunakan Next.js, TypeScript, PostgreSQL, dan Prisma.",
          alt: "Dasbor manajemen SDM dengan ringkasan karyawan dan tren kehadiran",
          linkLabel: "Diskusikan proyek",
          repositoryLabel: "Buka repositori GitHub",
        },
        {
          title: "Sistem Manajemen Penjualan Kayu Sumber Rezeki",
          type: "PROYEK AKADEMIK · 2025",
          role: "Full-Stack Developer",
          description:
            "Mengembangkan sistem manajemen penjualan kayu dengan tanda tangan digital RSA untuk memverifikasi integritas dan keaslian e-invoice.",
          alt: "Dasbor penjualan kayu Sumber Rezeki dengan grafik transaksi dan stok",
          linkLabel: "Diskusikan proyek",
          repositoryLabel: "Buka repositori GitHub",
        },
        {
          title: "EduFlow — Learning Management System",
          type: "LEARNING MANAGEMENT SYSTEM",
          role: "Full-Stack Developer",
          description:
            "Platform pembelajaran online untuk siswa, pengajar, dan administrator dengan fitur kursus, pelacakan progres belajar, kuis, tugas, sertifikat, serta pengelolaan kelas.",
          alt: "Pratinjau dasbor EduFlow LMS dengan progres kursus dan aktivitas belajar",
          linkLabel: "Diskusikan proyek",
          repositoryLabel: "Buka repositori GitHub",
        },
        {
          title: "AI Data Analyst Agent",
          type: "ANALYTICS PLATFORM · AI-POWERED",
          role: "AI & Data Analytics Developer",
          description:
            "AI Data Analyst Agent merupakan platform analisis data berbasis Artificial Intelligence yang dirancang untuk membantu pengguna melakukan analisis dataset secara otomatis menggunakan pendekatan Natural Language Processing dan Large Language Models (LLM). Platform ini memungkinkan pengguna mengunggah dataset dalam format CSV atau Excel, melakukan data profiling, data cleaning, Exploratory Data Analysis (EDA), visualisasi data, deteksi anomali, serta predictive analytics. Dilengkapi dengan AI Analyst Assistant yang memungkinkan pengguna berinteraksi dengan dataset menggunakan bahasa alami, memperoleh insight, menjalankan analisis data, dan menghasilkan laporan secara lebih efisien. Proyek ini mengintegrasikan teknologi AI Engineering, Data Analytics, Machine Learning, dan Backend Development untuk membangun sistem analisis data yang interaktif dan otomatis.",
          alt: "AI Data Analyst Agent workspace showing dataset analysis, data quality findings, and the AI analyst chat",
          linkLabel: "Diskusikan proyek",
          repositoryLabel: "Buka repositori GitHub",
        },
        {
          title: "AI Doc Assistant — RAG Intelligence Platform",
          type: "AI APPLICATION · 2026",
          role: "AI Engineer & Full-Stack Developer",
          description:
            "Mengembangkan platform AI Document Assistant berbasis Retrieval-Augmented Generation (RAG) untuk mengelola dokumen dan menjawab pertanyaan berdasarkan informasi yang relevan. Dilengkapi document processing, knowledge base management, hybrid retrieval, serta jawaban AI dengan referensi sumber dokumen.",
          alt: "Tampilan AI Doc Assistant dengan dokumen, pencarian pengetahuan, dan jawaban bertenaga RAG",
          linkLabel: "Diskusikan proyek",
          repositoryLabel: "Buka repositori GitHub",
        },
      ],
    },
    contact: {
      eyebrow: "Hubungi saya",
      title: "Mari membangun sesuatu yang luar biasa bersama.",
      description:
        "Tertarik berkolaborasi dalam aplikasi web, mendiskusikan peluang engineering, atau memulai proyek baru? Silakan hubungi saya langsung.",
      availability: "Terbuka untuk peluang Full-Stack",
      emailTitle: "Komunikasi Email Langsung",
      emailDescription:
        "Kirim pesan langsung ke email saya. Saya biasanya membalas dalam 24 jam untuk pertanyaan seputar pengembangan software dan proyek web.",
      primaryContact: "KONTAK UTAMA",
      copyEmail: "Salin email",
      copied: "Tersalin!",
      copyFailed: "Gagal menyalin. Silakan salin email secara manual.",
      sendEmail: "Kirim Pesan Email",
      resume: "Unduh Resume (CV)",
      connectLabel: "// TERHUBUNG LANGSUNG",
      profilesTitle: "Profil Profesional",
      profilesDescription:
        "Lihat repositori, commit kode, dan pengalaman profesional saya melalui profil berikut.",
      github: "GitHub",
      linkedin: "LinkedIn",
      timezone: "Zona waktu: UTC+7 (WIB)",
      country: "Indonesia",
      copyright: "© 2026 Tiandry Simatupang. Hak cipta dilindungi.",
      backToTop: "Kembali ke atas ↑",
    },
  },
  en: {
    pageTitle: "Tiandry Simatupang — Full-Stack Developer",
    pageDescription:
      "Portfolio of Tiandry Simatupang, UNIKOM Informatics Engineering graduate and Full-Stack Developer.",
    nav: {
      label: "Main navigation",
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
      switchLanguage: "Switch language to Indonesian",
      switchTheme: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    hero: {
      eyebrow: "About me",
      title: "I'm Tiandry",
      titleAccent: "Simatupang",
      intro:
        "I am a full-stack developer and Informatics Engineering graduate interested in Software Engineering and Data Science.",
      explore: "Explore my projects",
      contact: "Get in touch",
      imageAlt: "Portrait of Tiandry Simatupang",
    },
    about: {
      eyebrow: "About me",
      title: "Building reliable digital solutions.",
      description:
        "An Informatics Engineering graduate from Universitas Komputer Indonesia (UNIKOM), interested in Software Engineering and Data Science, with experience in full-stack web applications, multi-branch inventory systems, and machine-learning projects.",
      features: [
        {
          title: "Programming languages",
          description: "Python, PHP, JavaScript, TypeScript, and SQL.",
        },
        {
          title: "Frameworks & libraries",
          description:
            "Laravel 11, Next.js, React, Tailwind CSS, FastAPI, and Leaflet.",
        },
        {
          title: "Databases & tools",
          description:
            "MySQL, PostgreSQL, MongoDB, Cloud Firestore, Git, GitHub, and Microsoft Excel.",
        },
        {
          title: "Education & languages",
          description:
            "Informatics Engineering, UNIKOM. Indonesian (native) and English (passive–intermediate).",
        },
      ],
    },
    projects: {
      eyebrow: "Portfolio · 2025—2026",
      title: "Selected projects.",
      description:
        "A selection of web applications, machine-learning, and productivity projects built with modern technologies.",
      label: "PROJECT",
      items: [
        {
          title: "Integrated Multi-Branch Inventory Management System",
          type: "THESIS · 2025–2026",
          role: "Full-Stack Developer",
          description:
            "Built a web-based inventory system that synchronizes stock in real time between Bandung and Pontianak, with transfer approvals and digital proof of receipt.",
          alt: "Snack inventory dashboard comparing stock between Bandung and Pontianak",
          linkLabel: "Discuss project",
          repositoryLabel: "Open GitHub repository",
        },
        {
          title: "Skin Cancer Severity Classification from Dermoscopic Images",
          type: "MACHINE LEARNING · 2025",
          role: "Machine Learning Developer",
          description:
            "Built a dermoscopic image classification pipeline with lesion segmentation, texture and shape feature extraction, and evaluation and tuning of multiple SVM kernels.",
          alt: "Comparison of an original skin lesion image, lesion mask, and segmentation result",
          linkLabel: "Discuss project",
          repositoryLabel: "Open GitHub repository",
        },
        {
          title: "Human Resources Management System",
          type: "ACADEMIC PROJECT · 2025",
          role: "Full-Stack Developer",
          description:
            "Developed a centralized web application for employee records and HR administration using Next.js, TypeScript, PostgreSQL, and Prisma.",
          alt: "Human resources dashboard with employee summary and attendance trends",
          linkLabel: "Discuss project",
          repositoryLabel: "Open GitHub repository",
        },
        {
          title: "Sumber Rezeki Wood Sales Management System",
          type: "ACADEMIC PROJECT · 2025",
          role: "Full-Stack Developer",
          description:
            "Developed a wood sales management system with RSA digital signatures to verify e-invoice integrity and authenticity.",
          alt: "Sumber Rezeki wood sales dashboard with transaction and inventory charts",
          linkLabel: "Discuss project",
          repositoryLabel: "Open GitHub repository",
        },
        {
          title: "EduFlow — Learning Management System",
          type: "LEARNING MANAGEMENT SYSTEM",
          role: "Full-Stack Developer",
          description:
            "An online learning platform for students, instructors, and administrators, with courses, progress tracking, quizzes, assignments, certificates, and course administration.",
          alt: "EduFlow LMS dashboard preview with course progress and learning activity",
          linkLabel: "Discuss project",
          repositoryLabel: "Open GitHub repository",
        },
        {
          title: "AI Data Analyst Agent",
          type: "AI-POWERED DATA ANALYTICS PLATFORM",
          role: "AI & Data Analytics Developer",
          description:
            "AI Data Analyst Agent is an AI-powered data analytics platform designed to automate dataset analysis using Natural Language Processing and Large Language Models (LLMs). The platform allows users to upload CSV or Excel datasets and perform automated data profiling, data cleaning, Exploratory Data Analysis (EDA), data visualization, anomaly detection, and predictive analytics. It features an AI Analyst Assistant that enables users to interact with datasets using natural language, generate analytical insights, execute data analysis tasks, and produce reports more efficiently. This project combines AI Engineering, Data Analytics, Machine Learning, and Backend Development to build an interactive and automated data analysis platform.",
          alt: "AI Data Analyst Agent workspace showing dataset analysis, data quality findings, and the AI analyst chat",
          linkLabel: "Discuss project",
          repositoryLabel: "Open GitHub repository",
        },
        {
          title: "AI Doc Assistant — RAG Intelligence Platform",
          type: "AI APPLICATION · 2026",
          role: "AI Engineer & Full-Stack Developer",
          description:
            "Developed an AI-powered Document Assistant using Retrieval-Augmented Generation (RAG) to manage documents and answer questions based on relevant information. Features include document processing, knowledge base management, hybrid retrieval, and source-grounded AI responses with traceable citations.",
          alt: "AI Doc Assistant interface with documents, knowledge search, and RAG-powered answers",
          linkLabel: "Discuss project",
          repositoryLabel: "Open GitHub repository",
        },
      ],
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Let's build something exceptional together.",
      description:
        "Interested in collaborating on a web application, discussing engineering roles, or starting a new project? Feel free to reach out directly.",
      availability: "Open for Full-Stack Opportunities",
      emailTitle: "Direct Email Communication",
      emailDescription:
        "Send a direct message straight to my inbox. I usually reply within 24 hours regarding software development and web project inquiries.",
      primaryContact: "PRIMARY CONTACT",
      copyEmail: "Copy Email",
      copied: "Copied!",
      copyFailed: "Could not copy. Please copy the email manually.",
      sendEmail: "Send Email Message",
      resume: "Download Resume (CV)",
      connectLabel: "// CONNECT DIRECTLY",
      profilesTitle: "Professional Profiles",
      profilesDescription:
        "Check out repositories, code commits, and professional experience through these profiles.",
      github: "GitHub",
      linkedin: "LinkedIn",
      timezone: "Timezone: UTC+7 (WIB)",
      country: "Indonesia",
      copyright: "© 2026 Tiandry Simatupang. All rights reserved.",
      backToTop: "Back to top ↑",
    },
  },
} satisfies Record<Language, unknown>;

export function getInitialLanguage(): Language {
  const savedLanguage = window.localStorage.getItem("portfolio-language");
  return savedLanguage === "en" ? "en" : "id";
}
