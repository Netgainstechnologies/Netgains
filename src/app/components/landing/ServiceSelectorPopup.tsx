import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Shield, Server, Globe, Database, Network, Zap, TrendingUp } from "lucide-react";
import { useEffect } from "react";
import { getServiceRoute } from "../../utils/serviceRoutes";

export interface Service {
  id: number;
  name: string;
  description: string;
  icon: string;
  accentColor: string;
  route: string;
}

interface ServiceSelectorPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (page: string) => void;
  services: Service[];
  title: string;
  subtitle?: string;
}

const iconMap: Record<string, any> = {
  Mail,
  Shield,
  Server,
  Globe,
  Database,
  Network,
  Zap,
  TrendingUp
};

export function ServiceSelectorPopup({ isOpen, onClose, onNavigate, services, title, subtitle }: ServiceSelectorPopupProps) {
  // Prevent body scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleServiceClick = (route: string) => {
    onClose();
    if (onNavigate) {
      onNavigate(getServiceRoute(route));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9998]"
            style={{ backdropFilter: 'blur(8px)' }}
          />

          {/* Popup Container - Desktop: centered modal, Mobile: bottom sheet */}
          <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="bg-white w-full sm:w-auto sm:max-w-4xl sm:rounded-2xl rounded-t-3xl shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 sm:p-8 border-b-2 border-gray-100 flex-shrink-0">
                <div>
                  <h2 className="text-2xl sm:text-3xl text-[#1A1A1A] mb-2">
                    {title}
                  </h2>
                  {subtitle && <p className="text-sm sm:text-base text-[#7A7A7A]">
                    {subtitle}
                  </p>}
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors flex-shrink-0 ml-4"
                  aria-label="Close service selector"
                >
                  <X className="w-5 h-5 text-[#4A4A4A]" />
                </button>
              </div>

              {/* Services Grid */}
              <div className="p-6 sm:p-8 flex-grow">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((service, index) => {
                    const IconComponent = iconMap[service.icon];
                    return (
                      <motion.button
                        key={service.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.2 }}
                        onClick={() => handleServiceClick(service.route)}
                        className="group relative bg-white border-2 border-gray-200 hover:border-[#0060b4] rounded-xl p-5 text-left transition-all duration-200 hover:shadow-lg"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {/* Icon */}
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-md"
                          style={{
                            backgroundColor: service.accentColor,
                          }}
                        >
                          {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                        </div>

                        {/* Service Name */}
                        <h3 className="text-lg mb-2 text-[#1A1A1A] group-hover:text-[#0060b4] transition-colors">
                          {service.name}
                        </h3>

                        {/* Service Description */}
                        <p className="text-sm text-[#7A7A7A] leading-relaxed">
                          {service.description}
                        </p>

                        {/* Hover Indicator */}
                        <div
                          className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-300 rounded-b-xl"
                          style={{
                            backgroundColor: service.accentColor,
                          }}
                        />
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile bottom indicator */}
              <div className="sm:hidden flex items-center justify-center py-3 border-t-2 border-gray-100 flex-shrink-0">
                <div className="w-12 h-1 bg-gray-300 rounded-full" />
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}