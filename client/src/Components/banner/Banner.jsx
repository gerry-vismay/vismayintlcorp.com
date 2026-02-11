const Banner = ({ img }) => {
  return (
    <div>
      <picture>
        {/* Desktop image */}
        <img
          src={img}
          loading="eager"
          fetchpriority="high"
          width="1600"
          height="600"
          className="w-full h-full object-cover"
          type="image/webp"
        />
      </picture>
    </div>
  );
};

export default Banner;
