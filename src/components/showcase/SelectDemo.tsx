// coding-standard: maintained
"use client";

import { useState } from "react";
import { Select } from "@/components/common";

const categories = [
  { value: "apparel", label: "Apparel" },
  { value: "electronics", label: "Electronics" },
  { value: "home", label: "Home & Garden" },
];

/** The select of the forms, holding its own choice for the showcase. */
export default function SelectDemo() {
  const [category, setCategory] = useState("apparel");

  return <Select id="category" value={category} onChange={setCategory} options={categories} />;
}
