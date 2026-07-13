import hero from "../../../assets/pngwing 1.png"

const Banner = () => {
  return (
    <div className="w-full bg-[#13131305] rounded-3xl border border-black flex flex-row-reverse justify-around items-center p-20 mb-10">
      <img src={hero} alt="" />
      <div className="flex flex-col justify-between gap-8">
        <h2 className="playfair-display-font text-[56px] font-bold leading-21 text-left">Books to freshen up <br /> your bookshelf</h2>
        <button className="btn btn-primary w-fit p-7 text-[20px]">View The List</button>
      </div>
    </div>
  );
};

export default Banner;
