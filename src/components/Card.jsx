const Card = ({ imgUrl, children }) => {
  return (
    <div className="grid h-full grid-cols-1 grid-rows-3 overflow-hidden rounded-3xl p-2 inset-shadow-sm inset-shadow-blue-300 backdrop-blur-xs transition-transform duration-300 hover:scale-105 md:p-5">
      {/* Row 1: The Image - "auto" height based on aspect ratio */}
      <div className="row-span-1 w-full overflow-hidden p-3">
        <img
          src={imgUrl}
          alt="Project Image"
          className="h-full w-full rounded-t-xl object-cover"
        />
      </div>

      {/* Row 2: The Content - "1fr" takes all remaining space */}
      <div className="row-span-2 p-4 text-center">{children}</div>
    </div>
  );
};
export default Card;
