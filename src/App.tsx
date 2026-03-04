import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Users, 
  Award, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  GraduationCap,
  Trophy,
  Globe,
  CheckCircle2,
  Download,
  LogIn,
  LayoutDashboard,
  LogOut,
  BarChart3,
  Settings,
  UserPlus
} from 'lucide-react';

// --- Components ---

const Toast = ({ message, isVisible, onClose }: { message: string, isVisible: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        initial={{ opacity: 0, y: 50, x: '-50%' }}
        animate={{ opacity: 1, y: 0, x: '-50%' }}
        exit={{ opacity: 0, y: 20, x: '-50%' }}
        className="fixed bottom-8 left-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 min-w-[300px]"
      >
        <CheckCircle2 className="text-emerald-400" size={20} />
        <span className="text-sm font-medium">{message}</span>
        <button onClick={onClose} className="ml-auto text-white/40 hover:text-white">
          <X size={16} />
        </button>
      </motion.div>
    )}
  </AnimatePresence>
);

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-[2rem] shadow-2xl z-[70] overflow-hidden"
        >
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-serif text-brand-primary">{title}</h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            {children}
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

const Navbar = ({ onOpenLogin }: { onOpenLogin: () => void }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <span className="text-xl font-serif font-bold text-brand-primary block leading-none">Harapan Bangsa</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">School of Excellence</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="nav-link">Beranda</button>
            <button onClick={() => scrollToSection('guru')} className="nav-link">Daftar Guru</button>
            <button onClick={() => scrollToSection('akademik')} className="nav-link">Akademik</button>
            <button onClick={() => scrollToSection('pendaftaran')} className="nav-link">Pendaftaran</button>
            <button onClick={() => scrollToSection('kontak')} className="nav-link">Kontak</button>
            <button 
              onClick={onOpenLogin}
              className="bg-brand-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all flex items-center gap-2"
            >
              <LogIn size={16} /> Admin
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-100 px-4 py-6 flex flex-col gap-4"
        >
          <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setIsOpen(false); }} className="text-left text-lg font-medium">Beranda</button>
          <button onClick={() => scrollToSection('guru')} className="text-left text-lg font-medium">Daftar Guru</button>
          <button onClick={() => scrollToSection('akademik')} className="text-left text-lg font-medium">Akademik</button>
          <button onClick={() => scrollToSection('pendaftaran')} className="text-left text-lg font-medium">Pendaftaran</button>
          <button onClick={() => scrollToSection('kontak')} className="text-left text-lg font-medium">Kontak</button>
          <button 
            onClick={() => { onOpenLogin(); setIsOpen(false); }}
            className="bg-brand-primary text-white px-6 py-3 rounded-xl text-center font-medium flex items-center justify-center gap-2"
          >
            <LogIn size={18} /> Admin
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = ({ onOpenRegister, onShowToast }: { onOpenRegister: () => void, onShowToast: (m: string) => void }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-primary/5 -skew-x-12 transform translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <span className="inline-block px-4 py-1.5 bg-brand-accent/10 text-brand-accent rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              Penerimaan Siswa Baru 2026/2027 Telah Dibuka
            </span>
            <h1 className="text-5xl lg:text-7xl font-serif text-brand-primary leading-[1.1] mb-8">
              Membangun <span className="italic">Karakter</span> & <span className="text-brand-accent">Kecerdasan</span> Masa Depan.
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Kami berkomitmen untuk menyediakan pendidikan berkualitas tinggi yang menggabungkan nilai-nilai tradisional dengan inovasi modern untuk mencetak generasi unggul.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={onOpenRegister}
                className="bg-brand-primary text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:shadow-lg transition-all group"
              >
                Daftar Sekarang <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => onShowToast("Membuka dokumen kurikulum...")}
                className="border border-slate-200 text-slate-700 px-8 py-4 rounded-full font-medium hover:bg-slate-50 transition-all"
              >
                Lihat Kurikulum
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Siswa Aktif', value: '1,200+', icon: Users },
    { label: 'Tenaga Pengajar', value: '85+', icon: GraduationCap },
    { label: 'Ekstrakurikuler', value: '24', icon: Trophy },
    { label: 'Tingkat Kelulusan', value: '100%', icon: Award },
  ];

  return (
    <section className="py-20 bg-brand-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex p-3 bg-white/10 rounded-2xl mb-4">
                <stat.icon size={24} className="text-brand-accent" />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-white/60 uppercase tracking-widest font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Programs = () => {
  const programs = [
    {
      title: "Pendidikan Dasar",
      desc: "Fokus pada pembentukan karakter dan literasi dasar yang kuat.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=500",
      color: "bg-blue-50"
    },
    {
      title: "Pendidikan Menengah",
      desc: "Pengembangan bakat dan minat secara eksploratif dan kritis.",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=500",
      color: "bg-emerald-50"
    },
    {
      title: "Program Internasional",
      desc: "Kurikulum global untuk mempersiapkan siswa di kancah dunia.",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=500",
      color: "bg-amber-50"
    }
  ];

  return (
    <section id="akademik" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-brand-primary mb-4">Program Unggulan Kami</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Kami menawarkan berbagai jenjang pendidikan yang dirancang untuk memaksimalkan potensi setiap siswa.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((prog, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={prog.image} 
                  alt={prog.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-serif mb-2">{prog.title}</h3>
                  <p className="text-sm text-white/80 line-clamp-2">{prog.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const News = ({ onShowToast }: { onShowToast: (m: string) => void }) => {
  const news = [
    {
      date: "12 Mar 2026",
      title: "Juara Umum Olimpiade Sains Nasional",
      category: "Prestasi"
    },
    {
      date: "08 Mar 2026",
      title: "Kunjungan Edukasi ke Museum Nasional",
      category: "Kegiatan"
    },
    {
      date: "05 Mar 2026",
      title: "Workshop Parenting: Mendidik Anak di Era Digital",
      category: "Seminar"
    }
  ];

  return (
    <section className="py-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-serif text-brand-primary mb-4">Berita & Kegiatan</h2>
            <p className="text-slate-500">Ikuti perkembangan terbaru dari Sekolah Harapan Bangsa.</p>
          </div>
          <button 
            onClick={() => onShowToast("Membuka halaman berita...")}
            className="text-brand-primary font-bold flex items-center gap-2 hover:gap-3 transition-all"
          >
            Lihat Semua Berita <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {news.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all">
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent px-3 py-1 bg-brand-accent/10 rounded-full">
                  {item.category}
                </span>
                <span className="text-xs text-slate-400 font-medium">{item.date}</span>
              </div>
              <h3 className="text-xl font-serif text-brand-primary mb-4 leading-tight hover:text-brand-accent cursor-pointer transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-500 mb-6 line-clamp-3">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <button 
                onClick={() => onShowToast("Membuka detail berita...")}
                className="text-sm font-bold text-brand-primary flex items-center gap-1 group"
              >
                Baca Selengkapnya <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Teachers = () => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth < 640 ? clientWidth * 0.8 : 400;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const teachers = [
    {
      name: "Dr. Ahmad Santoso, M.Pd.",
      role: "Kepala Sekolah",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
      desc: "Berkomitmen memimpin institusi menuju keunggulan akademik global."
    },
    {
      name: "Ibu Siti Aminah, S.Pd.",
      role: "Guru Matematika",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
      desc: "Ahli dalam metode pembelajaran matematika yang interaktif dan menyenangkan."
    },
    {
      name: "Bp. Robert Wilson, B.A.",
      role: "Guru Bahasa Inggris",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
      desc: "Native speaker dengan pengalaman mengajar internasional selama 10 tahun."
    },
    {
      name: "Ibu Maria Ulfa, M.Si.",
      role: "Guru Sains",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
      desc: "Mendorong rasa ingin tahu siswa melalui eksperimen sains yang inovatif."
    },
    {
      name: "Bp. Hendra Wijaya, S.Kom.",
      role: "Guru Teknologi",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
      desc: "Mempersiapkan siswa dengan keterampilan digital untuk era industri 4.0."
    },
    {
      name: "Ibu Diana Putri, S.Pd.",
      role: "Guru Kesenian",
      image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400",
      desc: "Mengembangkan kreativitas dan ekspresi diri siswa melalui seni rupa."
    }
  ];

  return (
    <section id="guru" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">Tenaga Pendidik</span>
            <h2 className="text-4xl lg:text-5xl font-serif text-brand-primary">Daftar Guru Kami</h2>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-slate-200 hover:bg-brand-primary hover:text-white transition-all shadow-sm group"
              aria-label="Scroll Left"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-slate-200 hover:bg-brand-primary hover:text-white transition-all shadow-sm group"
              aria-label="Scroll Right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 no-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {teachers.map((teacher, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="min-w-[260px] md:min-w-[300px] snap-center group"
            >
              <div className="bg-brand-secondary rounded-[2rem] overflow-hidden border border-slate-100 transition-all duration-500 group-hover:shadow-xl">
                <div className="aspect-square overflow-hidden relative">
                  <img 
                    src={teacher.image} 
                    alt={teacher.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-serif text-brand-primary mb-1">{teacher.name}</h3>
                  <p className="text-brand-accent text-[10px] font-bold uppercase tracking-wider mb-3">{teacher.role}</p>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{teacher.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="kontak" className="bg-brand-primary text-white pt-24 pb-12 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-primary shadow-lg shadow-white/10">
                <GraduationCap size={28} />
              </div>
              <div>
                <span className="text-2xl font-serif font-bold block leading-none">Harapan Bangsa</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-bold">School of Excellence</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Mendidik dengan hati, membimbing dengan ilmu. Kami percaya setiap anak memiliki potensi unik yang perlu dikembangkan untuk masa depan yang lebih cerah.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Globe size={18} />, label: 'Web' },
                { icon: <Mail size={18} />, label: 'Email' },
                { icon: <Phone size={18} />, label: 'Call' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ y: -3, backgroundColor: 'rgba(255,255,255,1)', color: '#1e3a8a' }}
                  className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center transition-all cursor-pointer bg-white/5"
                >
                  {item.icon}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="text-lg font-serif mb-8 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
              Tautan Cepat
            </h4>
            <ul className="space-y-4">
              {[
                { name: 'Daftar Guru', id: 'guru' },
                { name: 'Visi & Misi', id: 'guru' },
                { name: 'Struktur Organisasi', id: 'guru' },
                { name: 'Fasilitas Kampus', id: 'guru' },
                { name: 'Kalender Akademik', id: 'akademik' }
              ].map((link) => (
                <li key={link.name}>
                  <button onClick={() => scrollToSection(link.id)} className="text-white/60 text-sm hover:text-brand-accent hover:translate-x-1 inline-block transition-all">
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="text-lg font-serif mb-8 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
              Akademik
            </h4>
            <ul className="space-y-4">
              {[
                { name: 'Pendaftaran Siswa', id: 'pendaftaran' },
                { name: 'Kurikulum Merdeka', id: 'akademik' },
                { name: 'Ekstrakurikuler', id: 'akademik' },
                { name: 'Beasiswa Prestasi', id: 'pendaftaran' },
                { name: 'Portal Orang Tua', id: 'kontak' }
              ].map((link) => (
                <li key={link.name}>
                  <button onClick={() => scrollToSection(link.id)} className="text-white/60 text-sm hover:text-brand-accent hover:translate-x-1 inline-block transition-all">
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-lg font-serif mb-8 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
              Hubungi Kami
            </h4>
            <div className="space-y-6">
              <div className="flex gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-accent transition-colors">
                  <MapPin size={18} className="text-brand-accent group-hover:text-white transition-colors" />
                </div>
                <div className="text-sm text-white/60 leading-relaxed">
                  Jl. Pendidikan No. 123, Jakarta Selatan, 12345
                </div>
              </div>
              <div className="flex gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-brand-accent transition-colors">
                  <Phone size={18} className="text-brand-accent group-hover:text-white transition-colors" />
                </div>
                <div className="text-sm text-white/60">
                  +62 21 1234 5678
                </div>
              </div>
              <div className="pt-4 border-t border-white/10">
                <p className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Jam Operasional</p>
                <p className="text-xs text-white/60">Senin - Jumat: 07.00 - 16.00 WIB</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[11px] text-white/40 uppercase tracking-[0.2em] font-medium">
            © 2026 Sekolah Harapan Bangsa. <span className="hidden sm:inline">Membangun Generasi Unggul.</span>
          </div>
          <div className="flex gap-8">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
              <a key={item} href="#" className="text-[11px] text-white/40 uppercase tracking-widest hover:text-brand-accent transition-colors font-medium">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

const AdminDashboard = ({ onLogout }: { onLogout: () => void }) => {
  const stats = [
    { label: 'Total Pendaftar', value: '124', icon: UserPlus, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Siswa Aktif', value: '1,200', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Guru & Staf', value: '85', icon: GraduationCap, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Prestasi Baru', value: '12', icon: Trophy, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  const recentRegistrations = [
    { name: 'Budi Santoso', level: 'SD', date: '04 Mar 2026', status: 'Pending' },
    { name: 'Siti Aminah', level: 'SMP', date: '03 Mar 2026', status: 'Verified' },
    { name: 'Andi Wijaya', level: 'Internasional', date: '02 Mar 2026', status: 'Pending' },
    { name: 'Rina Putri', level: 'SD', date: '01 Mar 2026', status: 'Verified' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-primary text-white hidden lg:flex flex-col">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-primary">
            <GraduationCap size={24} />
          </div>
          <span className="font-serif font-bold text-xl">Admin HB</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/10 rounded-xl text-sm font-medium">
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-sm font-medium text-white/60 hover:text-white transition-all">
            <UserPlus size={18} /> Pendaftaran
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-sm font-medium text-white/60 hover:text-white transition-all">
            <Users size={18} /> Data Siswa
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-sm font-medium text-white/60 hover:text-white transition-all">
            <BarChart3 size={18} /> Laporan
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-sm font-medium text-white/60 hover:text-white transition-all">
            <Settings size={18} /> Pengaturan
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500/20 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 transition-all"
          >
            <LogOut size={18} /> Keluar Panel
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h2 className="text-xl font-bold text-slate-800">Dashboard Overview</h2>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800">Administrator</p>
              <p className="text-xs text-slate-500">Super Admin</p>
            </div>
            <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" alt="Admin" />
            </div>
            <button 
              onClick={onLogout}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all ml-2"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </header>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 ${stat.bg} ${stat.color} rounded-2xl`}>
                    <stat.icon size={24} />
                  </div>
                  <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">+12%</span>
                </div>
                <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Pendaftaran Terbaru</h3>
                <button className="text-brand-primary text-sm font-bold hover:underline">Lihat Semua</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="px-6 py-4 font-bold">Nama Calon Siswa</th>
                      <th className="px-6 py-4 font-bold">Jenjang</th>
                      <th className="px-6 py-4 font-bold">Tanggal</th>
                      <th className="px-6 py-4 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentRegistrations.map((reg, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-slate-800">{reg.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{reg.level}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">{reg.date}</td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md ${
                            reg.status === 'Verified' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                          }`}>
                            {reg.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
              <h3 className="font-bold text-slate-800 mb-6">Aktivitas Sistem</h3>
              <div className="space-y-6">
                {[
                  { time: '2 jam yang lalu', action: 'Update kurikulum baru', user: 'Admin IT' },
                  { time: '5 jam yang lalu', action: 'Backup database berhasil', user: 'System' },
                  { time: 'Kemarin', action: 'Pendaftaran gelombang 2 dibuka', user: 'Admin Akademik' },
                ].map((act, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-brand-accent mt-2 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-slate-800">{act.action}</p>
                      <p className="text-xs text-slate-500">{act.user} • {act.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
                Lihat Log Lengkap
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = React.useState(false);
  const [isLoginOpen, setIsLoginOpen] = React.useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = React.useState(false);
  const [toast, setToast] = React.useState<{ message: string, isVisible: boolean }>({ message: '', isVisible: false });

  const showToast = (message: string) => {
    setToast({ message, isVisible: true });
    setTimeout(() => setToast(prev => ({ ...prev, isVisible: false })), 3000);
  };

  const handleFormSubmit = (e: React.FormEvent, type: 'login' | 'register') => {
    e.preventDefault();
    if (type === 'login') {
      setIsAdminLoggedIn(true);
      showToast('Berhasil masuk ke panel admin!');
    } else {
      showToast('Pendaftaran Anda telah diterima!');
    }
    setIsLoginOpen(false);
    setIsRegisterOpen(false);
  };

  if (isAdminLoggedIn) {
    return (
      <>
        <AdminDashboard onLogout={() => {
          setIsAdminLoggedIn(false);
          showToast('Berhasil keluar dari panel admin.');
        }} />
        <Toast 
          message={toast.message} 
          isVisible={toast.isVisible} 
          onClose={() => setToast(prev => ({ ...prev, isVisible: false }))} 
        />
      </>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar onOpenLogin={() => setIsLoginOpen(true)} />
      <main>
        <Hero onOpenRegister={() => setIsRegisterOpen(true)} onShowToast={showToast} />
        <Stats />
        <Teachers />
        <Programs />
        <News onShowToast={showToast} />
        <section id="pendaftaran" className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-brand-primary rounded-[3rem] p-12 lg:p-20 text-white text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="relative z-10">
                <h2 className="text-4xl lg:text-5xl font-serif mb-8">Siap Bergabung dengan Kami?</h2>
                <p className="text-white/70 text-lg mb-12 max-w-2xl mx-auto">
                  Jadilah bagian dari komunitas pembelajar yang dinamis dan inovatif. Pendaftaran untuk tahun ajaran baru telah dibuka.
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <button 
                    onClick={() => setIsRegisterOpen(true)}
                    className="bg-brand-accent text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl shadow-brand-accent/20"
                  >
                    Daftar Sekarang
                  </button>
                  <button 
                    onClick={() => showToast("Memulai unduhan brosur...")}
                    className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-2"
                  >
                    <Download size={20} /> Unduh Brosur
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Modals */}
      <Modal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} title="Login Admin">
        <form onSubmit={(e) => handleFormSubmit(e, 'login')} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Username / Email</label>
            <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-accent outline-none transition-all" placeholder="Masukkan username admin" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Kata Sandi</label>
            <input required type="password" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-accent outline-none transition-all" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all mt-4">
            Masuk Sekarang
          </button>
          <p className="text-center text-xs text-slate-400">Lupa akses admin? Hubungi IT Support.</p>
        </form>
      </Modal>

      <Modal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} title="Pendaftaran Siswa Baru">
        <form onSubmit={(e) => handleFormSubmit(e, 'register')} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap Calon Siswa</label>
            <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-accent outline-none transition-all" placeholder="Contoh: Budi Santoso" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Jenjang Pendidikan</label>
            <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-accent outline-none transition-all bg-white">
              <option>Pendidikan Dasar (SD)</option>
              <option>Pendidikan Menengah (SMP)</option>
              <option>Program Internasional</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nomor WhatsApp Orang Tua</label>
            <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-accent outline-none transition-all" placeholder="0812xxxx" />
          </div>
          <button type="submit" className="w-full bg-brand-accent text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all mt-4 shadow-lg shadow-brand-accent/20">
            Kirim Formulir
          </button>
          <p className="text-center text-xs text-slate-400">Tim kami akan menghubungi Anda dalam 1x24 jam.</p>
        </form>
      </Modal>

      <Toast 
        message={toast.message} 
        isVisible={toast.isVisible} 
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))} 
      />
    </div>
  );
}
