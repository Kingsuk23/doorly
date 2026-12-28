import { BadgeCheck, Calendar, CalendarDays, Heart, Mail } from "lucide-react";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";

import PropertiesDataTable from "./table/properties-data-table";
import { propertiesColumns } from "./table/properties-columns";
import {
  getPropertyCount,
  getAgentCount,
  getListingCount,
  getPropertiesByUser,
} from "../actions/property-action";
import ProfileActionsMenu from "./profile-actions-menu";
import { dateFormatter } from "@/lib/date-formatter";
import { toast } from "react-hot-toast";
import ProfileHeader from "./profile-header";
import ProfileStats from "./profile-stats";
import { getAllFavoritesByUserId } from "../actions/favorites-actions";
import Panel from "@/components/shared/panel";
import LikedPropertyCard from "./liked-property-card";
import TourCard from "./tour-card";
import { getAllToursByUserId } from "../actions/booked-tour-action";
import { get } from "node:http";

const ProfileContent = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/");

  const { name, email, image, emailVerified, createdAt, imageId } =
    session.user;

  const [
    countResult,
    propertiesResult,
    activeListingCount,
    getAllAgentCount,
    getFavorites,
    getTours,
  ] = await Promise.all([
    getPropertyCount(),
    getPropertiesByUser(),
    getListingCount(),
    getAgentCount(),
    getAllFavoritesByUserId(),
    getAllToursByUserId(),
  ]);

  if (!getTours?.success) {
    toast.error(getTours.error.message);
    return;
  }

  if (!countResult?.success) {
    toast.error(countResult.error.message);
    return;
  }

  if (!getFavorites?.success) {
    toast.error(getFavorites.error.message);
    return;
  }

  if (!propertiesResult?.success) {
    toast.error(propertiesResult.error.message);
    return;
  }

  if (!activeListingCount?.success) {
    toast.error(activeListingCount.error.message);
    return;
  }

  if (!getAllAgentCount?.success) {
    toast.error(getAllAgentCount.error.message);
    return;
  }

  const memberSince = dateFormatter.format(createdAt);

  const stats = [
    { label: "Properties", value: countResult?.data },
    { label: "Listed", value: activeListingCount?.data },
    { label: "Agents assigned", value: getAllAgentCount?.data },
  ];

  return (
    <>
      <div className="relative mt-4 overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className=" h-20 bg-linear-to-r from-blue-500/20 via-indigo-500/15 to-transparent" />

        <ProfileActionsMenu
          currentName={name}
          currentImage={image}
          fileId={imageId}
        />

        <div className="px-6 pb-6">
          <ProfileHeader name={name} image={image} />

          <div className="mt-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
              {emailVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600">
                  <BadgeCheck className="size-3.5" />
                  Verified
                </span>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              {email && (
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="size-4" />
                  {email}
                </span>
              )}
              {memberSince && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-4" />
                  Member since {memberSince}
                </span>
              )}
            </div>
          </div>

          <ProfileStats stats={stats} />
        </div>
      </div>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-10 gap-3">
        <Panel className="lg:col-span-2">
          <p className="text-lg font-semibold">Liked properties</p>
          <div className="mt-4 flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar">
            {getFavorites.data.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 rounded-lg px-4 py-10 text-center">
                <Heart className="size-10 text-muted-foreground" aria-hidden />
                <p className="font-semibold">No liked properties yet</p>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Tap the heart on a property to save it here.
                </p>
              </div>
            ) : (
              getFavorites.data.map((favorite) => (
                <LikedPropertyCard
                  key={favorite.id}
                  area_size={favorite.area_size ?? ""}
                  bath={favorite.bath ?? ""}
                  bed={favorite.bed ?? 0}
                  price={favorite.price ?? ""}
                  thumbnail={favorite.thumbnail ?? ""}
                  street_address={`${favorite.streetAddress}, ${favorite.city}`}
                  title={favorite.title}
                  id={favorite.id}
                  propertyId={favorite.propertyId}
                />
              ))
            )}
          </div>
        </Panel>
        <Panel className="h-fit">
          <p className="text-lg font-semibold">Booked tour</p>

          <div className="mt-4 flex max-h-80 flex-col space-y-4 overflow-y-auto p-px no-scrollbar">
            {getTours.data.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 rounded-lg px-4 py-10 text-center">
                <Calendar
                  className="size-10 text-muted-foreground"
                  aria-hidden
                />
                <p className="font-semibold">No tours booked yet</p>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Book a tour on a property and it will appear here.
                </p>
              </div>
            ) : (
              getTours.data.map((tour) => (
                <TourCard
                  key={tour.id}
                  type={tour.tour_type}
                  date={tour.date}
                  end_time={tour.endTime}
                  start_time={tour.startTime}
                  isCancelled={tour.isCancelled}
                  virtual_link={tour.virtual_link}
                />
              ))
            )}
          </div>
        </Panel>
      </div>
      <PropertiesDataTable
        columns={propertiesColumns}
        data={propertiesResult.data}
      />
    </>
  );
};

export default ProfileContent;
