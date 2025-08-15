import React from "react";
import styles from "./Loader.module.css";

export default function Loader() {
  return (
    <div className="absolute w-full h-full top-0 left-0 z-50 bg-[#ffffff4d] backdrop-blur-md flex items-center justify-center">
      <span className={styles.loader}></span>
    </div>
  );
}
