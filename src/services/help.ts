// coding-standard: maintained
import "server-only";
import help from "@/data/help.json";

/** Help topics. Sample content until a help center exists. */
export async function getHelpTopic(slug: string) {
  return help.find((topic) => topic.slug === slug);
}

export async function getHelpSlugs() {
  return help.map((topic) => topic.slug);
}
