import { format, parse } from "date-fns";

export const formatTime = (value: string) =>
  format(parse(value.slice(0, 5), "HH:mm", new Date()), "h:mm a");
