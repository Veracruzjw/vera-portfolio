import React, { useEffect, useState } from 'react'

function CustomCursor() {
    const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () =>
      window.removeEventListener("mousemove", move);
  }, []);


  return (
    <div
      className="
        hidden
        md:block
        fixed
        pointer-events-none
        z-9999
      "
      style={{
        left: position.x,
        top: position.y,
      }}
    >
      <div
        className="
          h-5
          w-5
          rounded-full
          bg-cyan-400
          blur-[1px]
          -translate-x-1/2
          -translate-y-1/2
        "
      />
    </div>
  )
}

export default CustomCursor