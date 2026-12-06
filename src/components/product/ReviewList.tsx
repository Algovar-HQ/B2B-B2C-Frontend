// coding-standard: maintained
"use client";

import { useState } from "react";
import { Rating } from "@/components/common";
import {
  Badge,
  Button,
  Paragraph,
  Select,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
} from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import { formatDate } from "@/lib/formatDate";
import { cn, sanitize } from "@/lib/utils";
import type { Review } from "@/types/review";

/** Reviews shown before Show all, as on the reference site. */
const REVIEWS_SHOWN = 3;

/** Word for an average, as the reference site puts it after the stars. */
function verdict(average: number) {
  if (average >= 4.5) return "Excellent";
  if (average >= 4) return "Very satisfied";
  if (average >= 3) return "Satisfied";
  return "Mixed";
}

/** "Buyer 1" becomes "B***1": the reference site shows buyers this way. */
const masked = (name: string) => (name.length > 2 ? `${name[0]}***${name[name.length - 1]}` : name);

const pillClassName = "h-8 min-h-0 rounded-full border-0 bg-muted px-4 py-0 text-sm";

function Reviews({ reviews: list }: { reviews: Review[] }) {
  const reviews = sanitize(list, "array");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState("newest");
  const [showAll, setShowAll] = useState(false);
  const sorted = reviews
    .filter((review) => !rating || review?.rating === Number(rating))
    .sort((first, second) =>
      sort === "highest"
        ? second?.rating - first?.rating
        : sort === "lowest"
          ? first?.rating - second?.rating
          : second?.date?.localeCompare(first?.date),
    );
  const shown = showAll ? sorted : sorted.slice(0, REVIEWS_SHOWN);

  if (reviews.length === 0) {
    return <Paragraph tone="muted" className="py-6">No reviews yet.</Paragraph>;
  }
  const average = averageRating(reviews);
  return (
    <>
      <Paragraph className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
        <Text className="text-5xl leading-7.5 font-bold">{average}</Text>
        <Rating value={Number(average)} className="size-6" />
        <Text strong>{verdict(Number(average))}</Text>
        <Text tone="subtle">
          Based on {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
        </Text>
      </Paragraph>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            aria-pressed={!rating}
            onClick={() => setRating("")}
            className={cn(pillClassName, !rating && "border border-foreground bg-surface-muted font-semibold")}
          >
            All
          </Button>
          <Select
            aria-label="Rating"
            value={rating}
            onChange={(event) => setRating(event.target.value)}
            className={cn(pillClassName, "w-auto", rating && "border border-foreground font-semibold")}
          >
            <option value="">Rating</option>
            {[5, 4, 3, 2, 1].map((stars) => (
              <option key={stars} value={stars}>
                {stars} {stars === 1 ? "star" : "stars"}
              </option>
            ))}
          </Select>
        </div>
        <Select
          aria-label="Sort by"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="h-8 min-h-0 w-auto border-0 bg-transparent py-0 text-sm font-bold"
        >
          <option value="newest">Sort by: Newest</option>
          <option value="highest">Sort by: Highest rating</option>
          <option value="lowest">Sort by: Lowest rating</option>
        </Select>
      </div>

      <ul className="mt-4 divide-y divide-border">
        {shown.map((review) => (
          <li key={review?.buyer} className="grid gap-2 py-5 text-sm sm:grid-cols-[10rem_1fr]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:block">
              <Paragraph className="flex items-center gap-1 text-xs leading-4 font-semibold">
                <span
                  aria-hidden="true"
                  className="flex size-7 shrink-0 items-center justify-center rounded-full bg-action-deep text-fine text-primary-foreground"
                >
                  {review?.buyer?.[0]}
                </span>
                {masked(review?.buyer ?? "")}
              </Paragraph>
              <Paragraph size="xs" className="leading-4 sm:mt-2">{review?.country}</Paragraph>
            </div>
            <div>
              <div className="flex items-center justify-between gap-3">
                <Rating value={review?.rating} />
                <Text size="xs" tone="subtle">
                  <time dateTime={review?.date}>{formatDate(review?.date)}</time>
                </Text>
              </div>
              {review?.options && (
                <Paragraph tone="subtle" className="mt-1 leading-4.5">
                  <Text className="font-medium">Options:</Text> {review?.options}
                </Paragraph>
              )}
              <Paragraph className="mt-1 leading-4.5">{review?.text}</Paragraph>
            </div>
          </li>
        ))}
      </ul>
      {sorted.length === 0 && (
        <Paragraph tone="muted" className="py-4">No reviews with this rating.</Paragraph>
      )}
      {shown.length < sorted.length && (
        <Button
          variant="outline"
          onClick={() => setShowAll(true)}
          className="mt-4 h-12 w-full max-w-91 rounded-full border-foreground text-base font-normal"
        >
          Show all
        </Button>
      )}
    </>
  );
}

type ReviewListProps = {
  /** Leave out on a supplier page. */
  productReviews?: Review[];
  storeReviews: Review[];
};

const tabClassName =
  "h-15.5 min-h-0 rounded-none border-b-2 border-transparent px-3 py-0 text-base font-medium text-muted-foreground data-active:border-foreground data-active:bg-transparent data-active:font-bold data-active:text-foreground data-active:shadow-none";

/**
 * Reviews as on the reference site: product and store tabs with a dark line, the average with a word, All and rating
 * filters as pills, sorting, three reviews before Show all. Marked as sample data until the API exists.
 */
export default function ReviewList({ productReviews, storeReviews }: ReviewListProps) {
  return (
    <>
      <Badge variant="outline" className="mb-4">Sample data</Badge>
      {productReviews ? (
        <Tabs defaultValue="product" className="gap-0">
          <TabsList aria-label="Reviews" className="flex w-full gap-8 rounded-none border-0 border-b border-border bg-transparent p-0">
            <TabsTrigger value="product" className={tabClassName}>Product reviews ({productReviews.length})</TabsTrigger>
            <TabsTrigger value="store" className={tabClassName}>Store reviews ({storeReviews.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="product">
            <Reviews reviews={productReviews} />
          </TabsContent>
          <TabsContent value="store">
            <Reviews reviews={storeReviews} />
          </TabsContent>
        </Tabs>
      ) : (
        <Reviews reviews={storeReviews} />
      )}
    </>
  );
}
