import Panel from '@/components/shared/panel';
import { Skeleton } from '@/components/ui/skeleton';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

const HistorySkeleton = () => {
    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <Skeleton className="h-4 w-50" />

                <div className="flex gap-3 items-center">
                    {Array.from({ length: 2 }).map((_, index) => {
                        return <Skeleton key={index} className="h-2 w-20" />;
                    })}
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            {Array.from({ length: 4 }).map((_, index) => (
                                <TableHead key={index}>
                                    <Skeleton className="h-2 w-16" />
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {Array.from({ length: 12 }).map((_, index) => (
                            <TableRow key={index}>
                                {Array.from({ length: 4 }).map((_, index) => (
                                    <TableCell key={index}>
                                        <Skeleton className="h-2 w-16" />
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </Panel>
    );
};

export default HistorySkeleton;
