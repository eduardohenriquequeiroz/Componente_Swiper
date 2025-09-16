import './Footer.css';
import Btn from '../Btn/Btn';

export default function Footer() {
  return (
    <footer className="cta-footer-container">
      <div className="cta-footer-content">
        <h2 className="cta-footer-title">
          O Paraíso da Copa do Mundo leva você aos melhores hotéis dos EUA, Canadá e México!
        </h2>
        <p className="cta-footer-subtitle">
          Clique aqui para conversar com nossos corretores!
        </p>
        
        <Btn name="Whatsapp" />
      </div>
    </footer>
  );
}