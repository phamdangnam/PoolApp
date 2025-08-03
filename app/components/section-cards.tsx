import { IconSwords } from "@tabler/icons-react";
import { useNavigate } from "react-router";
import { Badge } from "~/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { useEffect } from "react";
import { getTournaments } from "./../api/TournamentsAPI";
import { useDispatch, useSelector } from "react-redux";
import { setTournaments } from "~/store/tournamentSlice";
import { type RootState } from "~/store/store";

type Tournament = {
  title: string;
  date: string;
  grade: string;
  img: string;
  background: string;
  location: string;
};

export function SectionCards() {
  const dispatch = useDispatch();
  const tournaments = useSelector((state: RootState) => state.tournament.list);
  const navigate = useNavigate();
  useEffect(() => {
    const getTournamentsData = async () => {
      const result = await getTournaments();
      dispatch(setTournaments(result.data.events));
    };
    getTournamentsData();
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
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {tournaments.map((tournament, index) => {
        return (
          <Card
            className="@container/card flex flex-col h-97 overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl cursor-pointer group"
            key={index}
            onClick={() => {
              console.log("a");
              navigate(
                `/tournaments/${tournament.title
                  .toLowerCase()
                  .slice(0, -1)
                  .split(" ")
                  .join("-")}`
              );
            }}
          >
            {/* Top Half - Image */}
            <div
              className="h-7/10 w-full flex items-center justify-center p-5.5 transition-all duration-500 ease-in-out group-hover:scale-105"
              style={{
                backgroundImage: `url(${
                  tournament.background || "/TournamentCover.jfif"
                })`,
                backgroundSize: "100%",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              {tournament.img ? (
                <img
                  src={tournament.img}
                  alt={tournament.title}
                  className="h-4/5 w-auto object-contain"
                />
              ) : (
                <IconSwords className="h-18 w-18 text-white" />
              )}
            </div>

            {/* Bottom Half - Content */}
            <div className="h-3/10 w-full p-4 !pb-0 transition-colors duration-300 ease-in-out group-hover:bg-slate-900 group-hover:text-white">
              <CardHeader className="p-0">
                <CardDescription className="group-hover:text-slate-300">
                  {tournament.date}
                </CardDescription>
                <CardAction>
                  <Badge variant={getBadgeVariant(tournament.grade)}>
                    {tournament.grade}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardTitle className="text-lg font-semibold group-hover:text-white">
                {tournament.title}
              </CardTitle>
              <CardFooter className="text-sm text-muted-foreground p-0 pt-2 group-hover:text-slate-400">
                {tournament.location}
              </CardFooter>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
