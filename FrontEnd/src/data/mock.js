export const mockTechnologies = [
    { id: 1, name: "React", iconId: null, iconUrl: null },
    { id: 2, name: "Node.js", iconId: null, iconUrl: null },
    { id: 3, name: "TypeScript", iconId: null, iconUrl: null },
    { id: 4, name: "PostgreSQL", iconId: null, iconUrl: null },
];
const [react, node, ts, pg] = mockTechnologies;

export const mockJourney = [
    {
        id: 1,
        title: "Computer Engineering",
        org: "Sriwijaya University",
        kind: "pendidikan",
        startDate: "2025-09",
        endDate: null,
        description:
            "I am a Diploma (D3) Computer Engineering student at Sriwijaya University, currently exploring Cybersecurity and focusing on Front-End Development.",
        sortOrder: 1,
    },
    {
        id: 2,
        title: "IT Volunteer",
        org: "Technology Euphoria 2026",
        kind: "pekerjaan",
        startDate: "2026-01",
        endDate: null,
        description:
            "Served as an IT division volunteer at the Technology Euphoria 2026 seminar featuring speakers Ghita Athalina and Farhan Jijima.",
        sortOrder: 2,
    },
];

export const mockProjects = [
    {
        id: 1,
        title: "QR Code Generator",
        category: "Website",
        status: "finished",
        imageUrl: "/images/projects/qrcode.png",
        summary: "Aplikasi web QR Code Generator untuk membuat dan mengunduh kode QR dari teks atau tautan URL secara instan.",
        date: "2025-10",
        demoUrl: "https://qr-generator19.netlify.app",
        githubUrl: "https://github.com/ahmadimam19/QR.Generator",
        priority: 1,
        tech: [{ ...react, role: "Frontend" }],
    },
    {
        id: 2,
        title: "Portfolio Website v1",
        category: "Website",
        status: "finished",
        imageUrl: "/images/projects/website1.png",
        summary: "Website portfolio pribadi Ahmad Imam yang menampilkan profil, perkenalan, dan tautan media sosial.",
        date: "2025-08",
        demoUrl: "https://ahmdimam.netlify.app",
        githubUrl: "https://github.com/ahmadimam19",
        priority: 2,
        tech: [{ ...react, role: "Frontend" }],
    },
];

export const mockCertificates = [
    {
        id: 1,
        title: "Belajar Dasar AI",
        issuer: "Dicoding Indonesia",
        issuedAt: "2025-10-25",
        expiresAt: "2028-10-25",
        credentialId: "0LZ055223X65",
        credentialUrl: "https://www.dicoding.com/certificates/0LZ055223X65",
        description: "Sertifikat Kompetensi Kelulusan Dicoding Academy atas kelulusan pada kelas Belajar Dasar AI.",
        sortOrder: 1,
    },
    {
        id: 2,
        title: "Bootcamp Machine Learning & Deep Learning",
        issuer: "BEM Fasilkom UNSRI",
        issuedAt: "2026-09-01",
        expiresAt: null,
        credentialId: "0002/BOOTCAMP-MACHINE-LEARNING/BEM-KMF-UNSRI/IX/2026",
        credentialUrl: "",
        description: "Peserta Bootcamp Machine Learning & Deep Learning pada September 2026 yang diselenggarakan oleh BEM Fasilkom UNSRI.",
        sortOrder: 2,
    },
    {
        id: 3,
        title: "Build with AI UNSRI 2026",
        issuer: "Google Developer Group on Campus Universitas Sriwijaya",
        issuedAt: "2026-05-01",
        expiresAt: null,
        credentialId: "1222/GDGoC-UNSRI/SE/V/2026",
        credentialUrl: "",
        description: "Seminar participant Build with AI UNSRI 2026 held by Google Developer Group on Campus: Universitas Sriwijaya 2025/2026.",
        sortOrder: 3,
    },
    {
        id: 4,
        title: "Seminar Dipnova Fest 2026",
        issuer: "HIMDIKO UNSRI",
        issuedAt: "2026-01-01",
        expiresAt: null,
        credentialId: "0195/UN9.1.9.HIMDIKO/STR/2026",
        credentialUrl: "",
        description: "Sertifikat Penghargaan peserta seminar dalam kegiatan Dipnova Fest 2026.",
        sortOrder: 4,
    },
    {
        id: 5,
        title: "Sertifikat Kompetensi Kemalasan - IMPHNEN",
        issuer: "IMPHNEN",
        issuedAt: "2025-07-06",
        expiresAt: null,
        credentialId: "",
        credentialUrl: "",
        description: "Sertifikat Kompetensi Kemalasan atas partisipasi pada grup Ingin Menjadi Programmer Handal Namun Enggan Ngoding.",
        sortOrder: 5,
    },
];

export const mockHero = {
    displayName: "[Nama Full]",
    roleLabel: "FULLSTACK DEVELOPER",
    headline: "Bangun dan luncurkan.",
    heroText: "",
    supportText: "",
    extraText: "Akademik × PTI",
    description:
        "Saya membantu tim meluncurkan produk yang kuat dan mudah dikelola — memadukan pemikiran produk, kejelasan visual, dan pemecahan masalah berbasis kode.",
    ctaLabel: "Jelajahi proyek",
    ctaUrl: "#proyek",
};

export const mockProfile = {
    photoUrl: "/images/profile.jpg",
    fullName: "[Nama Full]",
    role: "Fullstack Developer",
    location: "[Kota, Provinsi]",
    email: "email@contoh.com",
    bio: "Sedikit niat di setiap interaksi.",
    about:
        "Saya bermitra dengan tim untuk mengubah ide produk menjadi pengalaman yang dipoles dan mudah dikelola. Pendekatan saya menyeimbangkan kejelasan visual, kelayakan teknis, dan kolaborasi yang efektif.",
    tech: [react, ts, node],
};

export const mockFooter = {
    description: "",
    copyright: "© 2026 Ahmad Imam",
    extraText: "",
    socials: [
        { id: 1, platform: "LinkedIn", label: "@ahmdimaam", url: "https://www.linkedin.com/in/ahmdimaam?utm_source=share_via&utm_content=profile&utm_medium=member_android", iconId: null, iconUrl: null, sortOrder: 1 },
        { id: 2, platform: "CV", label: "Buka / unduh CV", url: "https://drive.google.com/file/d/17Hs414FfOq01b4PwvALk4jPFS8ASwbuY/view?usp=drivesdk", iconId: null, iconUrl: null, sortOrder: 2 },
        { id: 3, platform: "Instagram", label: "@ahmdimaam", url: "https://instagram.com/ahmdimaam", iconId: null, iconUrl: null, sortOrder: 3 },
    ],
};
