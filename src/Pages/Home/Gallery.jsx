import React from "react";
import image1 from "../../assets/Home/gallery1.jpg";
import image2 from "../../assets/Home/gallery2.jpg";
import image3 from "../../assets/Home/gallery3.jpg";
import image4 from "../../assets/Home/gallery4.jpg";
import image5 from "../../assets/Home/gallery5.jpg";
import image6 from "../../assets/Home/gallery6.jpg";

export default function Gallery() {
  const images = [
    {
      imageUrl: image1,
    },
    {
      imageUrl: image2,
    },
    {
      imageUrl: image3,
    },
    {
      imageUrl: image4,
    },
    {
      imageUrl: image5,
    },
    {
      imageUrl: image6,
    },
  ];

  return (
    <div className="bg-[#D0D1B1] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-tertiary-foreground sm:text-4xl">
            Galleria
          </h2>
        </div>

        <ul
          role="list"
          className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3"
        >
          {images.map((image) => (
            <li key={image.name}>
              <img
                className="aspect-[3/2] w-full rounded-2xl object-cover"
                src={image.imageUrl}
                alt=""
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
