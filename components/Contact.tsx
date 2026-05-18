import React, { useState } from 'react';
import { Phone, Mail, Clock, Send, MapPin, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { motion } from 'framer-motion';
import LocationModal from './LocationModal';

const Contact: React.FC = () => {
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Form State
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: '',
        message: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('submitting');

        // Construct email body
        const subject = encodeURIComponent("Nueva Solicitud de Cotización - Sitio Web");
        const body = encodeURIComponent(
            `Nombre: ${formData.name}\n` +
            `Teléfono: ${formData.phone}\n` +
            `Servicio de interés: ${formData.service}\n` +
            `Detalles adicionales: ${formData.message}`
        );

        // Open email client
        window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;

        // Show success message
        setTimeout(() => {
            setFormStatus('success');
            setFormData({ name: '', phone: '', service: '', message: '' });
        }, 1000);
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

  return (
    <section id="contacto" className="py-12 md:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
            
            {/* Info Column */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-5 space-y-12"
            >
                <div className="space-y-4">
                    <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-black text-brand-dark tracking-tight leading-tight">Hablemos</h2>
                    <p className="text-xl text-gray-500 font-light leading-relaxed">
                        ¿Problemas de plagas? La solución empieza con un mensaje directo a Joel Flores. Atención inmediata en León, Gto.
                    </p>
                    <div className="bg-brand-red/5 border-l-4 border-brand-red px-5 py-4 rounded-r-2xl max-w-md mt-4 shadow-soft">
                      <p className="text-brand-dark font-extrabold text-base italic leading-snug">
                        "Si de plaga se trata, <span className="text-brand-red">FLORÁN</span> tiene la solución"
                      </p>
                    </div>
                </div>

                <div className="space-y-8">
                    <ContactItem 
                        icon={Phone} 
                        title="Líneas de Atención" 
                        content="Ver 3 teléfonos de contacto" 
                        onClick={handleOpenModal}
                    />
                    <ContactItem 
                        icon={Mail} 
                        title="Correo Electrónico" 
                        content={CONTACT_INFO.email} 
                        href={`mailto:${CONTACT_INFO.email}`} 
                    />
                    <ContactItem 
                        icon={Clock} 
                        title="Disponibilidad" 
                        content={`${CONTACT_INFO.schedule} - Emergencias 24/7`} 
                    />
                    <ContactItem 
                        icon={MapPin} 
                        title="Dirección de la Base" 
                        content={CONTACT_INFO.address} 
                    />
                </div>
            </motion.div>

            {/* Form Column */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
                <div className="bg-brand-gray rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100/50">
                    <h3 className="font-display text-2xl font-bold text-brand-dark mb-8">Solicitar Cotización y Diagnóstico</h3>
                    
                    {formStatus === 'success' ? (
                        <div className="bg-white p-8 rounded-3xl text-center shadow-sm py-16">
                            <div className="w-16 h-16 bg-red-100 text-brand-red rounded-full flex items-center justify-center mx-auto mb-4">
                                <Send size={32} />
                            </div>
                            <p className="font-display font-bold text-2xl text-brand-dark mb-2">¡Solicitud Generada!</p>
                            <p className="text-gray-500 mb-6 font-light">Se ha abierto tu cliente de correo para enviar la información.</p>
                            <button 
                                onClick={() => setFormStatus('idle')}
                                className="text-brand-red font-bold hover:underline"
                            >
                                Enviar nueva solicitud
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <InputGroup 
                                    label="Nombre" 
                                    id="name" 
                                    placeholder="Tu nombre completo" 
                                    type="text" 
                                    value={formData.name}
                                    onChange={handleInputChange}
                                />
                                <InputGroup 
                                    label="Teléfono" 
                                    id="phone" 
                                    placeholder="10 dígitos" 
                                    type="tel" 
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div>
                                <label htmlFor="service" className="block text-sm font-bold text-brand-dark mb-2 ml-2 font-sans">Servicio Requerido</label>
                                <div className="relative">
                                    <select 
                                        id="service" 
                                        value={formData.service}
                                        onChange={handleInputChange}
                                        className="w-full px-6 py-4 bg-white border border-transparent rounded-2xl focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 shadow-sm outline-none transition-all duration-200 text-gray-700 appearance-none font-medium text-sm"
                                        required
                                    >
                                        <option value="">Selecciona el tipo de servicio...</option>
                                        <option value="Fumigación Residencial">Fumigación Residencial</option>
                                        <option value="Fumigación Preventiva">Fumigación Preventiva</option>
                                        <option value="Sanitización Profesional">Sanitización Profesional</option>
                                        <option value="Control de Plagas Especial">Control de Plagas Especial</option>
                                        <option value="Otro">Otro / No listado</option>
                                    </select>
                                    <div className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-bold text-brand-dark mb-2 ml-2 font-sans">Detalles del Problema</label>
                                <textarea 
                                    id="message" 
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={4} 
                                    className="w-full px-6 py-4 bg-white border border-transparent rounded-2xl focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 shadow-sm outline-none transition-all duration-200 text-gray-700 resize-none font-medium placeholder-gray-300 text-sm"
                                    placeholder="¿Dónde viste la plaga? ¿Qué tipo de espacio es? (casa, restaurante, etc.)"
                                ></textarea>
                            </div>

                            <motion.button 
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                type="submit" 
                                className="w-full bg-brand-dark text-white font-bold py-5 rounded-2xl hover:bg-brand-red transition-all duration-300 flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-red-950/15"
                            >
                                Hablar con un especialista <ArrowRight size={20} />
                            </motion.button>
                        </form>
                    )}
                </div>
            </motion.div>

        </div>
      </div>
      
      <LocationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

interface ContactItemProps {
    icon: React.ElementType;
    title: string;
    content: string;
    href?: string;
    onClick?: () => void;
}

const ContactItem: React.FC<ContactItemProps> = ({ icon: Icon, title, content, href, onClick }) => (
    <div className="flex items-center gap-4 group">
        <div className="w-14 h-14 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-brand-dark group-hover:bg-brand-red group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-sm">
            <Icon size={24} />
        </div>
        <div>
            <h4 className="font-display font-bold text-brand-dark text-lg leading-tight">{title}</h4>
            {onClick ? (
                 <button onClick={onClick} className="text-gray-500 hover:text-brand-red transition-colors font-medium text-left text-sm mt-0.5">
                    {content}
                 </button>
            ) : href ? (
                <a href={href} className="text-gray-500 hover:text-brand-red transition-colors font-medium text-sm mt-0.5">{content}</a>
            ) : (
                <p className="text-gray-500 font-medium text-sm mt-0.5" dangerouslySetInnerHTML={{ __html: content }}></p>
            )}
        </div>
    </div>
);

interface InputGroupProps {
    label: string;
    id: string;
    placeholder: string;
    type: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputGroup: React.FC<InputGroupProps> = ({ label, id, placeholder, type, value, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-bold text-brand-dark mb-2 ml-2 font-sans">{label}</label>
        <input 
            type={type} 
            id={id} 
            value={value}
            onChange={onChange}
            required 
            className="w-full px-6 py-4 bg-white border border-transparent rounded-2xl focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 shadow-sm outline-none transition-all duration-200 text-gray-700 placeholder-gray-300 font-medium text-sm"
            placeholder={placeholder}
        />
    </div>
);

export default Contact;