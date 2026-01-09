"use client";
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import SectionTitle from "../common/SectionTitle";   
import ProjectCard from "./ProjectCard";
  export default function ProjectsSection() {
     return (
  <div className="project-one">
            <div className="container">
                <div className="project-one__top">
                    <SectionTitle
                                tagline="Portfolio"
                                title="Featured Portfolio"
                              />
                    
                    <div className="project-one__top-btn">
                        <a href="projects.html" className="thm-btn">
                            <span>View All Project</span>
                            <i className="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
                <div className="project-one__inner">
                    <div className="swiper-container project-one__carousel">
                        <div className="swiper-wrapper">
                             <Swiper
                                spaceBetween={50}
                                slidesPerView={3}
                                onSlideChange={() => console.log('slide change')}
                                onSwiper={(swiper) => console.log(swiper)}
                                >
                                    <SwiperSlide>
                                        <ProjectCard  image="assets/images/project/project-v1-1.jpg"
                                                title="Social Media Dashboard"
                                                subtitle="All-in-one social media control" />
                                </SwiperSlide>
                                <SwiperSlide>
                                    <ProjectCard  image="assets/images/project/project-v1-2.jpg"
                                        title="Laptop Layout Showcase" 
                                        subtitle="Brand identity refresh for a local business" />
                                </SwiperSlide>
                                <SwiperSlide>
                                    <ProjectCard  image="assets/images/project/project-v1-3.jpg"
                                        title="branding mackup design"
                                        subtitle="Brand identity refresh for a local business" />
                                </SwiperSlide>
                                <SwiperSlide>
                                    <ProjectCard  image="assets/images/project/project-v1-4.jpg"
                                        title="Learning Mangement"
                                        subtitle="Brand identity refresh for a local business" />
                                </SwiperSlide>
                                <SwiperSlide>
                                    <ProjectCard  image="assets/images/project/project-v1-5.jpg"
                                        title="Mobile App Design"
                                        subtitle="Brand identity refresh for a local business" />
                                </SwiperSlide>
                                <SwiperSlide>
                                    <ProjectCard  image="assets/images/project/project-v1-6.jpg"
                                        title="Web Site Design"
                                        subtitle="Brand identity refresh for a local business" />
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                    <div className="project-one__nav">
                        <div className="project-one__nav-prev">
                            <span><i className="fa fa-solid fa-arrow-left left" aria-hidden="true"></i></span>
                        </div>
                        <div className="project-one__nav-next">
                            <span><i className="fa fa-solid fa-arrow-right right" aria-hidden="true"></i></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        );
  }