import { toast } from "react-hot-toast";
import { getAgent } from "../actions/agent-actions";
import { redirect } from "next/navigation";
import AgentProfileCard from "./agent-profile-card";
import ListingsList from "./listings-list";
import Panel from "@/components/shared/panel";
import { Calendar } from "lucide-react";
import { getAgentTour } from "../actions/tour-actions";
import AgentTourCard from "./agent-tour-card";

const AgentProfileContent = async () => {
  const [result, tours] = await Promise.all([getAgent(), getAgentTour()]);

  if (!result.success) {
    toast.error(result.error.message);
    return;
  }

  if (tours && !tours.success) {
    toast.error(tours.error.message);
    return;
  }

  if (!result.data) {
    redirect("/");
    return;
  }
  const { agent, user, broker } = result.data;

  return (
    <>
      <AgentProfileCard
        avatar={user?.image ?? undefined}
        rawName={user?.name ?? ""}
        role={agent.brokerRole}
        isVerified={agent.isVerified ?? false}
        bio={agent.bio}
        email={agent.email}
        phone={agent.phone}
        license={agent.license}
        website={agent.website ?? undefined}
        createdAt={agent?.createdAt}
        brokerName={broker?.name ?? ""}
        agentId={agent?.id}
        avatarId={user?.imageId}
      />
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel className="min-w-0 overflow-x-auto lg:col-span-2">
          <p className="text-lg font-semibold">Listings</p>

          <ListingsList />
        </Panel>
        <Panel className="min-w-0">
          <p className="text-lg font-semibold">Schedule tours</p>

          <div className="mt-4 flex max-h-120 flex-col space-y-4 overflow-y-auto p-px">
            {tours.data.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 rounded-lg px-4 py-10 text-center">
                <Calendar
                  className="size-10 text-muted-foreground"
                  aria-hidden
                />
                <p className="font-semibold">No tours booked yet</p>
              </div>
            ) : (
              tours.data.map((tour) => (
                <AgentTourCard
                  key={tour.id}
                  type={tour.tour_type}
                  date={tour.date}
                  end_time={tour.endTime}
                  start_time={tour.startTime}
                  isCancelled={tour.isCancelled}
                  virtual_link={tour.virtual_link}
                  id={tour.id}
                  createAt={tour.createdAt}
                />
              ))
            )}
          </div>
        </Panel>
      </div>
    </>
  );
};

export default AgentProfileContent;
