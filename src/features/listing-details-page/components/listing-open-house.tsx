import OpenHouseCard from './open-house-card';
import { openHouseType } from '@/db/schemas/open-house-db-schema';
import Panel from '@/components/shared/panel';

interface ListingOpenHouseProps {
    openHouses: openHouseType[] | undefined;
}

const ListingOpenHouse = ({ openHouses }: ListingOpenHouseProps) => {
    if (!openHouses) return null;

    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-semibold">Open House</h2>
                <div className="flex overflow-x-scroll no-scrollbar gap-6">
                    {openHouses.length === 0 ? (
                        <p>No upcoming open houses.</p>
                    ) : (
                        openHouses.map((openHouse) => (
                            <OpenHouseCard
                                key={openHouse.id}
                                date={openHouse.date}
                                startTime={openHouse.startTime}
                                endTime={openHouse.endTime}
                            />
                        ))
                    )}
                </div>
            </div>
        </Panel>
    );
};

export default ListingOpenHouse;
