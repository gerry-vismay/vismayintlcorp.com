const sectionBanner = ({ link, alt, img, mobile, className = "" }) => {
  return (
    <div className={`${className}`}>
      <a href={link} aria-label={alt}>
        <picture className=" ">
          <source media="(min-width: 768px)" srcSet={mobile}></source>
          <img src={img} alt={alt} className={`h-full w-full object-cover `} />
        </picture>
      </a>
    </div>
  );
};

export default sectionBanner;
