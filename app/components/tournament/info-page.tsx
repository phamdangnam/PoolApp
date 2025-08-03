"use client";

import {
  IconSwords,
  IconCalendar,
  IconMapPin,
  IconTrophy,
  IconUsers,
  IconClock,
} from "@tabler/icons-react";
import { useNavigate } from "react-router";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "~/components/ui/card";
import { Separator } from "~/components/ui/separator";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "~/store/store";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getTournaments } from "~/api/TournamentsAPI";
import { getTournamentInfo } from "~/api/TournamentInfoAPI";
import { setTournaments } from "~/store/tournamentSlice";
import { SidebarTrigger } from "~/components/ui/sidebar";

type Tournament = {
  title: string;
  date: string;
  grade: string;
  img: string;
  background: string;
  location: string;
};

export function TournamentInfo() {
  const tournaments = useSelector((state: RootState) => state.tournament.list);
  let [tournamentInfo, setTournamentInfo] = useState<{
    info?: any[];
    payouts?: any[];
    players?: any[];
  }>({});
  const dispatch = useDispatch<AppDispatch>();

  // Format url title to find in redux
  let urlTitle = useParams().tournamentTitle!;
  let tournamentTitle = urlTitle.split("-").join(" ") + ".";

  // Retrieve the tournament based on tournamentTitle
  const tournament = tournaments.find(
    (t) => t.title.toLowerCase() === decodeURIComponent(tournamentTitle)
  );

  const navigate = useNavigate();

  useEffect(() => {
    if (tournaments.length === 0) {
      (async () => {
        const result = await getTournaments();
        dispatch(setTournaments(result.data.events));
      })();
    }
  }, [dispatch, tournaments.length]);

  useEffect(() => {
    const getInfo = async () => {
      const result = await getTournamentInfo(urlTitle);
      console.log(result.data.tournamentInfo);
      setTournamentInfo(result.data.tournamentInfo);
    };
    getInfo();
  }, []);

  type BadgeVariant =
    | "Invitational"
    | "MajorEvent"
    | "BlueRibbon"
    | "RankingEvent"
    | "Qualifier";

  const getBadgeVariant = (grade: string) => {
    const cleaned = grade.trim().split(" ").join("") as BadgeVariant;
    const variants: BadgeVariant[] = [
      "Invitational",
      "MajorEvent",
      "BlueRibbon",
      "RankingEvent",
      "Qualifier",
    ];
    return variants.includes(cleaned) ? cleaned : "Invitational";
  };

  if (!tournament) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <IconSwords className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-lg font-medium">Loading tournament...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      {/* Sidebar Trigger - positioned relative to content container */}
      <SidebarTrigger className="absolute top-4 left-4 z-50 text-white border-slate-600 rounded-md p-2" />
      <div
        className="relative h-96 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(
            "/TournamentInfoBackground.webp")`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-slate-950"></div>
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-4">
              <Badge
                variant={getBadgeVariant(tournament.grade)}
                className="text-sm px-3 py-1"
              >
                {tournament.grade}
              </Badge>
              <div className="flex items-center text-white/80 text-sm">
                <IconCalendar className="h-4 w-4 mr-2" />
                {tournament.date}
              </div>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">
              {tournament.title}
            </h1>
            <div className="flex items-center text-white/90 text-lg mb-6">
              <IconMapPin className="h-5 w-5 mr-2" />
              {tournament.location}
            </div>
            <div className="flex gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Register Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black bg-transparent"
              >
                View Bracket
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Players List */}
            <Card className="bg-slate-900 border-slate-800 py-6">
              <CardHeader className="ml-2.5">
                <CardTitle className="text-white flex items-center">
                  <IconUsers className="h-5 w-5 mr-2 text-blue-400" />
                </CardTitle>
              </CardHeader>
                  <CardContent className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
                    {tournamentInfo.players?.map((player) => {
                      return (
                        <>
                          <div className="flex p-3 border-slate-700">
                            <div className="mr-3">
                              <h4 className="text-white font-medium pb-1.5">
                                {player.playerName}
                              </h4>
                              <div className="flex items-center space-x-2">
                                <img
                                  className="w-5 h-5 inline-block mr-2"
                                  src={player.countryImg}
                                />
                                <p className="text-slate-400 text-sm">
                                  {player.countryName}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <img
                                className="w-18 h-18 inline-block"
                                src={player.playerImg}
                              ></img>
                            </div>
                          </div>
                        </>
                      );
                    })}
                  </CardContent>
            </Card>

            {/* Rules & Format */}
            <Card className="bg-slate-900 border-slate-800 py-6">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <IconSwords className="h-6 w-6 mr-2 text-red-500" />
                  Rules & Format
                </CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 space-y-4">
                <div>
                  <h4 className="text-white font-medium mb-2">
                    Tournament Format
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Double elimination bracket</li>
                    <li>Best of 3 matches (Best of 5 for finals)</li>
                    <li>Standard tournament rules apply</li>
                  </ul>
                </div>
                <Separator className="bg-slate-700" />
                <div>
                  <h4 className="text-white font-medium mb-2">Equipment</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Players must bring their own controllers</li>
                    <li>Tournament-approved setups provided</li>
                    <li>No external software allowed</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tournament Image */}
            {tournament.img ? (
              <>
                <Card className="bg-slate-900 border-slate-800 overflow-hidden ">
                  <div className="aspect-square bg-slate-800 flex items-center justify-center px-8">
                    <img
                      src={tournament.img}
                      alt={tournament.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </Card>
              </>
            ) : (
              <></>
            )}

            {/* Prize Pool */}
            <Card className="bg-gradient-to-br from-yellow-900/20 to-yellow-800/20 border-yellow-700/50 py-6">
              <CardHeader>
                <CardTitle className="text-yellow-400 flex items-center">
                  <IconTrophy className="h-5 w-5 mr-2" />
                  Prize Pool
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">
                    {tournamentInfo.info?.find((item) => item["Prize fund"])?.[
                      "Prize fund"
                    ] || "Loading..."}
                  </div>
                  <div className="text-yellow-300 text-sm">
                    Total Prize Pool
                  </div>
                </div>
                <Separator className="bg-yellow-700/30 my-4" />
                <div className="space-y-2 text-sm">
                  {tournamentInfo.payouts?.map((payout, index) => {
                    const [key, value] = Object.entries(payout)[0] as [
                      string,
                      string
                    ];
                    return (
                      <>
                        <div className="flex justify-between" key={index}>
                          <span className="text-slate-300">{key}</span>
                          <span className="text-yellow-400 font-medium">
                            {value}
                          </span>
                        </div>
                        ;
                      </>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
