"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Wind,
  Eye,
  Droplets,
  Activity,
  RefreshCw,
} from "lucide-react";

interface LiveWeatherData {
  temp: number;
  feelsLike: number;
  condition: string;
  oxygenPercent: number;
  surfacePressure: number;
  windSpeed: string;
  humidity: string;
  visibility: string;
  lastUpdated: string;
  isLive: boolean;
}

export function WeatherWidget({ className = "" }: { className?: string }) {
  const [weather, setWeather] = useState<LiveWeatherData>({
    temp: 0,
    feelsLike: -2,
    condition: "Partly Cloudy Mountain Skies",
    oxygenPercent: 62,
    surfacePressure: 629.8,
    windSpeed: "5 km/h",
    humidity: "93%",
    visibility: "Clear Alpine Visibility",
    lastUpdated: "Station Altitude Model (4,130 m)",
    isLive: false,
  });
  const [loading, setLoading] = useState(false);

  const getWeatherCondition = (code: number): string => {
    switch (code) {
      case 0:
        return "Clear Himalayan Skies";
      case 1:
        return "Mainly Clear & Sunny";
      case 2:
        return "Partly Cloudy Peaks";
      case 3:
        return "Overcast Himalayan Ridge";
      case 45:
      case 48:
        return "High-Altitude Mist";
      case 51:
      case 53:
      case 55:
        return "Light Mountain Drizzle";
      case 61:
      case 63:
      case 65:
        return "Alpine Rain";
      case 71:
      case 73:
      case 75:
      case 77:
        return "Base Camp Snowfall";
      case 85:
      case 86:
        return "High-Altitude Snow Showers";
      default:
        return "Alpine Mountain Weather";
    }
  };

  const fetchLiveWeather = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=28.53&longitude=83.88&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure&timezone=Asia%2FKathmandu"
      );
      if (!res.ok) throw new Error("Weather fetch failed");
      const data = await res.json();
      const current = data.current;

      const pressure = current.surface_pressure || 629.8;
      const calculatedO2 = Math.round((pressure / 1013.25) * 100);
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });

      setWeather({
        temp: Math.round(current.temperature_2m * 10) / 10,
        feelsLike: Math.round(current.apparent_temperature * 10) / 10,
        condition: getWeatherCondition(current.weather_code),
        oxygenPercent: calculatedO2 || 62,
        surfacePressure: Math.round(pressure * 10) / 10,
        windSpeed: `${Math.round(current.wind_speed_10m)} km/h`,
        humidity: `${Math.round(current.relative_humidity_2m)}%`,
        visibility:
          current.weather_code >= 71
            ? "Snowfall Drift"
            : "Clear Mountain Visibility",
        lastUpdated: `Updated ${timeStr} NPT`,
        isLive: true,
      });
    } catch {
      setWeather((prev) => ({
        ...prev,
        lastUpdated: "Station Altitude Model (4,130 m)",
      }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`bg-white rounded-2xl border border-[#E1E7EA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 ${className}`}
    >
      {/* Left: Mountain Backdrop & Temperature */}
      <div className="lg:col-span-5 relative min-h-[240px] p-7 sm:p-9 flex flex-col justify-between bg-[#112B3C] text-white">
        <Image
          src="/images/Annapurna-Base-Camp.jpg"
          alt="Annapurna Base Camp weather view"
          fill
          className="object-cover object-center opacity-40"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(17,43,60,0.65) 0%, rgba(17,43,60,0.88) 100%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div>
            <p className="text-editorial-label text-[#F2B465]">
              Live Sanctuary Conditions
            </p>
            <p className="text-xs text-[#B7C5CE] mt-1">
              Annapurna Base Camp • 4,130 m
            </p>
          </div>
          <button
            type="button"
            onClick={fetchLiveWeather}
            disabled={loading}
            aria-label="Refresh weather conditions"
            className="w-9 h-9 rounded-lg border border-white/20 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        <div className="relative z-10 pt-8">
          <div className="text-5xl sm:text-6xl font-medium tracking-[-0.04em] text-white">
            {weather.temp}°C
          </div>
          <p className="mt-2 text-base font-medium text-[#F5F7F8]">
            {weather.condition}
          </p>
          <p className="mt-1 text-xs text-[#B7C5CE]">
            Feels like {weather.feelsLike}°C • {weather.lastUpdated}
          </p>
        </div>
      </div>

      {/* Right: Clean Metrics Grid */}
      <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
        <div className="grid grid-cols-2 gap-6 sm:gap-8">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#697781]">
              <Wind className="w-4 h-4 text-[#173B50]" />
              <span>Wind Speed</span>
            </div>
            <div className="text-2xl font-medium text-[#14242D]">
              {weather.windSpeed}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#697781]">
              <Droplets className="w-4 h-4 text-[#173B50]" />
              <span>Humidity</span>
            </div>
            <div className="text-2xl font-medium text-[#14242D]">
              {weather.humidity}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#697781]">
              <Activity className="w-4 h-4 text-[#173B50]" />
              <span>Oxygen &amp; Pressure</span>
            </div>
            <div className="text-2xl font-medium text-[#14242D]">
              {weather.oxygenPercent}%{" "}
              <span className="font-sans text-xs text-[#697781]">
                ({weather.surfacePressure} hPa)
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#697781]">
              <Eye className="w-4 h-4 text-[#173B50]" />
              <span>Visibility</span>
            </div>
            <div className="text-xl sm:text-2xl font-medium text-[#14242D]">
              {weather.visibility}
            </div>
          </div>
        </div>

        <p className="mt-8 pt-5 border-t border-[#E1E7EA] text-xs text-[#697781] leading-relaxed">
          High-altitude weather changes rapidly in the Annapurna Sanctuary. Warm
          layers and thermal bedding are provided in all rooms, and medical
          oxygen is available 24/7 at the lodge.
        </p>
      </div>
    </div>
  );
}
