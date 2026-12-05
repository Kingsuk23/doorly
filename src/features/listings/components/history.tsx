'use client';

import Panel from '@/components/shared/panel';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { saleHistoryType } from '@/db/schemas/sale-history-db-schema';
import { taxHistoryType } from '@/db/schemas/tax-history-db-schema';
import { useSlider } from '@/hooks/use-slider';
import { capitalizeFirstLetter } from '@/lib/capitalize-first-latter';
import { moneyFormatter } from '@/lib/money-formater';
import { cn } from 'cn';
import { format } from 'date-fns';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface HistoryProps {
    street_address: string | undefined | null;
    sale_history: saleHistoryType[] | undefined;
    tax_history: taxHistoryType[] | undefined;
}

const history = [
    { label: 'Sale history', value: 'sale_history' },
    { label: 'Tax history', value: 'tax_history' },
];

const History = ({
    sale_history,
    street_address,
    tax_history,
}: HistoryProps) => {
    const [currentTab, setCurrentTab] = useState('sale_history');
    const [extend, setExtend] = useState(false);

    const currentTabIndex = Math.max(
        history.findIndex((item) => item.value === currentTab),
        0,
    );

    const { buttonRefs, indicator, tabRef } = useSlider(currentTabIndex);
    return (
        <Panel>
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">
                    Sale and tax history{' '}
                    {street_address && `for ${street_address}`}
                </h2>

                <div
                    ref={tabRef}
                    role="group"
                    aria-label="Listing view"
                    className="relative inline-flex w-fit items-center rounded-full p-1"
                >
                    <div
                        aria-hidden
                        className={cn(
                            'pointer-events-none absolute bottom-0 h-0.5 left-0 z-0 rounded-full bg-primary',
                            'transition-[transform,width] duration-300 ease-out',
                            indicator.width === 0 && 'opacity-0',
                        )}
                        style={{
                            width: indicator.width,
                            transform: `translateX(${indicator.left}px)`,
                        }}
                    />

                    {history.map((item, index) => {
                        return (
                            <button
                                key={item.label}
                                type="button"
                                ref={(el) => {
                                    buttonRefs.current[index] = el;
                                }}
                                aria-pressed={currentTab === item.value}
                                onClick={() => {
                                    setCurrentTab(item.value);
                                    setExtend(false);
                                }}
                                className={cn(
                                    'relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                    currentTab === item.value
                                        ? 'text-foreground'
                                        : 'text-muted-foreground hover:text-foreground',
                                )}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>
                <div
                    className={cn(
                        extend
                            ? ''
                            : 'max-h-82 overflow-hidden mask-b-from-80% mask-b-to-100%',
                    )}
                >
                    {currentTab === 'sale_history'
                        ? sale_history && (
                              <Table>
                                  <TableHeader>
                                      <TableRow>
                                          <TableHead className="text-sm font-bold">
                                              Date
                                          </TableHead>
                                          <TableHead className="text-sm font-bold">
                                              Event
                                          </TableHead>
                                          <TableHead className="text-sm font-bold">
                                              Price
                                          </TableHead>
                                      </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                      {sale_history.map((item) => (
                                          <TableRow key={item.id}>
                                              <TableCell>
                                                  {format(
                                                      new Date(item.event_date),
                                                      'MMM dd yyyy',
                                                  )}
                                              </TableCell>
                                              <TableCell>
                                                  {capitalizeFirstLetter(
                                                      item.event,
                                                  )}
                                              </TableCell>
                                              <TableCell>
                                                  <div className="flex flex-col items-start">
                                                      {moneyFormatter.format(
                                                          Math.round(
                                                              Number(
                                                                  item.price,
                                                              ),
                                                          ),
                                                      )}
                                                      <span className="text-muted-foreground text-sm">
                                                          {moneyFormatter.format(
                                                              Math.round(
                                                                  Number(
                                                                      item.price_per_sqft,
                                                                  ),
                                                              ),
                                                          )}{' '}
                                                          /sqft
                                                      </span>
                                                  </div>
                                              </TableCell>
                                          </TableRow>
                                      ))}
                                  </TableBody>
                              </Table>
                          )
                        : tax_history && (
                              <Table>
                                  <TableHeader>
                                      <TableRow>
                                          <TableHead className="text-sm font-bold">
                                              Year
                                          </TableHead>
                                          <TableHead className="text-sm font-bold">
                                              Property tax
                                          </TableHead>
                                          <TableHead className="text-sm font-bold">
                                              Land + Additions
                                          </TableHead>
                                          <TableHead className="text-sm font-bold">
                                              {' '}
                                              = Assessment*
                                          </TableHead>
                                      </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                      {tax_history.map((item) => (
                                          <TableRow key={item.id}>
                                              <TableCell>{item.year}</TableCell>
                                              <TableCell>
                                                  {moneyFormatter.format(
                                                      Math.round(
                                                          Number(item.tax),
                                                      ),
                                                  )}
                                              </TableCell>
                                              <TableCell>
                                                  <div className="flex gap-0.5 items-center">
                                                      {moneyFormatter.format(
                                                          Math.round(
                                                              Number(
                                                                  item.landValue,
                                                              ),
                                                          ),
                                                      )}
                                                      +
                                                      {moneyFormatter.format(
                                                          Math.round(
                                                              Number(
                                                                  item.improvementValue,
                                                              ),
                                                          ),
                                                      )}
                                                  </div>
                                              </TableCell>

                                              <TableCell>
                                                  <div className="flex gap-0.5 items-center">
                                                      {moneyFormatter.format(
                                                          Math.round(
                                                              Number(
                                                                  item.landValue,
                                                              ) +
                                                                  Number(
                                                                      item.improvementValue,
                                                                  ),
                                                          ),
                                                      )}
                                                  </div>
                                              </TableCell>
                                          </TableRow>
                                      ))}
                                  </TableBody>
                              </Table>
                          )}
                </div>
                <button
                    className="font-semibold items-center flex gap-1 cursor-pointer mt-1"
                    onClick={() => setExtend((prev) => !prev)}
                >
                    {extend ? 'Show less' : 'Show more'}
                    {extend ? <ChevronUp /> : <ChevronDown />}
                </button>
            </div>
        </Panel>
    );
};

export default History;
