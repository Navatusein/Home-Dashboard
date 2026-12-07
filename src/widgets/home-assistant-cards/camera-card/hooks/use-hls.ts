"use client";

import {RefObject, useEffect, useEffectEvent, useState} from "react";
import {usePageVisible} from "@/shared/hooks/use-page-visible";

const RETRY_DELAY = 3000;
const STALL_CHECK_INTERVAL = 5000;
// Checks in a row without playback progress before the stream is reconnected
const STALL_CHECKS_BEFORE_RESTART = 2;

export function useHls(video: RefObject<HTMLVideoElement | null>, url: string | undefined, refresh: () => Promise<void>) {
  const isVisible = usePageVisible();
  const [attempt, setAttempt] = useState(0);

  const retry = useEffectEvent(async () => {
    await refresh();
    setAttempt((value) => value + 1);
  });

  // Fully Kiosk resumes the video itself when the screen turns on, and our reload interrupts its unhandled play().
  // Capture phase, so the event is stopped before Next.js forwards it as an error.
  useEffect(() => {
    const onRejection = (event: PromiseRejectionEvent) => {
      if (!(event.reason instanceof DOMException) || event.reason.name != "AbortError" || !event.reason.message.includes("play()"))
        return;

      event.preventDefault();
      event.stopImmediatePropagation();
    }

    window.addEventListener("unhandledrejection", onRejection, {capture: true});

    return () => window.removeEventListener("unhandledrejection", onRejection, {capture: true});
  }, []);

  useEffect(() => {
    const element = video.current;

    if (!element || !url || !isVisible)
      return;

    let isCancelled = false;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let stallTimer: ReturnType<typeof setInterval> | undefined;
    let destroy: (() => void) | undefined;

    // Started here instead of autoPlay, so a play() interrupted by a reload does not end up as an unhandled rejection
    const play = () => {
      element.play().catch(() => undefined);
    }

    const restart = () => {
      clearInterval(stallTimer);
      destroy?.();
      destroy = undefined;
      retryTimer = setTimeout(retry, RETRY_DELAY);
    }

    // The stream can stop without an hls.js error: the video stays paused or keeps waiting for data
    const watchStall = () => {
      let lastTime = -1;
      let stalledChecks = 0;

      stallTimer = setInterval(() => {
        if (element.currentTime != lastTime) {
          lastTime = element.currentTime;
          stalledChecks = 0;
          return;
        }

        stalledChecks++;

        if (element.paused)
          play();

        if (stalledChecks >= STALL_CHECKS_BEFORE_RESTART)
          restart();
      }, STALL_CHECK_INTERVAL);
    }

    const load = async () => {
      const {default: Hls} = await import("hls.js");

      if (isCancelled)
        return;

      if (!Hls.isSupported()) {
        element.addEventListener("loadedmetadata", play, {once: true});
        element.setAttribute("src", url);
        watchStall();
        return;
      }

      const hls = new Hls({lowLatencyMode: true});

      hls.on(Hls.Events.MANIFEST_PARSED, play);
      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal)
          restart();
      });

      hls.loadSource(url);
      hls.attachMedia(element);
      destroy = () => hls.destroy();
      watchStall();
    }

    load();

    return () => {
      isCancelled = true;
      clearTimeout(retryTimer);
      clearInterval(stallTimer);
      destroy?.();
      element.removeEventListener("loadedmetadata", play);
      element.removeAttribute("src");
      element.load();
    };
  }, [video, url, isVisible, attempt]);
}
