import Image from "next/image"

export default function Hero() {
    return (
        <div className="flex flex-col w-full items-center justify-center h-[750px] bg-gray-100">
            
            <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Kepala_Badan_Gizi_Nasional%2C_Dadan_Hindayana.%28cropped%29.png/250px-Kepala_Badan_Gizi_Nasional%2C_Dadan_Hindayana.%28cropped%29.png"
                alt="hero"
                width={250}
                height={250}
                className="rounded-3xl mb-6 w-64 h-auto"
            />

            <h1 className="text-4xl font-bold mb-4">
                Dadan Hidayana
            </h1>

            <h1 className="text-lg text-gray-600 mb-8">
                Welcome to My Portofolio
            </h1>
            
            <p className="w-full max-w-xl text-center">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, ex. Asperiores, quaerat. Error dolor laudantium officiis accusantium voluptatem ea esse temporibus perspiciatis quibusdam ab! Sint assumenda facilis nobis repellendus tempore!
            </p>
        </div>
    );
}