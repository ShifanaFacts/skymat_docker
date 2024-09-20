import Image from "next/image";

export default function PageNotFound({ error, reset }) {
  return (
    <div className="flex items-center justify-center h-screen w-screen">
    <div className="flex items-center justify-center flex-col    ">
      <Image
        src="/assets/images/exception/not-found.jpg"
        alt="something went wrong"
        width={1000}
        height={900}
      />
    </div>
  </div>
  );
}
