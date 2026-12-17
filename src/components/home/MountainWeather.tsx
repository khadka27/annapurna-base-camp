"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { EASE } from "@/components/animations/motion-config";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";

interface HourlyPoint {
  time: string;
  temp: number;
}

interface LiveWeatherState {
  temp: number;
  condition: string;
  windSpeed: string;
  humidity: string;
  visibility: string;
  sunrise: string;
  sunset: string;
  lastUpdated: string;
  hourly: HourlyPoint[];
}

function AnimatedTemp({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion || hasAnimatedRef.current) {
      setDisplay(value);
      return;
    }

    hasAnimatedRef.current = true;
    const duration = 1200;
    const startTime = performance.now();
    const startVal = 0;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (value - startVal) * eased;
      setDisplay(Math.round(current * 10) / 10);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setDisplay(value);
      }
    };

    const raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [isInView, value, shouldReduceMotion]);

  // Keep live API updates synced after initial viewport animation
  useEffect(() => {
    if (hasAnimatedRef.current) {
      setDisplay(value);
    }
  }, [value]);

  const formatted = Number.isInteger(display)
    ? `${display}`
    : display.toFixed(1);

  return (
    <div
      ref={ref}
      className="text-[72px] sm:text-[96px] font-medium tracking-[-0.05em] leading-none text-[#0F141C]"
    >
      {formatted}°
    </div>
  );
}

