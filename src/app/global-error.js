import Image from "next/image"

export default function GlobalError({ error, reset }) {
  return (
 <div className="flex items-center justify-center h-screen w-screen">
<div className="flex items-center justify-center flex-col    ">
  <Image
    src="/assets/images/exception/error.jpg"
    alt="something went wrong"
    width={500}
    height={500}
  />
</div>
</div>
  )
}