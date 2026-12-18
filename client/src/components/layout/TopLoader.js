
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../../styles/TopLoader.css";

const TopLoader = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setLoading(true);
    setProgress(20);

    const first = setTimeout(() => setProgress(65), 150);
    const second = setTimeout(() => setProgress(90), 350);
    const third = setTimeout(() => {
      setProgress(100);
    }, 550);
    const finish = setTimeout(() => {
      setLoading(false);
      setProgress(0);
    }, 750);

    return () => {
      clearTimeout(first);
      clearTimeout(second);
      clearTimeout(third);
      clearTimeout(finish);
    };
  }, [location.pathname, location.search]);

  if (!loading) return null;

  return (
    <div className="top-loader">
      <div
        className="top-loader-progress"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default TopLoader;
