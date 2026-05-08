const settingsRows = [
  {
    key: "Store Theme",
    value: "Forest Premium",
    status: "Active",
    note: "Applied across customer storefront",
  },
  {
    key: "Checkout Payments",
    value: "Razorpay",
    status: "Configured",
    note: "Card, UPI and COD enabled",
  },
  {
    key: "Admin Auth",
    value: "Role Based",
    status: "Secure",
    note: "Only admin role can access panel",
  },
  {
    key: "Notifications",
    value: "Email Alerts",
    status: "On",
    note: "Order and stock alerts enabled",
  },
];

export default function AdminSettingsPage() {
  return (
    <section className="rounded-2xl border border-black/10 bg-white p-5">
      <h1 className="font-display text-3xl font-black text-foreground">Settings</h1>
      <p className="mt-1 text-sm text-muted">
        System configuration table for admin visibility.
      </p>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-2 py-2">Setting</th>
              <th className="px-2 py-2">Value</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Note</th>
            </tr>
          </thead>
          <tbody>
            {settingsRows.map((row) => (
              <tr key={row.key} className="border-t border-black/5">
                <td className="px-2 py-2">{row.key}</td>
                <td className="px-2 py-2">{row.value}</td>
                <td className="px-2 py-2">{row.status}</td>
                <td className="px-2 py-2 text-muted">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
