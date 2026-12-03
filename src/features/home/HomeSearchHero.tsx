import SearchBar from "./SearchBar";

export type HomeSearchHeroProps = {
  tabs: string[];
  search: {
    placeholder: string;
    suggestions: string[];
    tools: string[];
    buttonLabel: string;
  };
};

export default function HomeSearchHero({ tabs, search }: HomeSearchHeroProps) {
  return (
    <section aria-label="Product discovery" className="hero-gradient border-b border-border">
      <div className="mx-auto max-w-page px-4 pb-8 pt-6 sm:px-6">
        <nav
          aria-label="Search modes"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-lg font-semibold sm:gap-6 sm:text-2xl"
        >
          {tabs.map((tab, index) => (
            <span
              key={tab}
              className={
                index === 1
                  ? "border-b-2 border-primary pb-1 text-primary-text"
                  : "text-foreground"
              }
            >
              {tab}
            </span>
          ))}
        </nav>
        <div className="mt-6">
          <SearchBar
            placeholder={search.placeholder}
            suggestions={search.suggestions}
            tools={search.tools}
            buttonLabel={search.buttonLabel}
          />
        </div>
      </div>
    </section>
  );
}
