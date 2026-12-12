// Titled block of the registration form: numbered heading, optional description.
export default function FormSection({ number, title, description, icon: Icon, children, last = false }) {
  return (
    <section className={`px-4 sm:px-9 py-6 sm:py-8 ${last ? '' : 'border-b border-[#E1E8DE]'}`}>
      <h2
        className="text-base sm:text-lg font-semibold text-[#1B4332] flex items-center gap-2"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {Icon && <Icon size={16} aria-hidden="true" />}
        {number && <span className="text-[#6C7A71] font-normal">{number}</span>}
        {title}
      </h2>
      {description && <p className="mt-1 text-sm text-[#4B5A4D]">{description}</p>}
      <div className="mt-5 flex flex-col gap-4 sm:gap-5">{children}</div>
    </section>
  );
}
