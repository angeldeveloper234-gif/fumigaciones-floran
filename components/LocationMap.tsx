import React from 'react';
import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const LocationMap: React.FC = () => {
    return (
        <section className="relative w-full h-[40vh] md:h-[50vh] min-h-[350px] md:min-h-[450px] bg-brand-gray overflow-hidden">
            {/* Google Maps Iframe */}
            {/* Personalized with CSS filter to match brand aesthetics, turning normal on hover */}
            <iframe 
                src="https://maps.google.com/maps?q=Fumigaciones+Floran,+Le%C3%B3n,+Guanajuato&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 focus:grayscale-0 focus:opacity-100"
                title="Ubicación de Fumigaciones Florán"
            ></iframe>
            
            {/* Soft overlay to prevent immediate pointer capture and add aesthetic framing */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-brand-gray/50 to-transparent"></div>
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(15,23,42,0.1)]"></div>
            
            {/* Floating Card Container for Centering in Mobile and Left-alignment in Desktop without Framer Motion Translate Conflict */}
            <div className="absolute bottom-8 left-0 right-0 md:left-12 md:right-auto flex justify-center md:justify-start pointer-events-none z-20 w-full md:w-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="bg-white/95 backdrop-blur-xl p-6 md:p-8 rounded-3xl shadow-card border border-gray-100/50 w-[90%] sm:w-[85%] md:w-[420px] pointer-events-auto"
                >
                    <div className="flex items-start gap-5">
                        <div className="w-14 h-14 bg-brand-red text-white rounded-2xl flex items-center justify-center shrink-0 shadow-soft">
                            <MapPin size={28} />
                        </div>
                        <div>
                            <h4 className="font-display font-bold text-brand-dark text-xl leading-tight">Fumigaciones Florán</h4>
                            <p className="text-gray-500 font-medium text-sm mt-2 leading-relaxed">
                                Control Profesional de Plagas en León, Guanajuato. Especialistas en fumigación residencial con soluciones preventivas para tu hogar o negocio local.
                            </p>
                            <a 
                                href="https://www.google.com/maps/place/FUMIGACIONES+FLORAN/@21.1296041,-101.7295885,15.9z/data=!4m10!1m2!2m1!1scontrol+de+plagas+en+Le%C3%B3n+Guanajuato+M%C3%A9xico!3m6!1s0x842bb9a9737cf119:0x93ea26782ee9a32d!8m2!3d21.1763767!4d-101.6581484!15sCi1jb250cm9sIGRlIHBsYWdhcyBlbiBMZcOzbiBHdWFuYWp1YXRvIE3DqXhpY29aLyItY29udHJvbCBkZSBwbGFnYXMgZW4gbGXDs24gZ3VhbmFqdWF0byBtw6l4aWNvkgEUcGVzdF9jb250cm9sX3NlcnZpY2WaASNDaFpEU1VoTk1HOW5TMFZKUTBGblNVTXRjRnBpV0VSM0VBReABAPoBBAgAEB4!16s%2Fg%2F11fk4f2cwj" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 mt-4 font-bold text-brand-red text-sm hover:text-brand-dark transition-colors duration-200"
                            >
                                Abrir en Google Maps <span className="text-lg leading-none">&rarr;</span>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default LocationMap;
