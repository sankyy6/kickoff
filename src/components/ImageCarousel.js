import React from 'react';

const images = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCnqTqjgp5iaHpnkM3rpj_tB1PZgDxvei-IYjt6w_hcmJbknMk5g-JHSz8jd-sdg-bCBD3L4yJwtRibPjrya12DDrqQvlZ8l6UyXzc7TYlmlNIXiAEZZjxuTu11BtLDJ5HGR2ZnzATFlyaEVcQVXTRQGqrAotIDhzxPtoNG05sNmx6uGxvgKQXlqw1R2ctE7VCexVELOvEzVPkFxKR7jmUYq9EZ23eht9kaePPixGwWVu0yjIRHXFEDAvt9v6I8BbZPFI5gzRhclQRo",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB3dlNWNSejUmBj85FcEgWCwyYIwSpz4dvWnuHO21k_4kmP4-3gV2BUAIvrAYjmyfGdvmSwUlqgPUbK0CDJLyMrqm44R066dK6iXaNGUkFa_BoEgF3tu92GB-35yZiHUAzMdBX_5Kwf3UiFzHMJTNcV75On_l4hv97PbVLrGX3Rn3u0FUT2fVwcr_hpHbXq4qwNTcpGemrTjTFTG1dy5mX2sVLGgf5IiTAfAc5hIFHcNzIyVaAls7Kky3PsnxdBUzF2NiQgPXh98Is",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAwzBXSIccIUklxa5faBjAQvsK-_YVxtsloZ7pUDKybwo67vA1KWbvh83u3oTJciffIVe5gIwzRguvGWEomeHny-18vyY_KBnvpmmXHgHf9-to53ZVm-jevJseWdASa8Q9t1wTCe-UA9T8SjP9GGQvzgxp4HyvJWEaMdpTGGij_ZDL2RNiqxBDaKquuNHdwdHP8pxyJA8O_aRyA34myaiym_25bKmrgY_qekLwzOY4SOQhUzDx3LUPfhMUNLvc914c1cb-rbX1TBSMx"
];

const ImageCarousel = () => {
  return (
    <div className="flex overflow-y-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex items-stretch p-4 gap-3">
        {images.map((src, index) => (
          <div key={index} className="flex h-full flex-1 flex-col gap-4 rounded-xl min-w-[300px] shadow-sm">
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl flex flex-col"
              style={{ backgroundImage: `url("${src}")` }}
              aria-label={`Turf image ${index + 1}`}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;