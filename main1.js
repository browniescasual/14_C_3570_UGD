class CreditCardPayment {
  constructor(amount) {
    this.method = "Credit Card";
    this.amount = amount;
    this.fee = Math.round(amount * 0.02);
  }
}

class EWalletPayment {
  constructor(amount) {
    this.method = "E-Wallet";
    this.amount = amount;
    this.fee = 1500;
  }
}

class PaymentFactory {
  static createPayment(type, amount) {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      throw new Error("Invalid amount!");
    }
    if (amount > 5000000) {
      throw new Error("Amount exceeds limit!");
    }

    const normalizedType = typeof type === "string" ? type.toLowerCase() : "";
    if (normalizedType === "card") {
      return new CreditCardPayment(amount);
    }
    if (normalizedType === "ewallet") {
      return new EWalletPayment(amount);
    }

    throw new Error("Unknown payment type!");
  }
}

class PaymentGateway {
  constructor() {
    if (PaymentGateway.instance) {
      return PaymentGateway.instance;
    }
    this.transactions = [];
    this.counter = 0;
    PaymentGateway.instance = this;
  }

  process(typeOrPayment, amount) {
    const payment =
      typeOrPayment && typeof typeOrPayment === "object" && "method" in typeOrPayment
        ? typeOrPayment
        : PaymentFactory.createPayment(typeOrPayment, amount);

    this.counter += 1;
    const trxId = `TRX-${String(this.counter).padStart(3, "0")}`;
    const total = payment.amount + payment.fee;

    const record = {
      id: trxId,
      method: payment.method,
      amount: payment.amount,
      fee: payment.fee,
      total,
    };
    this.transactions.push(record);

    console.log(
      `${trxId} | ${payment.method} | Rp${payment.amount} + fee Rp${payment.fee} = Rp${total}`
    );
  }

  report() {
    const totalTransactions = this.transactions.length;
    const totalFee = this.transactions.reduce((sum, trx) => sum + trx.fee, 0);
    console.log(`Jumlah transaksi: ${totalTransactions}`);
    console.log(`Pendapatan fee: Rp${totalFee}`);
  }
}

const g1 = new PaymentGateway();
const g2 = new PaymentGateway();
console.log(`Gateway sama: ${g1 === g2}`);

g1.process(PaymentFactory.createPayment("card", 150000));
g2.process(PaymentFactory.createPayment("ewallet", 50000));
g1.process(PaymentFactory.createPayment("card", 200000));

const testCases = [
  ["cash", 1000],
  ["ewallet", -500],
  ["card", 9000000],
];

for (const [type, amount] of testCases) {
  try {
    PaymentFactory.createPayment(type, amount);
  } catch (err) {
    console.log(`Error: ${err.message}`);
  }
}

g2.report();