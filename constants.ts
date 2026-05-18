import { Bug, SprayCan, ShieldCheck, MapPin, Phone, Mail, Clock, Home, Building2, ShieldAlert, CloudFog } from 'lucide-react';
import { Testimonial, NavLink, MethodItem } from './types';

export const COLORS = {
  primary: '#CC0000',
  secondary: '#1B365D',
  text: '#0F172A',
  white: '#FFFFFF'
};

export const CONTACT_INFO = {
  phone1: "(477) 764 3883",
  phone2: "(477) 304 1741",
  phone3: "(477) 409 7187",
  phoneFormatted: "(477) 764 3883",
  phone: "+52 477 764 3883",
  whatsapp: "524777643883",
  whatsappFormatted: "(477) 764 3883",
  email: "contacto@fumigacionesfloran.com",
  schedule: "24/7",
  address: "Vía Dante #322, Villa Magna, C.P. 37287, León, Guanajuato",
  license: "19 AP 11 020 0003",
  owner: "Joel Flores — Exterminador"
};

export const LOGO_LIGHT = "/floran-logo.png";
export const LOGO_DARK = "/floran-logo.png";

export const BRANCHES = [
  {
    id: 'linea-principal',
    name: "Línea Principal (Joel Flores)",
    phone: "4777643883"
  },
  {
    id: 'linea-secundaria',
    name: "Línea Secundaria",
    phone: "4773041741"
  },
  {
    id: 'linea-emergencias',
    name: "Línea de Emergencias 24/7",
    phone: "4774097187"
  }
];

export const NAV_LINKS: NavLink[] = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Métodos', href: '#metodo' },
  { label: 'Opiniones', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
];

export const SERVICES_LIST = [
  {
    name: "Fumigación Residencial",
    description: "Protección integral contra cucarachas, hormigas, arañas y alacranes en casas, departamentos e inmuebles particulares. (Ideal también para oficinas locales).",
    icon: Home,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Fumigación Preventiva",
    description: "Barreras perimetrales y de sellado de alta duración en patios, cocheras y accesos. Perfecto para anticipar plagas en hogares y negocios locales.",
    icon: ShieldCheck,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Sanitización de Espacios",
    description: "Desinfección profunda de superficies con productos ecológicos grado hospitalario. Diseñado para habitaciones infantiles y locales comerciales.",
    icon: SprayCan,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Control de Plagas Especial",
    description: "Tratamientos de alta potencia para erradicar termitas, roedores y alacranes. Respaldo certificado y garantía por escrito para tu hogar o comercio.",
    icon: ShieldAlert,
    image: "https://images.unsplash.com/photo-1560743173-567a3b5658b1?auto=format&fit=crop&q=80&w=800"
  }
];

export const METHODS: MethodItem[] = [
  {
    title: "Aspersión Perimetral",
    description: "Aplicación líquida focalizada para crear barreras químicas de protección duradera.",
    icon: SprayCan
  },
  {
    title: "Cebo en Gel",
    description: "Tratamiento de alta atracción para control biológico y total de cucarachas y hormigas.",
    icon: Bug
  },
  {
    title: "Nebulización en Frío",
    description: "Esparcimiento de microgotas ultra finas que penetran en cualquier rendija y espacio aéreo.",
    icon: Clock
  },
  {
    title: "Polvos Especiales",
    description: "Aplicación residual en grietas y hendiduras profundas para erradicar nidos subterráneos.",
    icon: ShieldCheck
  },
  {
    title: "Termonebulización",
    description: "Niebla térmica de alta densidad ideal para áreas amplias, techos y zonas de difícil acceso.",
    icon: CloudFog
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "María Fernández (Residencia León)",
    rating: 5,
    text: "Excelente servicio de fumigación residencial. Tenía un problema grave de hormigas y alacranes, y lo resolvieron de inmediato. Muy seguro para mis perros."
  },
  {
    id: 2,
    name: "Carlos Méndez (Restaurante en León)",
    rating: 5,
    text: "Contraté a Fumigaciones Florán para mi negocio de alimentos. Súper profesionales, nos entregaron la Licencia Sanitaria y certificados para COFEPRIS en regla."
  },
  {
    id: 3,
    name: "Ana Solís (Oficina en León)",
    rating: 5,
    text: "Su servicio de sanitización y control de plagas es excepcional. Muy rápidos, puntuales y precios justos. Joel resolvió todas nuestras dudas."
  }
];

export const COVERAGE_AREAS = [
  "León (Zona Metropolitana)",
  "Silao",
  "San Francisco del Rincón",
  "Purísima del Rincón",
  "Guanajuato Capital"
];