"use client"

import { ConfigProvider, theme } from "antd";
import React, { ReactNode } from "react";

export default function AntProvider({children}: {children: ReactNode}) {
    const { defaultAlgorithm, darkAlgorithm } = theme;
  return (
    <ConfigProvider
      theme={{
        algorithm: defaultAlgorithm,
        components: {
        },
        token: {
          colorBgContainer: "transparent",
           colorBgElevated: "transparent"
        },
      }}
    >
        {children}
    </ConfigProvider>
  );
}
