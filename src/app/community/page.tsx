import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import CommunityBoard from "@/components/CommunityBoard";

export const metadata: Metadata = {
  title: "Community Messages — Feedback & Questions for Gowtham",
  description:
    "Leave feedback on Gowtham's 3D portfolio or CodeLove projects, ask questions, or share collaboration ideas.",
  alternates: { canonical: "/community" },
};

export default function CommunityPage() {
  return (
    <InfoPage title="Community Messages">
      <CommunityBoard
        site="gowtham.codelove.in"
        siteName="Gowtham Portfolio"
        subtitle="Leave feedback on the 3D museum portfolio, ask about Three.js / WebGL builds, or share project ideas. Replies from Gowtham appear right here."
        topics={["3D Museum", "Three.js / WebGL", "Collaboration", "CodeLove Feedback", "Question"]}
        placeholder="Share your thoughts on the 3D portfolio or ask Gowtham anything…"
        theme="dark"
        accent="#f59e0b"
        accentInk="#0b0b0c"
      />
    </InfoPage>
  );
}
