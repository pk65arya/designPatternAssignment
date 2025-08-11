abstract class CourseSubscription 
{
  abstract getCost(): number;
  abstract getDescription(): string[];

}

class BasicSubscription extends CourseSubscription 
{
  getCost(): number {
    return 100;
  }

  getDescription(): string[] {
    return ["Basic Course Subscription"];
  }
}

abstract class SubscriptionDecorator extends CourseSubscription{
  protected subscription: CourseSubscription;

  constructor(subscription: CourseSubscription) {
    super();
    this.subscription = subscription;
  }

  abstract getCost(): number;

  abstract getDescription(): string[];

}

 class CertificateAddon extends SubscriptionDecorator {
  getDescription(): string[] {
    return [...this.subscription.getDescription(), "Certificate of Completion"];
  }



  getCost(): number {
    return this.subscription.getCost() + 50;
  }

  
}

 class DoubtSupportAddon extends SubscriptionDecorator {
  getDescription(): string[] {
    throw new Error("Method not implemented.");
  }

  getCost(): number {
    return this.subscription.getCost() + 30;
  }

}


 class MentorshipAddon extends SubscriptionDecorator {
  getDescription(): string[] {
    return [...this.subscription.getDescription(), "Mentorship Sessions"];
  }

  getCost(): number {
    return this.subscription.getCost() + 100;
  }
}

 class PromotionalDiscount extends SubscriptionDecorator {
  getDescription(): string[] {
    return [...this.subscription.getDescription(), "Promotional Discount"];
  }
  getCost(): number {
    let baseCost = this.subscription.getCost();
    if(this.hasDoubtSupport(this.subscription) && this.hasMentorship(this.subscription)) {
     baseCost= baseCost - 0.85
    }
    return baseCost;
  }

  private hasDoubtSupport(subscription: CourseSubscription): boolean {
    return subscription.getDescription().includes("Doubt Support");
  }

  private hasMentorship(subscription: CourseSubscription): boolean {
    return subscription.getDescription().includes("Mentorship Sessions");
  }

}

// Example usage

let certificateAddon = new CertificateAddon(new BasicSubscription());
console.log(certificateAddon.getCost(), certificateAddon.getDescription());


let certificateAddon2 = new PromotionalDiscount(new MentorshipAddon(new DoubtSupportAddon(
  new CertificateAddon(new BasicSubscription()))));


  console.log(certificateAddon2.getCost(), certificateAddon2.getDescription()); 