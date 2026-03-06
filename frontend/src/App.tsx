import { useEffect, useState } from "react";
import axios from "axios";

const vendors = ["AWS", "Stripe", "Slack", "Figma", "Google", "Microsoft"];

function App() {
  const [units, setUnits] = useState<any[]>([]);
  const [selectedBU, setSelectedBU] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [amount, setAmount] = useState("");
  const [vendor, setVendor] = useState("");

  const fetchBU = async () => {
    const res = await axios.get("http://localhost:5000/api/business-units");
    setUnits(res.data);
    setSelectedBU(res.data[0]);
  };

  const fetchTransactions = async (walletId: number) => {
    const res = await axios.get(
      `http://localhost:5000/api/transactions/${walletId}`,
    );
    setTransactions(res.data);
  };

  const pay = async (userId: number) => {
    await axios.post("http://localhost:5000/api/pay", {
      walletId: selectedBU.wallet.id,
      userId,
      amount: Number(amount),
      vendor,
    });

    fetchBU();
    fetchTransactions(selectedBU.wallet.id);
  };

  const simulatePayments = async () => {
    await Promise.all(
      Array.from({ length: 10 }).map(() => {
        const user =
          selectedBU.users[Math.floor(Math.random() * selectedBU.users.length)];

        const randomVendor =
          vendors[Math.floor(Math.random() * vendors.length)];

        return axios.post("http://localhost:5000/api/pay", {
          walletId: selectedBU.wallet.id,
          userId: user.id,
          amount: 500,
          vendor: randomVendor,
        });
      }),
    );

    fetchBU();
    fetchTransactions(selectedBU.wallet.id);
  };

  const resetWallet = async (balance: number) => {
    await axios.post("http://localhost:5000/api/reset", {
      walletId: selectedBU.wallet.id,
      balance,
    });

    fetchBU();
    fetchTransactions(selectedBU.wallet.id);
  };

  useEffect(() => {
    fetchBU();
  }, []);

  useEffect(() => {
    if (selectedBU) {
      fetchTransactions(selectedBU.wallet.id);
    }
  }, [selectedBU]);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white shadow rounded p-6 space-y-6">
        <h1 className="text-3xl font-bold">Department Expense Wallet</h1>

        <select
          className="border p-2 rounded"
          onChange={(e) => {
            const bu = units.find((u) => u.id === Number(e.target.value));
            setSelectedBU(bu);
          }}
        >
          {units.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>

        {selectedBU && (
          <>
            <div className="bg-indigo-600 text-white p-6 rounded flex justify-between">
              <div>
                <p>Balance</p>
                <h2 className="text-2xl">₹ {selectedBU.wallet.balance}</h2>
              </div>

              <div className="space-x-2">
                <button
                  onClick={() => resetWallet(50000)}
                  className="bg-white text-indigo-600 px-3 py-1 rounded"
                >
                  Reset 50k
                </button>

                <button
                  onClick={() => resetWallet(2000)}
                  className="bg-white text-indigo-600 px-3 py-1 rounded"
                >
                  Reset 2k
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <input
                placeholder="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="border p-2 rounded w-full"
              />

              <input
                placeholder="vendor"
                value={vendor}
                onChange={(e) => setVendor(e.target.value)}
                className="border p-2 rounded w-full"
              />

              <div className="flex gap-2">
                {selectedBU.users.map((u: any) => (
                  <button
                    key={u.id}
                    onClick={() => pay(u.id)}
                    className="bg-indigo-600 text-white px-3 py-1 rounded"
                  >
                    Pay as {u.name}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={simulatePayments}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Simulate Concurrent Payments
            </button>

            <div className="border rounded divide-y max-h-64 overflow-y-auto">
              {transactions.map((t) => (
                <div key={t.id} className="p-2 flex justify-between">
                  <div>
                    {t.user.name} → {t.vendor}
                  </div>

                  <div>
                    ₹{t.amount} - {t.status}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
