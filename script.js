//1
const user = {
    name: "Dasha",
    age: 19,
    hobby: "skateboarding",
    premium: true,
}

user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;

const {name, age, hobby, premium, mood} = user;

console.log(name);
console.log(age);
console.log(hobby);
console.log(premium);
console.log(mood);

//2
function countProps({...obj}) {
    return Object.keys(obj).length;
}

console.log(countProps(user))

//3
function findBestEmployee(employees) {
    let manyTasks = 0;
    let bestEmployee = '';

    for (const [name, tasks] of Object.entries(employees)) {
        if (tasks > manyTasks) {
            manyTasks = tasks;
            bestEmployee = name;
        }
    }
    return bestEmployee;
}

const team = {
    Anna: 29,
    Misha: 1,
    Oksana: 55,
    Sasha: 99,
}

console.log(findBestEmployee(team));

//4
function countTotalSalary(employees) {
    let sum = 0;

    for(const salary of Object.values(employees)) {
        sum += salary;
    }

    return sum;
}

const salaries = {
    Dina: 1050,
    Olexii: 999,
    Max: 1000,
};

console.log(countTotalSalary(salaries))

//5
function getAllPropValues(arr, prop) {
  let result = [];

  for (const {[prop]: value} of arr) {
    if (value !== undefined) {
      result.push(value);
    }
  }

  return result;
};

let products2 = [
  { name: "apple", price: 10 },
  { name: "banana", price: 5 },
  { name: "orange", price: 7 },
]

console.log(getAllPropValues(products2, "name"));
console.log(getAllPropValues(products2, "price"));

//6
function calculateTotalPrice(allProducts, productName) {
  let total = 0;

  for (const {name, price, quantity} of allProducts) {
    if (name === productName) {
      total = price * quantity;
      break;
    }
  }
  return total;
}

const products = [
  { name: 'apple', price: 100, quantity: 5 },
  { name: 'banana', price: 130, quantity: 3 },
  { name: 'orange', price: 90, quantity: 1 },
  { name: 'kiwi', price: 200, quantity: 7 },
];

console.log(calculateTotalPrice(products, 'banana'));
console.log(calculateTotalPrice(products, 'kiwi'))

//7
let account1 = {
  balance: 0,

  addMoney({money}) {
    this.balance += money;
  },

  takeMoney({money}) {
    this.balance -= money;
  },

  showBalance() {
    const{balance} = this;
    console.log(balance);
  }
};

account1.addMoney({money: 100});
account1.takeMoney({money: 30});
account1.showBalance();



////


const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};

const account = {
  balance: 0,

  transactions: [],

  createTransaction(amount, type) {
    return {
      id: Date.now(),
      type,
      amount,
    };
  },

  deposit(amount) {
    if (amount <= 0) return;

    const transaction = this.createTransaction(
      amount,
      Transaction.DEPOSIT
    );

    this.balance += amount;
    this.transactions.push(transaction);
  },

  withdraw(amount) {
    if (amount > this.balance) {
      console.log('Недостатньо коштів');
      return;
    }

    const transaction = this.createTransaction(
      amount,
      Transaction.WITHDRAW
    );

    this.balance -= amount;
    this.transactions.push(transaction);
  },

  getBalance() {
    return this.balance;
  },

  getTransactionDetails(id) {
    for (const transaction of this.transactions) {
      if (transaction.id === id) {
        return transaction;
      }
    }
    return null;
  },

  getTransactionTotal(type) {
    let total = 0;

    for (const transaction of this.transactions) {
      if (transaction.type === type) {
        total += transaction.amount;
      }
    }

    return total;
  },
};

account.deposit(1000);
account.deposit(500);
account.withdraw(300);

console.log('Баланс:', account.getBalance());
console.log(
  'Всього поповнень:',
  account.getTransactionTotal(Transaction.DEPOSIT)
);
console.log(
  'Всього знято:',
  account.getTransactionTotal(Transaction.WITHDRAW)
);