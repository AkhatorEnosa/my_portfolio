import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";

interface ProjectModalProps {
  project: {
    title: string;
    image: string;
    description: string;
    tag: string[];
    url: string;
    sourceUrl?: string;
    features?: string[];
    index: number;
  };
}

const ProjectModal = ({ project }: ProjectModalProps) => {
  const [show, setShow] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
const body = document.body;

  // Capture the ID from the URL
  const activeProjectId = searchParams.get("project");

  // Sync 'show' state with URL param
  useEffect(() => {
    if (activeProjectId === project.index.toString()) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [activeProjectId, project.index]);

    // disable scroll if a project modal is opened
    useEffect(() => {
        const shouldHideScroll = show;
        body.style.overflowY = shouldHideScroll ? 'hidden' : 'auto';

        return () => {
            body.style.overflowY = 'auto';
        };
    }, [show]);

  // Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && show) {
        navigate("/");
      }
    };

    if (show) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [show, navigate]);

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate("/");
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      navigate("/");
    }
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 w-screen h-screen z-[160] flex justify-center items-center p-4"
        onClick={handleBackdropClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-modal-title-${project.index}`}
      >
        {/* Backdrop */}
        <div className="absolute top-0 left-0 w-full h-full bg-indigo-500/10 dark:bg-green-400/10 backdrop-blur-sm"  onClick={handleClose}/>
        

        {/* Close Button */}
        {show && (
            <div 
                aria-label="Close modal" 
                onClick={handleClose} 
                className="absolute top-5 right-5 px-3 py-1 text-xs dark:bg-[#f9fafb] bg-black text-[#f9fafb] dark:text-black rounded-full flex items-center gap-1 font-semibold cursor-pointer z-[170]"
            >
                <i className="bi bi-x-lg text-red-600" aria-hidden="true"></i> Close
            </div>
        )}

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="relative w-full max-w-4xl max-h-[85vh] bg-[#f9fafb] dark:bg-[#1c1c1c] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        >

          {/* Scrollable Content */}
            <div className="overflow-y-auto flex-1">
                {/* Project Image */}
                <div className="w-full h-64 md:h-80 overflow-hidden sticky top-0">
                    <img
                        src={project.image}
                        alt={`Screenshot of ${project.title} project`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                </div>

                {/* Project Details */}
                <div className="relative rounded-2xl bg-[#f9fafb] dark:bg-[#1c1c1c] shadow-2xl p-6 md:p-8 lg:pt-16 space-y-6 z-[100]">
                    {/* Title */}
                    <h2 id={`project-modal-title-${project.index}`}     className="text-2xl md:text-3xl font-bold text-black dark:text-[#f9fafb] capitalize">
                        {project.title}
                    </h2>

                    {/* Description */}
                    <p className="text-black/80 dark:text-[#f9fafb]/80 leading-relaxed">
                        {project.description}
                    </p>

                    {/* Features */}
                    {project.features && project.features.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold text-black dark:text-[#f9fafb]">
                                Key Features
                            </h3>
                            <ul className="space-y-2">
                                {project.features.map((feature, idx) => (
                                <li
                                    key={idx}
                                    className="flex items-center gap-2 text-black/80 dark:text-[#f9fafb]/80"
                                >
                                    <i
                                    className="bi bi-check-circle-fill text-indigo-500 dark:text-green-400 text-sm"
                                    aria-hidden="true"
                                    ></i>
                                    <span>{feature}</span>
                                </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Technology Tags */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-black dark:text-[#f9fafb]">
                            Technologies Used
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {project.tag.map((tech, idx) => (
                                <span
                                key={idx}
                                className="px-3 py-1 text-sm font-semibold text-indigo-500 dark:text-green-400 bg-indigo-500/10 dark:bg-green-400/10 border border-indigo-500/30 dark:border-green-400/30 rounded-full"
                                >
                                {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="sticky bottom-0 flex items-center justify-center bg-[#f9fafb]/95 dark:bg-[#1c1c1c]/95 py-4">
                        <div className="w-[60%] flex flex-col sm:flex-row gap-3">
                            {project.sourceUrl && (
                                <a
                                    href={project.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-[1px] border-black dark:border-[#f9fafb] text-black dark:text-[#f9fafb] font-extralight hover:font-medium rounded-full hover:text-[#f9fafb] dark:hover:text-black hover:bg-black dark:hover:bg-[#f9fafb] transition-all"
                                    aria-label={`View source code of ${project.title} on GitHub`}
                                >
                                    <i className="bi bi-github" aria-hidden="true"></i>
                                    View Source
                                </a>
                            )}
                            
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-indigo-500 dark:bg-green-400 text-white font-extralight hover:font-medium rounded-full hover:bg-indigo-600 dark:hover:bg-green-500 transition-all"
                                aria-label={`View live demo of ${project.title}`}
                            >
                            <i className="bi bi-eye-fill" aria-hidden="true"></i>
                                View Live Demo
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectModal;