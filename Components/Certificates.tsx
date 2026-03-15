"use client"

import Image from "next/image"

const certificates = [
"/certs/5.png",
"/certs/nasscom.png",
"/certs/1.png",
"/certs/2.png",
"/certs/3.png",
"/certs/4.png",
"/certs/7.png",
"/certs/8.png",
"/certs/9.png",
"/certs/10.png",
"/certs/11.png",
"/certs/12.png",
"/certs/13.png",
]

export default function CertificatesSection() {
  return (
    <section className="py-24">
      <h2 className="text-4xl font-bold text-center mb-12 text-white">
        Certifications
      </h2>

      <div className="overflow-x-auto">
        <div className="flex gap-10 px-10 w-max">

          {certificates.map((cert, i) => (
            <div
              key={i}
              className="min-w-[700px] rounded-xl overflow-hidden shadow-xl hover:scale-105 transition"
            >
              <Image
                src={cert}
                alt="certificate"
                width={700}
                height={500}
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}