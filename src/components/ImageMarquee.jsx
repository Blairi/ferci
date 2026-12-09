const rowDurations = ['68s', '82s', '74s'];

function MarqueeGroup({ images, hidden }) {
  return (
    <div
      className="flex h-full shrink-0 gap-2 pr-2 sm:gap-3 sm:pr-3"
      aria-hidden={hidden || undefined}
    >
      {images.map((image, index) => (
        <div
          key={`${image.src}-${index}`}
          className="relative h-full shrink-0 overflow-hidden rounded-lg sm:rounded-xl"
        >
          <img
            src={image.src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable="false"
            className={`h-full select-none object-cover ${
              image.orientation === 'landscape'
                ? 'w-[30vw] sm:w-[19vw] lg:w-[11vw]'
                : 'w-[22vw] sm:w-[14vw] lg:w-[8vw]'
            }`}
          />
        </div>
      ))}
    </div>
  );
}

export function ImageMarquee({ rows, className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 flex flex-col justify-center gap-2 sm:gap-3 ${className}`}
    >
      {rows.map((images, rowIndex) => (
        <div
          key={rowIndex}
          className="relative flex h-[clamp(6rem,12vw,10rem)] items-center overflow-hidden"
        >
          <div
            className={`marquee-track flex h-full w-max shrink-0 ${
              rowIndex % 2 === 0 ? 'marquee-right' : 'marquee-left'
            }`}
            style={{
              animationDuration: rowDurations[rowIndex % rowDurations.length],
            }}
          >
            <MarqueeGroup images={images} />
            <MarqueeGroup images={images} hidden />
          </div>
        </div>
      ))}
    </div>
  );
}
