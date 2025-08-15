"use client";

import { useTransitionRouter } from "next-view-transitions";
import { MouseEvent } from "react";

export default function useTransition() {
  const router = useTransitionRouter();

  const slideInOut = () => {
    document.documentElement.animate(
      [
        {
          opacity: 1,
          transform: "translateY(0)",
        },
        {
          opacity: 0.2,
          transform: "translateY(-35%)",
        },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.87,0,0.13,1)",
        fill: "forwards",
        pseudoElement: "::view-transition-old(root)",
      }
    );

    document.documentElement.animate(
      [
        {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        },
        {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
        },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.87,0,0.13,1)",
        fill: "forwards",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  const diagonalSwipe = () => {
    document.documentElement.animate(
      [
        { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
        { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.77, 0, 0.18, 1)",
        fill: "forwards",
        pseudoElement: "::view-transition-old(root)",
      }
    );

    document.documentElement.animate(
      [
        { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
        { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.77, 0, 0.18, 1)",
        fill: "forwards",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  const circularReveal = () => {
    document.documentElement.animate(
      [
        { clipPath: "circle(100% at 50% 50%)" },
        { clipPath: "circle(0% at 50% 50%)" },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
        pseudoElement: "::view-transition-old(root)",
      }
    );

    document.documentElement.animate(
      [
        { clipPath: "circle(0% at 50% 50%)" },
        { clipPath: "circle(100% at 50% 50%)" },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  const zoomFade = () => {
    document.documentElement.animate(
      [
        { opacity: 1, transform: "scale(1) rotateY(0)" },
        { opacity: 0, transform: "scale(0.8) rotateY(20deg)" },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.68, -0.6, 0.32, 1.6)",
        fill: "forwards",
        pseudoElement: "::view-transition-old(root)",
      }
    );

    document.documentElement.animate(
      [
        { opacity: 0, transform: "scale(1.2) rotateY(-20deg)" },
        { opacity: 1, transform: "scale(1) rotateY(0)" },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.68, -0.6, 0.32, 1.6)",
        fill: "forwards",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  const horizontalSlide = () => {
    document.documentElement.animate(
      [
        { opacity: 1, transform: "translateX(0)" },
        { opacity: 0, transform: "translateX(100%)" },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
        fill: "forwards",
        pseudoElement: "::view-transition-old(root)",
      }
    );

    document.documentElement.animate(
      [
        { opacity: 0, transform: "translateX(-100%)" },
        { opacity: 1, transform: "translateX(0)" },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
        fill: "forwards",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  const animationFunctions = [
    slideInOut,
    diagonalSwipe,
    circularReveal,
    zoomFade,
    horizontalSlide,
  ];

  const randomNumber = Math.ceil(Math.random() * 5);

  const handleClick = (
    e: MouseEvent<HTMLAnchorElement, globalThis.MouseEvent>,
    route: string
  ) => {
    e.preventDefault();
    router.push(route, {
      onTransitionReady: animationFunctions[randomNumber],
    });
  };

  return { handleClick };
}
