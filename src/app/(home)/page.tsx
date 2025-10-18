import { getForms } from "@/actions/getForms";
import HeroSection, {
  subscription as SubscriptionType,
} from "@/components/HeroSection";
import PricingPage from "@/components/PricingPage";
import ThankingPage from "@/components/ThankingPage";
import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";

const Home = async () => {
  const user = await currentUser();
  if (!user) redirect("/sign-in");

  const forms = await getForms();

  const userSubscription: SubscriptionType | null =
    await prisma.subscriptions.findFirst({
      where: { userId: user.id },
    });

  console.log("Subscription:", userSubscription);

  return (
    <div className="grid items-center justify-items-center  p-8 gap-16 sm:p-20">
      <HeroSection forms={forms.data} subscription={userSubscription} />
      {userSubscription?.subscribed && <ThankingPage />}
      {(!userSubscription || !userSubscription.subscribed) && <PricingPage />}
    </div>
  );
};

export default Home;
