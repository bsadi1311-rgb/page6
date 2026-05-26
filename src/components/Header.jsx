import s1 from "../assets/s1.png";
import f1 from "../assets/f1.png";
import f2 from "../assets/f2.png";
import s3 from "../assets/s3.png";

import img3 from "../assets/img3.png";
import img2 from "../assets/img2.png";
import img1 from "../assets/img1.png";

import Button from "@mui/material/Button";

export default function Header() {
  const blogs = [
    {
      id: 1,
      title: "OPTIMIZING MOBILE USER EXPERIENCE FOR HIGHER CONVERSIONS",
      text: "Mobile devices dominate digital interactions.",
      img: "img1",
    },
    {
      id: 2,
      title: "MASTERING THE ART OF MINIMALISTIC DESIGN",
      text: "Simplicity and elegance take center stage.",
      img: "img2",
    },
    {
      id: 3,
      title: "THE PSYCHOLOGY OF VISUAL DESIGN IN BRANDING",
      text: "Discover how visuals influence branding.",
      img: "img3",
    },
  ];

  return (
    <>
      <div className="bg-[#191919] flex justify-between items-center p-3 w-[95%] m-auto mt-5 rounded-xl">
        <img src={s1} alt="" />

        <div className="hidden md:flex justify-center items-center gap-4">
          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Home
          </Button>

          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            About
          </Button>

          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Blog
          </Button>

          <Button variant="contained" sx={{ backgroundColor: "#CE7D63" }}>
            Contact
          </Button>
        </div>

        <div className="block md:hidden">
          <img src={s3} alt="" />
        </div>
      </div>
      <div className="bg-[#191919] p-5 w-[95%] m-auto flex justify-between items-center rounded-2xl mt-10 mb-10">
        <div>
          <h1 className="text-5xl font-bold">Our Blogs</h1>
        </div>
        <div>
          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Business
          </Button>
          <Button variant="contained" sx={{ backgroundColor: "#CE7D63" }}>
            Design
          </Button>

          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Development
          </Button>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-center gap-7 w-[95%] m-auto">
        <div>
          <img src={f1} alt="" />
        </div>
        <div className="bg-[#191919] p-5">
          <h1 className="text-3xl md:text-5xl font-bold">
            Web Design Trends Shaping 2024
          </h1>
          <p className="w-full lg:w-[800px] text-gray-300">
            Stay ahead of the design curve with insights into the latest web
            design trends. From immersive user experiences to bold color
            choices, explore the design elements that will dominate the digital
            landscape in 2023 and beyond.
          </p>
          <br />
          <br />
          <img src={f2} alt="" />
        </div>
      </div>
      <div className="w-[95%] m-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 mb-10">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-[#191919] rounded-2xl overflow-hidden p-3"
          >
            <img
              src={blog.id === 1 ? img1 : blog.id === 2 ? img2 : img3}
              alt=""
              className="w-full h-[220px] object-cover rounded-xl"
            />

            <h1 className="text-white text-[15px] font-bold mt-4 mb-3 leading-6">
              {blog.title}
            </h1>

            <p className="text-gray-400 text-sm mb-5">{blog.text}</p>

            <button className="border border-gray-700 text-white px-4 py-2 rounded-full text-sm">
              READ FULL BLOG
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
