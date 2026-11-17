export default function PageHero({ title, subtitle }) {
  return (
    <section className="relative h-64 md:h-80 flex items-end pb-12 overflow-hidden bg-charcoal">
      {/* Texture overlay */}
      <div className="absolute inset-0 bg-[url('https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2020/10/airaa4.jpg')] bg-cover bg-center opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 to-charcoal/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <span className="section-label">{subtitle}</span>
        <h1 className="font-display text-4xl md:text-6xl text-white font-bold leading-tight">
          {title}
        </h1>
        <div className="mt-4 w-16 h-px bg-gold" />
      </div>
    </section>
  )
}
