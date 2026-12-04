import { useRef } from "react";
import { useInView } from "framer-motion";
import "./EngineeringScene.css";

function ModelLayer({ className = "", children }) {
  return (
    <div className={`engineering-layer ${className}`}>
      <div className="engineering-layer-top">{children}</div>
      <div className="engineering-layer-front"><i /><i /><i /></div>
      <div className="engineering-layer-side" />
    </div>
  );
}

export default function EngineeringScene() {
  const scene = useRef(null);
  const isInView = useInView(scene);

  return (
    <div className="engineering-scene" ref={scene} data-playing={isInView} aria-hidden="true">
      <div className="engineering-model engineering-processor">
        <div className="engineering-assembly">
          <ModelLayer className="engineering-board">
            <div className="engineering-traces" />
          </ModelLayer>
          <ModelLayer className="engineering-chip">
            <div className="engineering-chip-contacts" />
            <div className="engineering-chip-die">{"</>"}</div>
          </ModelLayer>
        </div>
      </div>
      <div className="engineering-model engineering-servers">
        <div className="engineering-assembly">
          <ModelLayer className="engineering-server-bottom" />
          <ModelLayer className="engineering-server-middle" />
          <ModelLayer className="engineering-server-top">
            <div className="engineering-vents" />
          </ModelLayer>
        </div>
      </div>
      <div className="engineering-scene-labels">
        <span>Processor</span>
        <span>Server stack</span>
      </div>
    </div>
  );
}
