import { motion } from "framer-motion"
import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { LANGUAGES } from "../constants/languages";
import { FRAMEWORKS } from "../constants/frameworks";
import { TOOL_LIST } from "../constants/tools";
import { SOFT_SKILLS } from "../constants/softskills";
import { TABS } from "../constants/tabs";
import { PROJECTS } from "../constants/projects";
import { GALLERY } from "../constants/gallery";
import { BACKEND_LIST } from "../constants/backend";
import { SERVICES } from "../constants/services";
import Skills from "../components/Skills";
import ProjectCard from "../components/ProjectCard";
import TabButton from "../components/TabButton";
import Modal from "../components/Modal";
import ProjectModal from "../components/ProjectModal";
import ServiceCard from "../components/ServiceCard";
import FAQ from "./Faq";

const Right = () => {
    const {groupBy, selectedSection, isScrolled, toggleScroll} = useContext(AppContext);

    //scroll to section based on selected section
    useEffect(() => {
        const section = document.getElementById(selectedSection!);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }, [selectedSection]);

  return (
        <main className="mt-5 lg:mt-0 lg:w-[52%] lg:py-14">
            <motion.div id="about"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.5 }}
                className="h-screen lg:h-auto flex flex-col justify-center items-center py-10 lg:py-0 px-6 md:px-36 lg:px-12"
            >
                <motion.h1
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.5 }}
                    className="w-full heading text-2xl font-bold text-center lg:text-left tracking-widest uppercase lg:hidden">
                    About
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, filter: 'blur(4px)'}}
                    whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    viewport={{ once: true }}
                    className="text-black/80 dark:text-[#f9fafb]/70 mt-5 lg:mt-0 text-justify lg:text-left tracking-wide"
                >
                        
                    <motion.p 
                        animate={{
                            rotate: [0, 15, -10, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut"
                        }}
                        className="text-xl inline-block origin-bottom mr-2 hover:cursor-pointer">
                            👋🏽
                    </motion.p>

                        Hey there! My journey in tech began with a fascination for building things with code. As a kid, I was captivated by how websites worked and wanted to create my own, which sparked my passion for web development. That curiosity led me to pursue a <span className="font-semibold text-black dark:text-[#f9fafb]">degree in Computer Science</span> , where I honed my skills and learned the foundations of programming, setting the stage for my career.

                        <p className="mt-4">
                            Currently, I am a <span className="font-semibold text-black dark:text-[#f9fafb]">Frontend Developer</span> crafting smooth, intuitive, and reliable web experiences. My go to stack includes <span className="font-semibold text-black dark:text-[#f9fafb]">React, NextJs, TypeScript, and JavaScript</span> to bring ideas to life, <span className="font-semibold text-black dark:text-[#f9fafb]">Motion</span> for polished animations, and <span className="font-semibold text-black dark:text-[#f9fafb]">TailwindCSS</span> for fast, fun styling. I manage complex state with <span className="font-semibold text-black dark:text-[#f9fafb]">Redux Toolkit or Context API</span>, depending on the project needs. I also work with <span className="font-semibold text-black dark:text-[#f9fafb]">APIs</span> to make apps feel dynamic and leverage <span className="font-semibold text-black dark:text-[#f9fafb]">NodeJS, Express, NeonDB, Supabase and PostgreSQL</span> for backend support when necessary to ensure everything runs seamlessly.
                        </p>



                        <p className="mt-4">
                         Looking ahead, I am driven to solve real world problems with clean, thoughtful code that makes a lasting impact. My goal is to build web solutions that not only delight users but also contribute to meaningful, world changing solutions. I am always learning, tinkering, and eager to collaborate on projects that push boundaries and create value.
                        </p>
                </motion.div>
            </motion.div>

            <div id="services" className="py-10 px-6 md:px-24 lg:px-12">
                <motion.h1
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.5 }}
                    className="w-full heading text-2xl font-bold text-center lg:text-left tracking-tight uppercase">What I can do for you</motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.8 }}
                >
                    <div className="columns-1 xl:columns-2 space-y-10 xl:space-y-4 text-center lg:text-left gap-4 mt-5">
                        {
                        SERVICES.map((service, index) => (
                            <ServiceCard
                                key={index}
                                title={service.title}
                                desc={service.description}
                                tech={service.technologies}
                                icon={service.icon}
                                index={index}
                            />
                        ))
                        }
                    </div>
                </motion.div>
            </div>

            <div id="skills" className="flex flex-col justify-center items-center lg:justify-start lg:items-start py-10 px-6 md:px-36 lg:px-12">
                <motion.h1
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.8 }}
                    className="w-full heading text-2xl font-bold text-center lg:text-left tracking-tight uppercase">What I work with</motion.h1>

                <div className="columns-1 sm:columns-2 space-y-10 text-center lg:text-left gap-10 mt-5">
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 3 }}
                        className="flex flex-col gap-2 break-inside-avoid"
                    >
                        <h2 className="heading leading-5 md:text-lg font-semibold">Languages</h2>
                        <ul className="flex flex-col items-center lg:items-start gap-2">
                            {LANGUAGES.map((x, index) => (
                                <li key={index}><Skills url={x.url} name={x.name} icon={x.icon} index={index}/></li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 3.2 }}
                        className="flex flex-col gap-2 break-inside-avoid"
                    >
                        <h2 className="heading leading-5 md:text-lg font-semibold">Frameworks & Libraries</h2>
                        <ul className="flex flex-col items-center lg:items-start gap-2">
                            {FRAMEWORKS.map((x, index) => (
                                <li key={index}><Skills url={x.url} name={x.name} icon={x.icon} index={index} desc={x.description}/></li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 3.4 }}
                        className="flex flex-col gap-2 break-inside-avoid"
                    >
                        <h2 className="heading leading-5 md:text-lg font-semibold">Tools & Softwares</h2>
                        <ul className="flex flex-col items-center lg:items-start gap-2">
                            {TOOL_LIST.map((x, index) =>(
                                <li key={index}><Skills url={x.url} name={x.name} icon={x.icon} index={index} desc={x.description}/></li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 3.4 }}
                        className="flex flex-col gap-2 break-inside-avoid"
                    >
                        <h2 className="heading leading-5 md:text-lg font-semibold">Backend</h2>
                        <ul className="flex flex-col items-center lg:items-start gap-2">
                            {BACKEND_LIST.map((x, index) =>(
                                <li key={index}><Skills url={x.url} name={x.name} icon={x.icon} index={index} desc={x.description}/></li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 3.6 }}
                        className="flex flex-col gap-2 break-inside-avoid"
                    >
                        <h2 className="heading leading-5 md:text-lg font-semibold">Soft Skills</h2>
                        <ul className="flex flex-col items-center lg:items-start gap-2">
                            {SOFT_SKILLS.map((x, index) => (
                                <li key={index}><Skills url={x.url} name={x.name} icon={x.icon} index={index} desc={x.description}/></li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

            </div>

            <motion.div 
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 3.8 }}
                id="projects" className="py-10 px-6 md:px-24 lg:px-12"
            >
                <h1 className="w-full heading text-2xl font-bold text-center lg:text-left tracking-tight uppercase">Projects</h1>
                <div className="cards w-full flex flex-col items-center lg:items-start gap-6 mt-5">
                    <div className="tabs w-full sm:w-fit flex gap-2 lg:gap-3 items-center overflow-x-scroll py-3 px-3 rounded-full md:sticky top-4 bg-[#f9fafb]/80 dark:bg-[#787878]/50 backdrop-blur-sm z-30">
                        {TABS.map((tab, index) => (
                            <TabButton 
                                key={index}
                                title={tab.title}
                                index={tab.id}
                                icon={tab.icon}
                            />
                        ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-10 xl:gap-4">
                        {
                            PROJECTS.map((project, index) => (
                                (project.group.includes(groupBy) || groupBy === "all") && <ProjectCard key={index} index={index} title={project.title} imgSrc={project.image} tech={project.tag || []} url={project.url} desc={project.description} construction={project.construction}/>
                            ))
                        }
                    </div>

                    {/* Project Detail Modals */}
                    {PROJECTS.map((project, index) => (
                        <ProjectModal key={index} project={{ ...project, index }} />
                    ))}
                </div>
            </motion.div>
            

          {/* Gallery section  */}
            <motion.div 
                id="gallery"
                className="px-6 md:px-36 lg:px-12 py-10"
            > 
                <motion.h1
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.8 }}
                    className="w-full heading text-2xl font-bold text-center lg:text-left tracking-tight uppercase"
                >Gallery</motion.h1>
                    
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 h-fit mt-5">
                    {
                        GALLERY.map((item, index) => (
                            <Modal key={index} imgSrc={item.img} desc={item.desc} alt={item.img+"alt"} index={item.id}/>
                        ))
                    }
                </div>
            </motion.div>

          {/* FAQ section  */}
            <motion.div 
                id="faq"
                className="px-6 md:px-36 lg:px-12 py-10"
            > 
                <motion.h1
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 3.0 }}
                    className="w-full heading text-2xl font-bold text-center lg:text-left tracking-tight uppercase"
                >Frequently Asked Questions</motion.h1>
                    
                <FAQ />
            </motion.div>

            <div className="w-full flex flex-col mt-10 pb-24 px-6 md:px-36 lg:px-12 justify-center items-center text-center text-black dark:text-[#f9fafb] lg:bg-inherit lg:dark:bg-inherit">
                <p className="text-2xl font-semibold mt-10">Let us work on something together!</p>
                <p className="text-sm mt-2 opacity-80">Feel free to reach out for <a href="mailto:aosakhogba@gmail.com" className=" font-semibold underline animate-pulse border-indigo-500 dark:border-green-400 text-black hover:text-inherit dark:text-[#f9fafb]/60 dark:hover:text-[#f9fafb] bg-transparent ">collaboration or just a chat!</a></p>
            </div>

            {isScrolled && <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="group flex flex-col items-center gap-2 fixed w-fit bottom-4 right-5 text-black/70 hover:text-inherit dark:text-[#f9fafb]/60 dark:hover:text-[#f9fafb] z-[100] cursor-pointer"
                onClick={toggleScroll}
            >
                <span aria-label="scroll-down" className="flex items-center justify-center size-[70px] border-[5px] border-[#f5f5f5] dark:border-[#000000] lg:flex-col text-white dark:text-black dark:bg-[#f5f5f5]/80 bg-[#1f2937] backdrop-blur-sm shadow-lg rounded-full">
                    <i className="bi bi-arrow-up"></i>
                </span>
                {/* <p className="text-[10px] px-2 flex flex-col justify-center items-center gap-0 text-center border-[1px] border-black/30 group-hover:border-black dark:border-[#f9fafb]/50 dark:group-hover:border-[#f9fafb] dark:bg-[#1c1c1c] bg-[#f9fafb] rounded-lg">Go To Top</p> */}
            </motion.div>}
        </main>
  )
}

export default Right