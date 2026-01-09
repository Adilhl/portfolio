import FaqItem from "./FaqItem";
import SectionTitle from "../common/SectionTitle";
export default function FaqSection() {
    return(
           <section className="faq-two">
            <div className="container">
                <SectionTitle
                    tagline="FAQ"
                    title="Frequently Asked Questions"
                    center
                />
              
                <div className="faq-two__content">
                    <div className="accrodion-grp faq-two-accrodion" data-grp-name="faq-two-accrodion-1">
                        <FaqItem 
                            question="Q1. What services do you offer?"
                            answer="I specialize in web design, WordPress development, and front-end solutions.
                                    I also provide UI/UX design, website optimization, and maintenance support
                                    for clients looking for long-term collaboration."
                            active
                        />
                        <FaqItem 
                            question="Q2. What are your payment terms?"
                            answer="Usually, I require a 50% upfront payment before starting and the remaining
                                    50% upon project completion. For larger projects, milestone-based payments
                                    can be arranged."
                        />  
                        <FaqItem 
                            question="Q3. How can I get started?"
                            answer="You can contact me through the contact form on my website or email me
                                    directly. Share your project details, and I’ll get back to you with a free
                                    quote and timeline."
                        />
                        <FaqItem 
                            question="Q4. What tools and technologies do you use?"
                            answer="I use tools like Figma, Adobe XD, and Photoshop for design. For development,
                                    I primarily work with WordPress, Elementor, HTML, CSS, JavaScript, and
                                    Bootstrap."
                        />
                        <FaqItem 
                            question="Q5. Do you offer post-launch support?"
                            answer="Yes, I provide post-launch support and maintenance packages to ensure your
                                    website remains updated, secure, and optimized for performance."
                        />  

                    </div>
                </div>
               
            </div>
        </section>
    )
}
