import Image from "next/image";


export default function Home() {


  return (
<>
    <div className="max-w-xl mx-auto m-5 p-5 space-y-5">
      <div>
        <h2 className="text-green-500 font-extrabold text-4xl md:text-6xl">Taha Bashir</h2>
        <span>BSSE Thal University, Bhakkar</span>
      </div>
      <div className="grid text-xl grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <p>I'm Taha Bashir. I study BSSE Thal university, Bhakkar. I'm learnig full stack web development.
          </p>
          <p>
            I'm passionate to learn and build the modern websites, web apps and mobile apps.
          </p>
          <h2 className="font-semibold text-xl">My Learning Roadmap</h2>
          <ul className="list-inside list-disc">
            <li className="list-item" >Python</li>
            <li className="list-item" >FastAPI</li>
            <li className="list-item" >SQLModel</li>
            <li className="list-item" >Reactjs</li>
            <li className="list-item" >Nextjs</li>
            <li className="list-item" >Tailwindcss</li>
          </ul>
        </div>
        <div >
          <Image src="/taha.jpeg" width={500} loading="eager" className="rounded-2xl drop-shadow-2xl" height={500} alt="this is taha" />
        </div>
      </div>
    </div>
      

</>
  );
}
