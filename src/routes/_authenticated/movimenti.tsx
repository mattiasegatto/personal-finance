import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader } from "@/components/page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { eur, dateFull } from "@/lib/domain";
import { countLabel } from "@/lib/format";
import {
  centsToInput,
  errMsg,
  financeQuery,
  localDateISO,
  parseCents,
  type Direction,
} from "@/lib/finance";
import {
  ALL_MOVEMENTS,
  buildMovementList,
  movementFilterFromSelection,
  movementTotals,
} from "@/lib/movements";

export const Route = createFileRoute("/_authenticated/movimenti")({
  head: () => ({
    meta: [
      { title: "Movimenti — Personal Finance" },
      { name: "description", content: "Entrate e uscite del tuo spazio finanziario personale." },
      { property: "og:title", content: "Movimenti — Personal Finance" },
      {
        property: "og:description",
        content: "Entrate e uscite del tuo spazio finanziario personale.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(financeQuery),
  component: Transactions,
  errorComponent: ({ error }) => (
    <div role="alert" className="text-destructive">
      {errMsg(error)}
    </div>
  ),
});

type Fin = Awaited<ReturnType<NonNullable<typeof financeQuery.queryFn>>>;
type Tx = Fin["transactions"][number];
const ALL = ALL_MOVEMENTS;

function Transactions() {
  const { data } = useSuspenseQuery(financeQuery);
  const qc = useQueryClient();
  const refresh = () => qc.invalidateQueries({ queryKey: ["finance"] });
  const [editing, setEditing] = useState<Tx | "new" | null>(null);
  const [editingTransfer, setEditingTransfer] = useState<Fin["transfers"][number] | "new" | null>(
    null,
  );
  const [q, setQ] = useState("");
  const [acc, setAcc] = useState(ALL);
  const [dir, setDir] = useState(ALL);
  const [cat, setCat] = useState(ALL);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const accName = (id: string) => data.accounts.find((a) => a.id === id)?.name ?? "—";

  const list = buildMovementList(
    data.transactions,
    data.transfers,
    data.categories,
    movementFilterFromSelection({
      account: acc,
      direction: dir,
      category: cat,
      from,
      to,
      query: q,
    }),
    data.trades,
  );
  const { inflow, outflow } = movementTotals(list);
  const remove = async (t: Tx) => {
    if (
      !confirm(
        "Eliminare questo movimento? Il saldo del conto verrà ricalcolato. La cronologia resta conservata.",
      )
    )
      return;
    const { error } = await supabase
      .from("transactions")
      .update({ deleted_at: new Date().toISOString() })
      .eq("id", t.id);
    if (error) toast.error(errMsg(error));
    else {
      toast.success("Movimento eliminato");
      refresh();
    }
  };

  const activeAccounts = data.accounts.filter((a) => !a.archived_at);
  const canTransfer = activeAccounts.some((a, i) =>
    activeAccounts.slice(i + 1).some((other) => other.currency === a.currency),
  );
  const noSetup = activeAccounts.length === 0 || data.categories.length === 0;

  return (
    <div>
      <PageHeader eyebrow="Spazio personale" title="Movimenti">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => setEditingTransfer("new")}
            disabled={!canTransfer}
          >
            Trasferimento
          </Button>
          <Button onClick={() => setEditing("new")} disabled={noSetup}>
            <Plus className="h-4 w-4" />
            Nuovo movimento
          </Button>
        </div>
      </PageHeader>

      {!canTransfer && activeAccounts.length >= 2 && (
        <p className="mb-4 text-sm text-muted-foreground">
          Per effettuare un trasferimento servono almeno due conti attivi nella stessa valuta.
        </p>
      )}

      {noSetup && (
        <div className="mb-6 rounded-2xl border bg-accent p-5 text-sm">
          Per registrare movimenti servono almeno un{" "}
          <Link to="/conti" className="underline">
            conto attivo
          </Link>{" "}
          e alcune{" "}
          <Link to="/categorie" className="underline">
            categorie
          </Link>
          .
        </div>
      )}

      <div className="mb-4 grid gap-3 rounded-2xl border bg-card p-4 md:grid-cols-4 xl:grid-cols-7">
        <Input
          placeholder="Cerca…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="md:col-span-4 xl:col-span-2"
          aria-label="Cerca"
        />
        <Select value={acc} onValueChange={setAcc}>
          <SelectTrigger aria-label="Filtra conto">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Tutti i conti</SelectItem>
            {data.accounts.map((a) => (
              <SelectItem key={a.id} value={a.id}>
                {a.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={dir} onValueChange={setDir}>
          <SelectTrigger aria-label="Filtra direzione">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Entrate e uscite</SelectItem>
            <SelectItem value="inflow">Entrate</SelectItem>
            <SelectItem value="outflow">Uscite</SelectItem>
          </SelectContent>
        </Select>
        <Select value={cat} onValueChange={setCat}>
          <SelectTrigger aria-label="Filtra categoria">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Tutte le categorie</SelectItem>
            {data.categories.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-2 md:col-span-4 xl:col-span-2">
          <Input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            aria-label="Dal"
          />
          <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} aria-label="Al" />
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-6 text-sm">
        <span>
          Entrate <strong className="text-primary">{eur(inflow / 100)}</strong>
        </span>
        <span>
          Uscite <strong>{eur(outflow / 100)}</strong>
        </span>
        <span className="text-muted-foreground">
          {countLabel(list.length, "movimento", "movimenti")}
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="p-3">Data</th>
              <th className="p-3">Descrizione</th>
              <th className="p-3">Categoria</th>
              <th className="p-3">Conto</th>
              <th className="p-3 text-right">Importo</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {list.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-muted-foreground">
                  Nessun movimento.
                </td>
              </tr>
            )}
            {list.map((row) =>
              row.kind === "trade" ? (
                <tr key={row.data.id} className="border-b last:border-0" data-testid="trade-row">
                  <td className="p-3 whitespace-nowrap">{dateFull(row.data.occurred_on)}</td>
                  <td className="p-3">
                    {row.data.description ||
                      `${row.data.kind === "buy" ? "Acquisto" : "Vendita"} ${row.data.investmentName}`}
                    <span className="block text-xs text-muted-foreground">
                      {row.data.quantity.toLocaleString("it-IT", { maximumFractionDigits: 6 })}{" "}
                      quote
                    </span>
                  </td>
                  <td className="p-3 text-muted-foreground">Investimento</td>
                  <td className="p-3">{accName(row.data.account_id)}</td>
                  <td className="p-3 text-right font-medium whitespace-nowrap">
                    {row.data.kind === "buy" ? "−" : "+"}
                    {eur(row.data.amount_cents / 100)}
                  </td>
                  <td className="p-3 text-right text-xs whitespace-nowrap text-muted-foreground">
                    Gestisci da Investimenti
                  </td>
                </tr>
              ) : row.kind === "transfer" ? (
                <tr key={row.data.id} className="border-b last:border-0" data-testid="transfer-row">
                  <td className="p-3 whitespace-nowrap">{dateFull(row.data.occurred_on)}</td>
                  <td className="p-3">{row.data.description || "Trasferimento"}</td>
                  <td className="p-3 text-muted-foreground">Trasferimento</td>
                  <td className="p-3">
                    {accName(row.data.source_account_id)} →{" "}
                    {accName(row.data.destination_account_id)}
                  </td>
                  <td className="p-3 text-right font-medium whitespace-nowrap">
                    {eur(row.data.amount_cents / 100)}
                  </td>
                  <td className="p-3 text-right whitespace-nowrap">
                    <Button size="sm" variant="ghost" onClick={() => setEditingTransfer(row.data)}>
                      Modifica
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive"
                      onClick={async () => {
                        if (
                          !confirm(
                            "Annullare questo trasferimento? Entrambi i movimenti collegati saranno stornati e i saldi aggiornati.",
                          )
                        )
                          return;
                        const { error } = await supabase.rpc("delete_transfer", {
                          _transfer: row.data.id,
                        });
                        if (error) toast.error(errMsg(error));
                        else {
                          toast.success("Trasferimento annullato");
                          refresh();
                        }
                      }}
                    >
                      Annulla trasferimento
                    </Button>
                  </td>
                </tr>
              ) : (
                <tr key={row.data.id} className="border-b last:border-0" data-testid="tx-row">
                  <td className="p-3 whitespace-nowrap">{dateFull(row.data.occurred_on)}</td>
                  <td className="p-3">
                    {row.data.description || <span className="text-muted-foreground">—</span>}
                  </td>
                  <td className="p-3">{row.data.categoryLabel}</td>
                  <td className="p-3">{accName(row.data.account_id)}</td>
                  <td
                    className={
                      "p-3 text-right font-medium whitespace-nowrap " +
                      (row.data.direction === "inflow" ? "text-primary" : "")
                    }
                  >
                    {row.data.direction === "inflow" ? "+" : "−"}
                    {eur(row.data.amount_cents / 100)}
                  </td>
                  <td className="p-3 text-right whitespace-nowrap">
                    <Button size="sm" variant="ghost" onClick={() => setEditing(row.data)}>
                      Modifica
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive"
                      onClick={() => remove(row.data)}
                    >
                      Elimina
                    </Button>
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>

      {editingTransfer && (
        <TransferDialog
          transfer={editingTransfer === "new" ? null : editingTransfer}
          data={data}
          onClose={() => setEditingTransfer(null)}
          onSaved={refresh}
        />
      )}
      {editing && (
        <TxDialog
          tx={editing === "new" ? null : editing}
          data={data}
          onClose={() => setEditing(null)}
          onSaved={refresh}
        />
      )}
    </div>
  );
}

function TxDialog({
  tx,
  data,
  onClose,
  onSaved,
}: {
  tx: Tx | null;
  data: Fin;
  onClose: () => void;
  onSaved: () => void;
}) {
  const activeAccounts = data.accounts.filter((a) => !a.archived_at || a.id === tx?.account_id);
  const [direction, setDirection] = useState<Direction>(tx?.direction ?? "outflow");
  const [account, setAccount] = useState(tx?.account_id ?? activeAccounts[0]?.id ?? "");
  const [category, setCategory] = useState(tx?.category_id ?? "");
  const [date, setDate] = useState(tx?.occurred_on ?? localDateISO());
  const [amount, setAmount] = useState(tx ? centsToInput(tx.amount_cents) : "");
  const [desc, setDesc] = useState(tx?.description ?? "");
  const [busy, setBusy] = useState(false);
  const want = direction === "inflow" ? "income" : "expense";
  const cats = data.categories.filter(
    (c) => c.rootKind === want && (c.usable || c.id === tx?.category_id),
  );

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const cents = parseCents(amount);
    if (!cents)
      return void toast.error("L'importo deve essere positivo, con al massimo due decimali.");
    if (!account) return void toast.error("Scegli il conto.");
    if (!category || !cats.some((c) => c.id === category))
      return void toast.error("Scegli una categoria coerente con la direzione.");
    if (!date) return void toast.error("Indica la data.");
    const row = {
      direction,
      account_id: account,
      category_id: category,
      occurred_on: date,
      amount_cents: cents,
      description: desc.trim() || null,
    };
    setBusy(true);
    const { error } = tx
      ? await supabase.from("transactions").update(row).eq("id", tx.id)
      : await supabase.from("transactions").insert({ ...row, space_id: data.spaceId });
    setBusy(false);
    if (error) return void toast.error(errMsg(error));
    toast.success(tx ? "Movimento aggiornato" : "Movimento registrato");
    onSaved();
    onClose();
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{tx ? "Modifica movimento" : "Nuovo movimento"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {(["outflow", "inflow"] as const).map((d) => (
              <Button
                key={d}
                type="button"
                variant={direction === d ? "default" : "outline"}
                onClick={() => {
                  setDirection(d);
                  setCategory("");
                }}
              >
                {d === "inflow" ? "Entrata" : "Uscita"}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="tx-date">Data</Label>
              <Input
                id="tx-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tx-amount">Importo</Label>
              <Input
                id="tx-amount"
                inputMode="decimal"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Conto</Label>
            <Select value={account} onValueChange={setAccount}>
              <SelectTrigger aria-label="Conto">
                <SelectValue placeholder="Scegli il conto" />
              </SelectTrigger>
              <SelectContent>
                {activeAccounts.map((a) => (
                  <SelectItem key={a.id} value={a.id}>
                    {a.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Categoria</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger aria-label="Categoria">
                <SelectValue placeholder="Scegli la categoria" />
              </SelectTrigger>
              <SelectContent>
                {cats.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="tx-desc">Descrizione (facoltativa)</Label>
            <Input
              id="tx-desc"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              maxLength={200}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Annulla
            </Button>
            <Button type="submit" disabled={busy}>
              Salva
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function TransferDialog({
  transfer,
  data,
  onClose,
  onSaved,
}: {
  transfer: Fin["transfers"][number] | null;
  data: Fin;
  onClose: () => void;
  onSaved: () => void;
}) {
  const eligibleAccounts = data.accounts.filter(
    (a) =>
      !a.archived_at ||
      a.id === transfer?.source_account_id ||
      a.id === transfer?.destination_account_id,
  );
  const [source, setSource] = useState(
    transfer?.source_account_id ?? eligibleAccounts[0]?.id ?? "",
  );
  const [destination, setDestination] = useState(
    transfer?.destination_account_id ??
      eligibleAccounts.find((a) => a.id !== (eligibleAccounts[0]?.id ?? ""))?.id ??
      "",
  );
  const [date, setDate] = useState(transfer?.occurred_on ?? localDateISO());
  const [amount, setAmount] = useState(transfer ? centsToInput(transfer.amount_cents) : "");
  const [desc, setDesc] = useState(transfer?.description ?? "");
  const [busy, setBusy] = useState(false);
  const sourceAccount = eligibleAccounts.find((a) => a.id === source);
  const allowedDestinations = eligibleAccounts.filter(
    (a) => a.id !== source && a.currency === sourceAccount?.currency,
  );

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const cents = parseCents(amount);
    if (!cents)
      return void toast.error("L'importo deve essere positivo, con al massimo due decimali.");
    if (!date) return void toast.error("Indica la data.");
    if (!source || !destination || source === destination)
      return void toast.error("Scegli due conti distinti.");
    const destAccount = eligibleAccounts.find((a) => a.id === destination);
    if (!sourceAccount || !destAccount || sourceAccount.currency !== destAccount.currency)
      return void toast.error("I due conti devono avere la stessa valuta.");
    setBusy(true);
    const args = {
      _source_account: source,
      _destination_account: destination,
      _amount_cents: cents,
      _occurred_on: date,
      ...(desc.trim() && { _description: desc.trim() }),
    };
    const result = transfer
      ? await supabase.rpc("update_transfer", { _transfer: transfer.id, ...args })
      : await supabase.rpc("create_transfer", args);
    setBusy(false);
    if (result.error) return void toast.error(errMsg(result.error));
    toast.success(transfer ? "Trasferimento aggiornato" : "Trasferimento registrato");
    onSaved();
    onClose();
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{transfer ? "Modifica trasferimento" : "Nuovo trasferimento"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="transfer-date">Data</Label>
              <Input
                id="transfer-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="transfer-amount">Importo</Label>
              <Input
                id="transfer-amount"
                inputMode="decimal"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Da conto</Label>
            <Select
              value={source}
              onValueChange={(value) => {
                setSource(value);
                const next = eligibleAccounts.find((a) => a.id === value);
                if (
                  next &&
                  eligibleAccounts.find((a) => a.id === destination)?.currency !== next.currency
                ) {
                  setDestination(
                    eligibleAccounts.find((a) => a.id !== value && a.currency === next.currency)
                      ?.id ?? "",
                  );
                }
              }}
            >
              <SelectTrigger aria-label="Conto di origine">
                <SelectValue placeholder="Scegli il conto di origine" />
              </SelectTrigger>
              <SelectContent>
                {eligibleAccounts.map((a) => (
                  <SelectItem key={a.id} value={a.id}>
                    {a.name} · {a.currency}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>A conto</Label>
            <Select value={destination} onValueChange={setDestination}>
              <SelectTrigger aria-label="Conto di destinazione">
                <SelectValue placeholder="Scegli il conto di destinazione" />
              </SelectTrigger>
              <SelectContent>
                {allowedDestinations.map((a) => (
                  <SelectItem key={a.id} value={a.id}>
                    {a.name} · {a.currency}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <p className="text-xs text-muted-foreground">
            Il trasferimento genera automaticamente l'uscita dal conto di origine e l'entrata sul
            conto di destinazione. Non viene conteggiato come entrata o spesa.
          </p>
          <div className="space-y-1.5">
            <Label htmlFor="transfer-desc">Descrizione (facoltativa)</Label>
            <Input
              id="transfer-desc"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              maxLength={200}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Chiudi
            </Button>
            <Button
              type="submit"
              disabled={busy || eligibleAccounts.length < 2 || allowedDestinations.length === 0}
            >
              {busy ? "Salvataggio…" : "Salva trasferimento"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
