import { motion } from "framer-motion";
import "./App.css";
function EnvelopeCard({ message }) {
  return (
    <motion.div
      className="envelope"
      initial={{ rotateX: 0 }}
      whileInView={{ rotateX: 180 }}
      viewport={{ amount: 0.6 }}
      transition={{ duration: 0.6 }}
    >

      <div className="flap"></div>

      <div className="letter">
        {message}
      </div>

    </motion.div>
  );
}

export default EnvelopeCard;