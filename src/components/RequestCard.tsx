import { FaWhatsapp } from 'react-icons/fa6';
import { WA_REQUEST_HREF } from '../lib/wa';

export default function RequestCard() {
  return (
    <div className="req close-req rv my-8" id="request">
      <div className="req-t">
        <span className="eyebrow">Web request</span>
        <h3>Punya ide sendiri? Bisa request website.</h3>
        <p>
          Landing page, undangan digital, toko sederhana, atau mini tools. Ceritakan idenya, kami
          bantu wujudkan.
        </p>
      </div>
      <a className="btn" target="_blank" rel="noopener" href={WA_REQUEST_HREF}>
        <FaWhatsapp />
        Request via WhatsApp
      </a>
    </div>
  );
}
