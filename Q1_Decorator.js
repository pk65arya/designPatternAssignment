var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var CourseSubscription = /** @class */ (function () {
    function CourseSubscription() {
    }
    return CourseSubscription;
}());
var BasicSubscription = /** @class */ (function (_super) {
    __extends(BasicSubscription, _super);
    function BasicSubscription() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    BasicSubscription.prototype.getCost = function () {
        return 100;
    };
    BasicSubscription.prototype.getDescription = function () {
        return ["Basic Course Subscription"];
    };
    return BasicSubscription;
}(CourseSubscription));
var SubscriptionDecorator = /** @class */ (function (_super) {
    __extends(SubscriptionDecorator, _super);
    function SubscriptionDecorator(subscription) {
        var _this = _super.call(this) || this;
        _this.subscription = subscription;
        return _this;
    }
    return SubscriptionDecorator;
}(CourseSubscription));
var CertificateAddon = /** @class */ (function (_super) {
    __extends(CertificateAddon, _super);
    function CertificateAddon() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    CertificateAddon.prototype.getDescription = function () {
        return __spreadArray(__spreadArray([], this.subscription.getDescription(), true), ["Certificate of Completion"], false);
    };
    CertificateAddon.prototype.getCost = function () {
        return this.subscription.getCost() + 50;
    };
    return CertificateAddon;
}(SubscriptionDecorator));
var DoubtSupportAddon = /** @class */ (function (_super) {
    __extends(DoubtSupportAddon, _super);
    function DoubtSupportAddon() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DoubtSupportAddon.prototype.getDescription = function () {
        throw new Error("Method not implemented.");
    };
    DoubtSupportAddon.prototype.getCost = function () {
        return this.subscription.getCost() + 30;
    };
    return DoubtSupportAddon;
}(SubscriptionDecorator));
var MentorshipAddon = /** @class */ (function (_super) {
    __extends(MentorshipAddon, _super);
    function MentorshipAddon() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    MentorshipAddon.prototype.getDescription = function () {
        return __spreadArray(__spreadArray([], this.subscription.getDescription(), true), ["Mentorship Sessions"], false);
    };
    MentorshipAddon.prototype.getCost = function () {
        return this.subscription.getCost() + 100;
    };
    return MentorshipAddon;
}(SubscriptionDecorator));
var PromotionalDiscount = /** @class */ (function (_super) {
    __extends(PromotionalDiscount, _super);
    function PromotionalDiscount() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    PromotionalDiscount.prototype.getDescription = function () {
        return __spreadArray(__spreadArray([], this.subscription.getDescription(), true), ["Promotional Discount"], false);
    };
    PromotionalDiscount.prototype.getCost = function () {
        var baseCost = this.subscription.getCost();
        if (this.hasDoubtSupport(this.subscription) && this.hasMentorship(this.subscription)) {
            baseCost = baseCost - 0.85;
        }
        return baseCost;
    };
    PromotionalDiscount.prototype.hasDoubtSupport = function (subscription) {
        return subscription.getDescription().includes("Doubt Support");
    };
    PromotionalDiscount.prototype.hasMentorship = function (subscription) {
        return subscription.getDescription().includes("Mentorship Sessions");
    };
    return PromotionalDiscount;
}(SubscriptionDecorator));
// Example usage
var certificateAddon = new CertificateAddon(new BasicSubscription());
console.log(certificateAddon.getCost(), certificateAddon.getDescription()); // 150, ["Basic Course Subscription", "Certificate of Completion"]