export function MountainWeather() {
  const [weather, setWeather] = useState<LiveWeatherState>({
    temp: 0,
    condition: "Clear Himalayan Skies",
    windSpeed: "5 km/h",
    humidity: "65%",
    visibility: "Clear Alpine Visibility",
    sunrise: "06:12 AM",
    sunset: "05:38 PM",
    lastUpdated: "Station Altitude Model (4,130 m)",
    hourly: [
      { time: "06:00", temp: -3 },
      { time: "09:00", temp: 1 },
      { time: "12:00", temp: 4 },
      { time: "15:00", temp: 2 },
      { time: "18:00", temp: -2 },
      { time: "21:00", temp: -5 },
    ],
  });
  const [loading, setLoading] = useState(false);
  const chartRef = useRef<SVGSVGElement | null>(null);
  const isChartInView = useInView(chartRef, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();

  const mapCondition = (code: number): string => {
    if (code === 0) return "Clear Himalayan Skies";
    if (code <= 2) return "Partly Cloudy Peaks";
    if (code === 3) return "Overcast Ridge";
    if (code === 45 || code === 48) return "Mountain Mist";
    if (code >= 71) return "Base Camp Snowfall";
    return "Alpine Weather";
  };

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=28.53&longitude=83.88&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&hourly=temperature_2m&daily=sunrise,sunset&forecast_days=1&timezone=Asia%2FKathmandu"
      );
      if (!res.ok) throw new Error("Weather request failed");
      const data = await res.json();
      const current = data.current;

      const formatSun = (iso?: string) => {
        if (!iso) return "—";
        const d = new Date(iso);
        return d.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
      };

      const hourlyPts: HourlyPoint[] = [];
      if (data.hourly?.time && data.hourly?.temperature_2m) {
        for (let i = 6; i <= 21; i += 3) {
          if (
            data.hourly.time[i] &&
            data.hourly.temperature_2m[i] !== undefined
          ) {
            hourlyPts.push({
              time: data.hourly.time[i].slice(11, 16),
              temp: Math.round(data.hourly.temperature_2m[i]),
            });
          }
        }
      }

      const now = new Date();
      setWeather((prev) => ({
        temp: Math.round(current.temperature_2m * 10) / 10,
        condition: mapCondition(current.weather_code),
        windSpeed: `${Math.round(current.wind_speed_10m)} km/h`,
        humidity: `${Math.round(current.relative_humidity_2m)}%`,
        visibility:
          current.weather_code >= 71 ? "Snowfall Drift" : "Clear Visibility",
        sunrise: formatSun(data.daily?.sunrise?.[0]),
        sunset: formatSun(data.daily?.sunset?.[0]),
        lastUpdated: `Updated ${now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })} NPT`,
        hourly: hourlyPts.length > 0 ? hourlyPts : prev.hourly,
      }));
    } catch {
      // Keep fallback altitude model if offline
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const temps = weather.hourly.map((h) => h.temp);
  const minT = Math.min(...temps) - 2;
  const maxT = Math.max(...temps) + 2;
  const span = Math.max(1, maxT - minT);

  const coords = weather.hourly.map((pt, i) => {
    const x = (i / Math.max(1, weather.hourly.length - 1)) * 320;
    const y = 70 - ((pt.temp - minT) / span) * 56;
    return { x, y };
  });

  const pathD = coords
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");

  return (
    <section className="py-20 sm:py-28 bg-[#F2F3F5]">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left: Large Animated Temperature */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                Live Conditions • 4,130 m
              </span>
              <button
                type="button"
                onClick={fetchWeather}
                disabled={loading}
                aria-label="Refresh weather"
                className="w-9 h-9 rounded-full bg-white border border-[#E7E8EB] flex items-center justify-center text-[#0F141C] cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
                />
              </button>
            </div>

            <AnimatedTemp value={weather.temp} />

            <div>
              <p className="text-xl font-medium text-[#0F141C]">
                {weather.condition}
              </p>
              <p className="text-xs text-[#8B919B] mt-1">
                {weather.lastUpdated}
              </p>
            </div>
          </div>

          {/* Right: Staggered Metrics + Progressive SVG Chart */}
          <div className="lg:col-span-7 space-y-10">
            <StaggerContainer
              staggerDelay={0.07}
              className="grid grid-cols-2 sm:grid-cols-5 gap-6 border-b border-[#E7E8EB] pb-8"
            >
              <StaggerItem yOffset={14}>
                <span className="text-xs text-[#8B919B] block">Wind</span>
                <span className="text-lg font-medium text-[#0F141C] mt-1 block">
                  {weather.windSpeed}
                </span>
              </StaggerItem>
              <StaggerItem yOffset={14}>
                <span className="text-xs text-[#8B919B] block">Humidity</span>
                <span className="text-lg font-medium text-[#0F141C] mt-1 block">
                  {weather.humidity}
                </span>
              </StaggerItem>
              <StaggerItem yOffset={14}>
                <span className="text-xs text-[#8B919B] block">Visibility</span>
                <span className="text-lg font-medium text-[#0F141C] mt-1 block">
                  {weather.visibility}
                </span>
              </StaggerItem>
              <StaggerItem yOffset={14}>
                <span className="text-xs text-[#8B919B] block">Sunrise</span>
                <span className="text-lg font-medium text-[#0F141C] mt-1 block">
                  {weather.sunrise}
                </span>
              </StaggerItem>
              <StaggerItem yOffset={14}>
                <span className="text-xs text-[#8B919B] block">Sunset</span>
                <span className="text-lg font-medium text-[#0F141C] mt-1 block">
                  {weather.sunset}
                </span>
              </StaggerItem>
            </StaggerContainer>

            {/* Progressive SVG Temperature Chart */}
            <div className="space-y-3">
              <span className="text-xs font-medium text-[#8B919B]">
                Today&apos;s Temperature Forecast
              </span>
              <div className="w-full overflow-hidden">
                <svg
                  ref={chartRef}
                  viewBox="0 0 320 84"
                  className="w-full h-24 overflow-visible"
                  aria-label="Temperature forecast chart"
                >
                  <line
                    x1="0"
                    y1="20"
                    x2="320"
                    y2="20"
                    stroke="#E7E8EB"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="0"
                    y1="55"
                    x2="320"
                    y2="55"
                    stroke="#E7E8EB"
                    strokeDasharray="3 3"
                  />
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke="#1B2236"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={
                      isChartInView || shouldReduceMotion
                        ? { pathLength: 1 }
                        : { pathLength: 0 }
                    }
                    transition={{ duration: 1.4, ease: EASE }}
                  />
                  {coords.map((pt, i) => (
                    <motion.circle
                      key={i}
                      cx={pt.x}
                      cy={pt.y}
                      r="3"
                      fill="#1B2236"
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0 }}
                      animate={
                        isChartInView || shouldReduceMotion
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0 }
                      }
                      transition={{
                        duration: 0.35,
                        delay: 0.25 + i * 0.16,
                        ease: EASE,
                      }}
                    />
                  ))}
                </svg>
                <div className="flex justify-between text-xs text-[#8B919B] pt-1">
                  {weather.hourly.map((pt) => (
                    <div key={pt.time} className="text-center">
                      <span className="block font-medium text-[#0F141C]">
                        {pt.temp}°
                      </span>
                      <span>{pt.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
