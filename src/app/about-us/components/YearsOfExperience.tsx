import AnimatedCount from "@/components/AnimatedCountUp/AnimatedCountUp";
import { FramerDiv } from "@/components/framer/framer";
import { motion } from "framer-motion";
import Image from "next/image";
import { GrUserWorker } from "react-icons/gr";

export default function YearsOfExperience() {
  return (
    <FramerDiv
      initial={{ opacity: 0, scale: 0.75, y: "-15px" }}
      whileInView={{ opacity: 1, scale: 1, y: "0px" }}
      transition={{ duration: 0.5 }}
      className="w-full md:h-[500px] h-[240px] rounded-2xl overflow-hidden relative my-20"
    >
      <div className="w-full h-full">
        <Image
          src="/experience.jpg"
          alt="experienced worker"
          fill
          className="object-cover object-top"
        />
      </div>

      <div className="absolute bottom-4 z-10 left-4 w-[170px] h-[170px] md:flex hidden flex-col items-center justify-center gap-1 bg-background rounded-full shadow-2xl">
        <GrUserWorker className="text-[40px] text-primary" />
        <h2 className="text-[25px] font-outfit font-semibold">25 +</h2>
        <p className="text-[14px] font-outfit font-medium">
          Years of Experience
        </p>
      </div>

      <div className="absolute bottom-3 z-10 left-0 w-full h-[40px] flex md:hidden items-center justify-center gap-3 mx-auto bg-background">
        <GrUserWorker className="text-[25px] text-primary" />
        <h2 className="text-[15px] font-outfit font-semibold text-foreground">
          <AnimatedCount start={0} end={25} prefix="+" />
        </h2>
        <p className="text-[12px] font-outfit font-medium text-foreground">
          Years of Experience
        </p>
      </div>
    </FramerDiv>
  );
}
