import ContactEmail from '@/components/ui/contact-email'

export default function Cta() {
  return (
    <section id="contact" className="band">
      <div className="frame section split">
        <div>
          <p className="eyebrow">Talk to us</p>
          <h2 className="section-title">Questions? We’d love to hear from you.</h2>
        </div>
        <div>
          <p className="description mb-5">Tell us about your audience, your contests and your timeline.</p>
          <ContactEmail className="text-link text-xl font-semibold" />
        </div>
      </div>
    </section>
  )
}
