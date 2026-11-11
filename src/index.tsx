import React from "react";
import ReactDOM from "react-dom/client";

const styles = {
  background: {
    width: "1440px",
    height: "1024px",
    position: "relative" as const,
    overflow: "hidden" as const,
    backgroundImage: 'url("/img/colorbackground.png")',
    backgroundRepeat: "no-repeat" as const,
    backgroundSize: "cover" as const,
  },
};

export const Background = () => {
  return <div style={styles.background} />;
};

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <Background />
  </React.StrictMode>
);