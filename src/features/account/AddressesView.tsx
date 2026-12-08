// coding-standard: maintained
import { AddressText, Modal } from "@/components/common";
import { Badge, Button } from "@/components/ui";
import { getAddresses } from "@/services/account";
import { getMarkets } from "@/services/markets";
import AddressForm from "./AddressForm";
import RemoveButton from "./RemoveButton";

/** Delivery and billing addresses, with the default of each. */
export default async function AddressesView() {
  const [addresses, markets] = await Promise.all([getAddresses(), getMarkets()]);

  return (
    <>
      <ul className="mb-6 grid gap-4 md:grid-cols-2">
        {addresses.map(({ id, ...address }) => (
          <li
            key={id}
            className="flex flex-col gap-3 rounded-surface border border-border bg-surface p-4 shadow-surface"
          >
            <div className="flex flex-wrap gap-2">
              {address.defaultShipping && <Badge variant="primary">Delivery</Badge>}
              {address.defaultBilling && <Badge variant="primary">Invoices</Badge>}
            </div>
            <AddressText address={address} />
            <div className="mt-auto flex gap-6">
              <Modal
                title="Edit address"
                triggerLabel={
                  <>
                    Edit <span className="sr-only">{address.line1}</span>
                  </>
                }
              >
                <AddressForm markets={markets} address={{ ...address, line2: address.line2 ?? "" }} />
              </Modal>
              <RemoveButton
                kind="address"
                id={id}
                triggerLabel={
                  <>
                    Remove <span className="sr-only">{address.line1}</span>
                  </>
                }
                title="Remove this address?"
                description="Orders you already placed keep it."
                confirmLabel="Remove"
              />
            </div>
          </li>
        ))}
      </ul>
      <Modal title="Add address" trigger={<Button>Add address</Button>}>
        <AddressForm markets={markets} />
      </Modal>
    </>
  );
}
