"use client";

import {
  IconTrophy,
  IconUsers,
  IconClock,
  IconMedal,
  IconStar,
  IconCalendar,
} from "@tabler/icons-react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "~/components/ui/card";
import { Separator } from "~/components/ui/separator";
import { SidebarTrigger } from "~/components/ui/sidebar";
import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "~/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

// Sample ranking data
const rankingData = {
  topThree: [
    {
      rank: 2,
      name: "Brian Ngo",
      avatar: "/placeholder.svg?height=80&width=80&text=BN",
      points: "2,000",
      prize: "50,000",
      medal: "silver",
    },
    {
      rank: 1,
      name: "Jolie Joie",
      avatar: "/placeholder.svg?height=100&width=100&text=JJ",
      points: "2,000",
      prize: "100,000",
      medal: "gold",
    },
    {
      rank: 3,
      name: "David Do",
      avatar: "/placeholder.svg?height=80&width=80&text=DD",
      points: "2,000",
      prize: "20,000",
      medal: "bronze",
    },
  ],
  leaderboard: [
    {
      rank: 4,
      name: "Henrietta O'Connell",
      username: "@henrietta",
      avatar: "/placeholder.svg?height=40&width=40&text=HO",
      followers: "12,241",
      points: "2,114,424",
      reward: "1000",
    },
    {
      rank: 5,
      name: "Darrel Bins",
      username: "@darrel",
      avatar: "/placeholder.svg?height=40&width=40&text=DB",
      followers: "12,241",
      points: "2,114,424",
      reward: "1000",
    },
    {
      rank: 6,
      name: "Alex Chen",
      username: "@alexc",
      avatar: "/placeholder.svg?height=40&width=40&text=AC",
      followers: "8,532",
      points: "1,987,234",
      reward: "800",
    },
    {
      rank: 7,
      name: "Sarah Kim",
      username: "@sarahk",
      avatar: "/placeholder.svg?height=40&width=40&text=SK",
      followers: "15,678",
      points: "1,876,543",
      reward: "700",
    },
    {
      rank: 8,
      name: "Mike Johnson",
      username: "@mikej",
      avatar: "/placeholder.svg?height=40&width=40&text=MJ",
      followers: "9,876",
      points: "1,654,321",
      reward: "600",
    },
  ],
  userStats: {
    earnedToday: 5,
    totalUsers: 23141,
    userRank: "out of",
  },
  timeLeft: {
    days: 10,
    hours: 23,
    minutes: 59,
    seconds: 29,
  },
};

function PodiumCard({
  player,
  isCenter = false,
}: {
  player: any;
  isCenter?: boolean;
}) {
  const getMedalColor = (medal: string) => {
    switch (medal) {
      case "gold":
        return "text-yellow-400";
      case "silver":
        return "text-slate-300";
      case "bronze":
        return "text-amber-600";
      default:
        return "text-slate-400";
    }
  };

  const getMedalIcon = (medal: string) => {
    switch (medal) {
      case "gold":
        return "🥇";
      case "silver":
        return "🥈";
      case "bronze":
        return "🥉";
      default:
        return "🏅";
    }
  };

  return (
    <Card
      className={`bg-slate-800/50 border-slate-700 text-center ${
        isCenter ? "transform scale-110 z-10" : ""
      }`}
    >
      <CardContent className="p-6">
        <div className="relative mb-4">
          <img
            src={player.avatar || "/placeholder.svg"}
            alt={player.name}
            className={`mx-auto rounded-full ${
              isCenter ? "w-20 h-20" : "w-16 h-16"
            }`}
          />
          <div
            className={`absolute -top-2 -right-2 text-2xl ${
              isCenter ? "text-3xl" : "text-2xl"
            }`}
          >
            {getMedalIcon(player.medal)}
          </div>
        </div>
        <h3 className="text-white font-semibold mb-2">{player.name}</h3>
        <p className="text-slate-400 text-sm mb-3">
          Earn {player.points} points
        </p>
        <div className="flex items-center justify-center mb-2">
          <IconTrophy
            className={`h-4 w-4 mr-1 ${getMedalColor(player.medal)}`}
          />
          <span className="text-blue-400 font-bold text-lg">
            {player.prize}
          </span>
        </div>
        <p className="text-slate-400 text-xs">Prize</p>
      </CardContent>
    </Card>
  );
}

