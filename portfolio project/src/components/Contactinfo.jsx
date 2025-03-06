import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";

const SocialIcon = ({ Icon, href, color, rotation, isInView }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="absolute w-10 h-10 md:w-14 md:h-14 flex items-center justify-center bg-gray-300 dark:bg-gray-800 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
    initial={{
      transform: `rotate(${rotation}deg) translateY(0px) rotate(-${rotation}deg)`,
    }}
    animate={{
      transform: isInView
        ? `rotate(${rotation}deg) translateY(-70px) rotate(-${rotation}deg)`
        : `rotate(${rotation}deg) translateY(0px) rotate(-${rotation}deg)`,
    }}
    transition={{ duration: 0.5, delay: rotation * 0.002 }} 
  >
    <Icon
      className="w-4 h-4 md:w-6 md:h-6 transition-colors duration-300 hover:text-white"
      style={{ color }}
    />
  </motion.a>
);

const ContactInfo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { triggerOnce: false, margin: "-50px" });

  return (
    <div ref={ref} className="flex flex-col items-center gap-6 text-white mt-6">
      <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
        
        <a
          href="https://www.linkedin.com/in/sonu-kumar-15b6b3239/"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-gray-300 dark:bg-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-20"
        >
          <FaLinkedin className="w-full h-full text-[#0077B5]" />
        </a>

        
        <SocialIcon
          Icon={FaWhatsapp}
          href="https://wa.me/7520382724"
          color="#25D366"
          rotation={0}
          isInView={isInView}
        />
        <SocialIcon
          Icon={AiOutlineMail}
          href="mailto:your-email@gmail.com"
          color="#EA4335"
          rotation={72}
          isInView={isInView}
        />
        <SocialIcon
          Icon={FaGithub}
          href="https://github.com/Sonucs12"
          color="black"
          rotation={144}
          isInView={isInView}
        />
        <SocialIcon
          Icon={FaInstagram}
          href="https://www.instagram.com/sonu_cs12?igsh=MWtpY3Z5YXA5OG9yeg=="
          color="#E1306C"
          rotation={216}
          isInView={isInView}
        />
        <SocialIcon
          Icon={FaYoutube}
          href="https://www.youtube.com/@Codingsuno-g4l"
          color="#FF0000"
          rotation={288}
          isInView={isInView}
        />
      </div>
    </div>
  );
};

export default ContactInfo;
