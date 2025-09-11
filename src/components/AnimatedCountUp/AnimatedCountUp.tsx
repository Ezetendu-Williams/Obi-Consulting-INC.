"use client";
import React from "react";
import CountUp, { CountUpProps } from "react-countup";

interface IAnimatedCountProps extends CountUpProps {
  start: number;
  end: number;
}

export default function AnimatedCount({
  end,
  start,
  ...props
}: IAnimatedCountProps) {
  return <CountUp start={start} end={end} {...props} />;
}
