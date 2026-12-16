import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

function MovingPhoto({ target, children }) {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <motion.div className="absolute inset-x-0 -inset-y-[20%] -z-10" style={{ y }}>
      {children}
    </motion.div>
  );
}

export default function PhotoSection({
  as: Tag = "section",
  id,
  className,
  image,
  imageSm,
  dim,
  children,
  priority = false,
}) {
  const target = useRef(null);
  const reduced = useReducedMotion();
  const photo = (
    <picture className="block w-full h-full">
      {imageSm && <source media="(max-width: 820px)" srcSet={imageSm} />}
      <img
        src={image}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        alt=""
        className="w-full h-full object-cover"
        style={{ opacity: 1 - dim }}
      />
    </picture>
  );

  return (
    <Tag
      ref={target}
      id={id}
      tabIndex={id ? -1 : undefined}
      className={`relative isolate overflow-hidden bg-[#080808] ${className}`}
    >
      {reduced ? (
        <div className="absolute inset-0 -z-10">{photo}</div>
      ) : (
        <MovingPhoto target={target}>{photo}</MovingPhoto>
      )}
      {children}
    </Tag>
  );
}
