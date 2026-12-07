// coding-standard: maintained
import HeaderActions from "./HeaderActions";
import Logo from "./Logo";
import SearchBar from "./SearchBar";

/** One bar above the cart page, as on the reference site: logo, a plain search box and the header icons without the cart. */
export default function CartHeader() {
  return (
    <header className="border-b border-border bg-surface print:hidden">
      <div className="mx-auto flex h-18 max-w-page items-center gap-4 px-6 lg:gap-10 lg:px-10">
        <Logo />
        <div className="hidden min-w-0 flex-1 md:block lg:max-w-163">
          <SearchBar compact plain />
        </div>
        <HeaderActions cart={false} />
      </div>
    </header>
  );
}
