"use client";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

// 🔧 Configure once globally
NProgress.configure({
  showSpinner: false,
  trickleSpeed: 100, // control how smooth progress feels
  minimum: 0.1, // start slightly visible
});

// 🔁 Reusable functions
let progressInterval;

export const startProgress = () => {
  NProgress.start();
  NProgress.set(0.2);

  // Slowly increase progress every 200ms
  progressInterval = setInterval(() => {
    NProgress.inc(0.05);
  }, 200);
};

export const stopProgress = () => {
  clearInterval(progressInterval);
  NProgress.done();
};
