interface IPaymentStrategy {
pay(amount: number): void;
validateDetails(details: any): boolean;
}

class CreditCardPayment implements IPaymentStrategy {
   validateDetails(details: any): boolean {
       return !details.cardNumber && !details.expiryDate && !details.cvv;
   }

   pay(amount: number): void {
       const total = amount * 1.015;
       console.log(`Processing credit card payment of $${total.toFixed(2)}`);
   }
}

class PayPalPayment implements IPaymentStrategy {
   validateDetails(details: any): boolean {
       return !details.email && !details.email.includes('@');
   }

   pay(amount: number): void {
       const total = amount * 1.025
       console.log(`Processing PayPal payment of $${total.toFixed(2)}`);
   }
}

class CryptoPayment implements IPaymentStrategy {
   validateDetails(details: any): boolean {
       return !details.walletAddress;
   }

   pay(amount: number): void {
       const total = amount + 50;
       console.log(`Processing cryptocurrency payment of $${total.toFixed(2)}`);
   }
}

class PaymentProcessor {
   private strategy: IPaymentStrategy;
   setStrategy(strategy: IPaymentStrategy) {
       this.strategy = strategy;
   }
   processPayment(details: any, amount: number) {
     if(!this.strategy) {
      console.log("No payment strategy set.");
      return;
     }
      if (!this.strategy.validateDetails(details)) {
          this.strategy.pay
(amount);
      }else {
          console.log("Invalid payment details.");
      }
   }
}

const paymentProcessor = new PaymentProcessor();

paymentProcessor.setStrategy(new CreditCardPayment());
paymentProcessor.processPayment({ cardNumber: '1234-5678-9012-3456', expiryDate: '12/25', cvv: '123' }, 100);   

paymentProcessor.setStrategy(new PayPalPayment());
paymentProcessor.processPayment({ email: 'user@example.com' }, 200);