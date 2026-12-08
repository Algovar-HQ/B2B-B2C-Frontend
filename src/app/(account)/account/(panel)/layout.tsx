// coding-standard: maintained
/** Every page of the customer area but the dashboard sits on one white panel, as on the reference site. */
export default function AccountPanelLayout({ children }: LayoutProps<"/account">) {
  return (
    <main className="mx-2 mt-3 mb-3 flex-1 rounded-menu-media bg-surface px-4 pt-6 pb-10 lg:mt-0 lg:ml-2 lg:px-8 lg:pt-8 print:m-0 print:p-0">
      {children}
    </main>
  );
}
