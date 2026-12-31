export const LISTING_ORDER_BY = {
  newest: { createdAt: "desc", id: "desc" },
  oldest: { createdAt: "asc", id: "asc" },
  high_price: { price: "desc", id: "desc" },
  low_price: { price: "asc", id: "asc" },
  sold_oldest: { sold_at: "asc", id: "asc" },
  sold_newest: { sold_at: "desc", id: "desc" },
} as const;
