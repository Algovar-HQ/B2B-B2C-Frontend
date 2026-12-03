// coding-standard: maintained
"use client";

import { useState } from "react";
import { Rating } from "@/components/common";
import {
  Badge,
  Label,
  Paragraph,
  Select,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  Title,
} from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import type { Review } from "@/types/review";

const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

function Reviews({ reviews }: { reviews: Review[] }) {
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState("newest");
  const shown = reviews
    .filter((review) => !rating || review.rating === Number(rating))
    .sort((first, second) =>
      sort === "highest"
        ? second.rating - first.rating
        : sort === "lowest"
          ? first.rating - second.rating
          : second.date.localeCompare(first.date),
    );

  if (reviews.length === 0) {
    return <Paragraph tone="muted">No reviews yet.</Paragraph>;
  }
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Paragraph tone="muted" className="flex items-center gap-2">
          <Title level={1} as="span">{averageRating(reviews)}</Title>
          <Rating value={Number(averageRating(reviews))} />
          {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
        </Paragraph>
        <div className="flex gap-3">
          <Label className="flex flex-col gap-1">
            Rating
            <Select value={rating} onChange={(event) => setRating(event.target.value)}>
              <option value="">All</option>
              {[5, 4, 3, 2, 1].map((stars) => (
                <option key={stars} value={stars}>
                  {stars} {stars === 1 ? "star" : "stars"}
                </option>
              ))}
            </Select>
          </Label>
          <Label className="flex flex-col gap-1">
            Sort by
            <Select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="newest">Newest</option>
              <option value="highest">Highest rating</option>
              <option value="lowest">Lowest rating</option>
            </Select>
          </Label>
        </div>
      </div>
      <ul className="mt-4 divide-y divide-border border-t border-border">
        {shown.map((review) => (
          <li key={review.buyer} className="grid gap-2 py-4 text-sm sm:grid-cols-[10rem_1fr]">
            <div>
              <Paragraph strong>{review.buyer}</Paragraph>
              <Paragraph size="xs" tone="muted">{review.country}</Paragraph>
            </div>
            <div>
              <div className="flex items-center justify-between gap-3">
                <Rating value={review.rating} />
                <Text size="xs" tone="muted">
                  <time dateTime={review.date}>{dateFormat.format(new Date(review.date))}</time>
                </Text>
              </div>
              {review.options && (
                <Paragraph size="xs" tone="muted" className="mt-1">{review.options}</Paragraph>
              )}
              <Paragraph className="mt-1">{review.text}</Paragraph>
            </div>
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <Paragraph tone="muted" className="py-4">No reviews with this rating.</Paragraph>
      )}
    </>
  );
}

type ReviewListProps = {
  /** Leave out on a supplier page. */
  productReviews?: Review[];
  storeReviews: Review[];
};

/** Reviews with a rating filter and sorting. Marked as sample data until the API exists. */
export default function ReviewList({ productReviews, storeReviews }: ReviewListProps) {
  return (
    <>
      <Badge className="mb-4">Sample data</Badge>
      {productReviews ? (
        <Tabs defaultValue="product">
          <TabsList aria-label="Reviews">
            <TabsTrigger value="product">Product reviews ({productReviews.length})</TabsTrigger>
            <TabsTrigger value="store">Store reviews ({storeReviews.length})</TabsTrigger>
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
