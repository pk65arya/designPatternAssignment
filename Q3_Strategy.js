var CreditCardPayment = /** @class */ (function () {
    function CreditCardPayment() {
    }
    CreditCardPayment.prototype.validateDetails = function (details) {
        return !!details.cardNumber && !!details.expiryDate && !!details.cvv;
    };
    CreditCardPayment.prototype.pay = function (amount) {
        var total = amount * 1.015;
        console.log("Processing credit card payment of $".concat(total.toFixed(2)));
    };
    return CreditCardPayment;
}());
var PayPalPayment = /** @class */ (function () {
    function PayPalPayment() {
    }
    PayPalPayment.prototype.validateDetails = function (details) {
        return !!details.email && !!details.email.includes('@');
    };
    PayPalPayment.prototype.pay = function (amount) {
        var total = amount * 1.025;
        console.log("Processing PayPal payment of $".concat(total.toFixed(2)));
    };
    return PayPalPayment;
}());
var CryptoPayment = /** @class */ (function () {
    function CryptoPayment() {
    }
    CryptoPayment.prototype.validateDetails = function (details) {
        return !!details.walletAddress;
    };
    CryptoPayment.prototype.pay = function (amount) {
        var total = amount + 50;
        console.log("Processing cryptocurrency payment of $".concat(total.toFixed(2)));
    };
    return CryptoPayment;
}());
var PaymentProcessor = /** @class */ (function () {
    function PaymentProcessor() {
    }
    PaymentProcessor.prototype.setStrategy = function (strategy) {
        this.strategy = strategy;
    };
    PaymentProcessor.prototype.processPayment = function (details, amount) {
        if (!this.strategy) {
            console.log("No payment strategy set.");
            return;
        }
        if (!this.strategy.validateDetails(details)) {
            this.strategy.pay(amount);
        }
        else {
            console.log("Invalid payment details.");
        }
    };
    return PaymentProcessor;
}());
var paymentProcessor = new PaymentProcessor();
paymentProcessor.setStrategy(new CreditCardPayment());
paymentProcessor.processPayment({ cardNumber: '1234-5678-9012-3456', expiryDate: '12/25', cvv: '123' }, 100);
paymentProcessor.setStrategy(new PayPalPayment());
paymentProcessor.processPayment({ email: 'user@example.com' }, 200);
