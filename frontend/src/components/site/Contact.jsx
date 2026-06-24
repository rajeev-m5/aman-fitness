import React, { useState } from "react";
import { MapPin, Clock, Phone, MessageCircle, Instagram, Send } from "lucide-react";
import { BRAND, waUrl } from "../../lib/brand";
import { useReveal } from "../../hooks/useReveal";

export const Contact = () => {
    const head = useReveal();
    const left = useReveal();
    const right = useReveal();

    const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
    const [sending, setSending] = useState(false);

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const onSubmit = (e) => {
        e.preventDefault();
        setSending(true);
        const text = `Hi Aman Fitness Gym & Spa! 

Name: ${form.name || "-"}
Phone: ${form.phone || "-"}
Email: ${form.email || "-"}

Message: ${form.message || "I'd like to know more about your memberships."}`;
        const url = waUrl(text);
        // open WhatsApp
        window.open(url, "_blank", "noopener,noreferrer");
        setTimeout(() => setSending(false), 800);
    };

    return (
        <section
            id="contact"
            data-testid="contact-section"
            className="relative py-24 md:py-32 bg-[#0a0a0a]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div ref={head} className="reveal text-center mb-14">
                    <span className="text-xs uppercase tracking-[0.4em] text-[#f4a261]">
                        Visit Us
                    </span>
                    <h2 className="mt-4 font-heading text-5xl sm:text-6xl lg:text-7xl text-white leading-none">
                        FIND THE <span className="text-[#e63946]">FIRE</span>
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Left: info + map */}
                    <div ref={left} className="reveal space-y-6">
                        <InfoCard
                            icon={<MapPin className="w-5 h-5" />}
                            title="Address"
                            testid="contact-address"
                        >
                            {BRAND.address}
                        </InfoCard>
                        <InfoCard
                            icon={<Clock className="w-5 h-5" />}
                            title="Hours"
                            testid="contact-hours"
                        >
                            {BRAND.hours}
                        </InfoCard>
                        <InfoCard
                            icon={<Phone className="w-5 h-5" />}
                            title="WhatsApp"
                            testid="contact-whatsapp"
                        >
                            <a
                                href={waUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-[#e63946] transition-colors"
                            >
                                {BRAND.whatsappDisplay}
                            </a>
                        </InfoCard>

                        <div className="flex flex-wrap gap-3">
                            <a
                                data-testid="contact-btn-whatsapp"
                                href={waUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-sweep inline-flex items-center gap-2 bg-[#25d366] hover:opacity-90 text-white font-heading tracking-[0.18em] text-sm px-5 py-3"
                            >
                                <MessageCircle className="w-4 h-4" />
                                WHATSAPP US
                            </a>
                            <a
                                data-testid="contact-btn-instagram"
                                href={BRAND.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-sweep inline-flex items-center gap-2 bg-gradient-to-r from-[#e63946] to-[#f4a261] text-white font-heading tracking-[0.18em] text-sm px-5 py-3"
                            >
                                <Instagram className="w-4 h-4" />
                                INSTAGRAM
                            </a>
                            <a
                                data-testid="contact-btn-directions"
                                href={BRAND.mapShareLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-sweep inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/15 font-heading tracking-[0.18em] text-sm px-5 py-3"
                            >
                                <MapPin className="w-4 h-4" />
                                DIRECTIONS
                            </a>
                        </div>

                        <div
                            data-testid="contact-map"
                            className="border border-white/10 overflow-hidden aspect-[16/10]"
                        >
                            <iframe
                                title="Aman Fitness Gym & Spa - Map"
                                src={BRAND.mapEmbedSrc}
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: "grayscale(0.4) contrast(1.1)" }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>

                    {/* Right: form */}
                    <form
                        ref={right}
                        data-testid="contact-form"
                        onSubmit={onSubmit}
                        className="reveal bg-[#121212] border border-white/10 p-6 sm:p-8"
                    >
                        <h3 className="font-heading text-3xl text-white tracking-wide">
                            SEND US A MESSAGE
                        </h3>
                        <p className="mt-2 text-sm text-[#aaaaaa]">
                            Submit the form — we&apos;ll open WhatsApp so you get an instant reply.
                        </p>

                        <div className="mt-6 space-y-4">
                            <Field
                                label="Name"
                                name="name"
                                value={form.name}
                                onChange={onChange}
                                required
                                testid="contact-input-name"
                            />
                            <Field
                                label="Phone"
                                name="phone"
                                type="tel"
                                value={form.phone}
                                onChange={onChange}
                                required
                                testid="contact-input-phone"
                            />
                            <Field
                                label="Email"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={onChange}
                                testid="contact-input-email"
                            />
                            <div>
                                <label className="block text-[10px] uppercase tracking-[0.3em] text-[#aaaaaa] mb-2">
                                    Message
                                </label>
                                <textarea
                                    data-testid="contact-input-message"
                                    name="message"
                                    rows={4}
                                    value={form.message}
                                    onChange={onChange}
                                    placeholder="I'd like to know more about..."
                                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#e63946] outline-none px-4 py-3 text-white placeholder-white/30 transition-colors"
                                />
                            </div>
                        </div>

                        <button
                            data-testid="contact-submit"
                            type="submit"
                            disabled={sending}
                            className="btn-sweep mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#e63946] hover:bg-[#f24855] text-white font-heading tracking-[0.2em] text-sm px-6 py-4 disabled:opacity-60"
                        >
                            <Send className="w-4 h-4" />
                            {sending ? "OPENING WHATSAPP..." : "SEND MESSAGE"}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

const InfoCard = ({ icon, title, children, testid }) => (
    <div
        data-testid={testid}
        className="flex gap-4 items-start bg-[#121212] border border-white/10 p-5 hover:border-[#e63946]/40 transition-colors"
    >
        <div className="w-10 h-10 flex items-center justify-center bg-[#e63946]/10 text-[#e63946] flex-shrink-0">
            {icon}
        </div>
        <div className="flex-1">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#aaaaaa]">{title}</div>
            <div className="mt-1 text-white font-body text-sm sm:text-base">{children}</div>
        </div>
    </div>
);

const Field = ({ label, name, value, onChange, type = "text", required, testid }) => (
    <div>
        <label className="block text-[10px] uppercase tracking-[0.3em] text-[#aaaaaa] mb-2">
            {label}
            {required && <span className="text-[#e63946]"> *</span>}
        </label>
        <input
            data-testid={testid}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#e63946] outline-none px-4 py-3 text-white placeholder-white/30 transition-colors"
        />
    </div>
);
