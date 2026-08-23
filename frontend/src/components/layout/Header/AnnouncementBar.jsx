function AnnouncementBar() {
  return (
    <div className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-5 py-2">
        <div className="flex items-center justify-center gap-4 text-center">
          <p className="text-[9px] font-medium tracking-[0.2em] sm:text-[10px]">
            FREE SHIPPING ON ORDERS OVER $75
          </p>

          <span className="hidden text-neutral-600 sm:block">/</span>

          <p className="hidden text-[9px] font-medium tracking-[0.2em] text-neutral-300 sm:block">
            EASY 30-DAY RETURNS
          </p>
        </div>
      </div>
    </div>
  );
}

export default AnnouncementBar;
