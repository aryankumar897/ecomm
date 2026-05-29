"use client";
import TopBar from "@/components/topbar/TopBar";
import Header from "@/components/layout/Header/Header";
import TemuBanner from "@/components/temuBanner/TemuBanner";

import DealsSection from "@/components/layout/DealsSection/DealsSection";

import ExplorePage from "@/components/layout/ExploreDeals/ExplorePage";
export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <TemuBanner />
      <DealsSection />
      <ExplorePage />
    </>
  );
}