export function PlayerRankings() {
  const [activeTab, setActiveTab] = useState<"daily" | "monthly">("daily");
  const [showAllRankings, setShowAllRankings] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <SidebarTrigger className="absolute top-4 left-4 z-50 text-white border-slate-600 rounded-md p-2" />

      <div
        className="relative h-96 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("/TournamentInfoBackground.webp")`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-slate-950"></div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-4">
              <Badge className="text-sm px-3 py-1 bg-blue-600">
                Leaderboard
              </Badge>
              <div className="flex items-center text-white/80 text-sm">
                <IconCalendar className="h-4 w-4 mr-2" />
                Updated Daily
              </div>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">
              Player Rankings
            </h1>
            <div className="flex items-center text-white/90 text-lg mb-6">
              <IconUsers className="h-5 w-5 mr-2" />
              Global Tournament Rankings
            </div>

            {/* Tab Buttons */}
            <div className="flex gap-2">
              <Button
                variant={activeTab === "daily" ? "default" : "outline"}
                onClick={() => setActiveTab("daily")}
                className={
                  activeTab === "daily"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "border-white text-white hover:bg-white hover:text-black bg-transparent"
                }
              >
                Daily
              </Button>
              <Button
                variant={activeTab === "monthly" ? "default" : "outline"}
                onClick={() => setActiveTab("monthly")}
                className={
                  activeTab === "monthly"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "border-white text-white hover:bg-white hover:text-black bg-transparent"
                }
              >
                Monthly
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Rankings */}
          <div className="lg:col-span-2 space-y-8">
            {/* Top 3 Podium */}
            <Card className="bg-slate-900 border-slate-800 py-6">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-center">
                  <IconTrophy className="h-6 w-6 mr-2 text-yellow-500" />
                  Top Performers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {/* Arrange in podium order: 2nd, 1st, 3rd */}
                  <div className="md:order-1">
                    <PodiumCard player={rankingData.topThree[0]} />
                  </div>
                  <div className="md:order-2">
                    <PodiumCard
                      player={rankingData.topThree[1]}
                      isCenter={true}
                    />
                  </div>
                  <div className="md:order-3">
                    <PodiumCard player={rankingData.topThree[2]} />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Leaderboard Table */}
            <Card className="bg-slate-900 border-slate-800 py-6">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <IconMedal className="h-6 w-6 mr-2 text-blue-500" />
                  Full Rankings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Collapsible
                  open={showAllRankings}
                  onOpenChange={setShowAllRankings}
                >
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-700">
                          <th className="text-left text-slate-400 font-medium py-3">
                            Rank
                          </th>
                          <th className="text-left text-slate-400 font-medium py-3">
                            User name
                          </th>
                          <th className="text-left text-slate-400 font-medium py-3">
                            Followers
                          </th>
                          <th className="text-left text-slate-400 font-medium py-3">
                            Point
                          </th>
                          <th className="text-left text-slate-400 font-medium py-3">
                            Reward
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {rankingData.leaderboard.map((player, index) => {
                          if (index < 3 || showAllRankings) {
                            return (
                              <tr
                                key={player.rank}
                                className="border-b border-slate-800 hover:bg-slate-800/50"
                              >
                                <td className="py-4">
                                  <span className="text-white font-semibold">
                                    {player.rank}
                                  </span>
                                </td>
                                <td className="py-4">
                                  <div className="flex items-center">
                                    <img
                                      src={player.avatar}
                                      alt={player.name}
                                      className="w-8 h-8 rounded-full mr-3"
                                    />
                                    <div>
                                      <div className="text-white font-medium">
                                        {player.name}
                                      </div>
                                      <div className="text-slate-400 text-sm">
                                        {player.username}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-4 text-slate-300">
                                  {player.followers}
                                </td>
                                <td className="py-4 text-slate-300">
                                  {player.points}
                                </td>
                                <td className="py-4">
                                  <div className="flex items-center">
                                    <IconTrophy className="h-4 w-4 mr-1 text-blue-400" />
                                    <span className="text-blue-400 font-semibold">
                                      {player.reward}
                                    </span>
                                  </div>
                                </td>
                              </tr>
                            );
                          }
                          return null;
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Show More/Less Button */}
                  <div className="flex justify-center mt-6">
                    <Button
                      variant="outline"
                      onClick={() => setShowAllRankings(!showAllRankings)}
                      className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white bg-transparent"
                    >
                      {showAllRankings ? (
                        <>
                          Show Less
                          <ChevronDown className="ml-2 h-4 w-4 rotate-180 transition-transform" />
                        </>
                      ) : (
                        <>
                          Show More ({rankingData.leaderboard.length - 3} more
                          players)
                          <ChevronDown className="ml-2 h-4 w-4 transition-transform" />
                        </>
                      )}
                    </Button>
                  </div>
                </Collapsible>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Season Info */}
            <Card className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 border-blue-700/50 py-6">
              <CardHeader>
                <CardTitle className="text-blue-400 flex items-center">
                  <IconStar className="h-5 w-5 mr-2" />
                  Current Season
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="text-2xl font-bold text-blue-400 mb-1">
                    Season 3
                  </div>
                  <div className="text-blue-300 text-sm">
                    Championship Series
                  </div>
                </div>
                <Separator className="bg-blue-700/30 my-4" />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Total Prize Pool:</span>
                    <span className="text-blue-400 font-medium">$50,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Active Players:</span>
                    <span className="text-blue-400 font-medium">23,141</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Season Ends:</span>
                    <span className="text-blue-400 font-medium">Dec 31</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-slate-900 border-slate-800 py-6">
              <CardHeader>
                <CardTitle className="text-white">Your Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Current Rank:</span>
                  <span className="text-white font-medium">#1,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Points Today:</span>
                  <span className="text-green-400 font-medium">+125</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Best Rank:</span>
                  <span className="text-white font-medium">#892</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Tournaments Won:</span>
                  <span className="text-white font-medium">3</span>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 mt-4">
                  View Full Profile
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-slate-900 border-slate-800 py-6">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <div className="text-white font-medium">Tournament Win</div>
                  <div className="text-slate-400">
                    +500 points • 2 hours ago
                  </div>
                </div>
                <div className="text-sm">
                  <div className="text-white font-medium">Daily Challenge</div>
                  <div className="text-slate-400">+50 points • 5 hours ago</div>
                </div>
                <div className="text-sm">
                  <div className="text-white font-medium">Rank Up</div>
                  <div className="text-slate-400">
                    Reached #1,247 • 1 day ago
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
