import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play } from "lucide-react";

export function VideoTestimonials() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-12 px-4 sm:px-6 bg-yellow-500 dark:bg-black">
      <div className="container mx-auto">
        {/* Heading (keep or remove if you want) */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
            What Our <span className="text-red-600">Clients</span> Say
          </h2>
        </div>

        {/* Centered Video */}
        <div className="flex justify-center">
          <Card className="w-full max-w-3xl shadow-xl">
            <CardContent className="p-4">
              <div className="relative rounded-xl overflow-hidden">
                {isPlaying ? (
                  <video
                    src="/uwu.mp4"
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-[280px] sm:h-[360px] md:h-[420px] object-cover"
                  />
                ) : (
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="w-full h-[280px] sm:h-[360px] md:h-[420px] bg-black flex items-center justify-center"
                  >
                    <Play className="w-20 h-20 text-white opacity-90 hover:scale-110 transition-transform" />
                  </button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
