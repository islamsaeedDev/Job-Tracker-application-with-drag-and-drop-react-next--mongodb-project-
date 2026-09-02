"use client";
import { useState } from "react";
import { Button } from "./ui/button";
import Image from "next/image";

const tabs = [
  {
    label: "Organize Applications",
    image: "/hero-images/hero1.png",
  },
  {
    label: "Get Hired",
    image: "/hero-images/hero2.png",
  },
  {
    label: "Manage Boards",
    image: "/hero-images/hero3.png",
  },
];
export function ImageTabs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="border-t bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          {/* tabs */}
          <div className="mb-8 flex flex-wrap justify-center gap-4">
            {tabs.map((tab, index) => (
              <Button
                onClick={() => setActiveTab(index)}
                key={tab.label}
                variant={activeTab === index ? "default" : "outline"}
                className={
                  activeTab === index
                    ? "bg-primary text-white"
                    : "text-gray-700 bg-gray-100 hover:bg-gray-200"
                }
              >
                {tab.label}
              </Button>
            ))}
          </div>

          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg shadow-xl border border-gray-200">
            <Image
              src={tabs[activeTab].image}
              alt={tabs[activeTab].label}
              width={1200}
              height={800}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
