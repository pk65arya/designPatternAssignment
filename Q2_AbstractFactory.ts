interface Ibooking {
    book():String;
}

interface IItinerary  {
display():String;
}

interface IInvoice {
    generate():String;
} 

class Booking implements Ibooking {
    book() {
        return "Booking has been made.";
    }
}

class Itinerary implements IItinerary {
    display() {
        return "Itinerary has been displayed.";
    }
}

class Invoice implements IInvoice {
    generate() {
        return "Invoice has been generated.";
    }
}

class HotelBooking {
    book(){
      return "Hotel booking has been made.";
    }
}

class HotelItinerary {
    display() {
        return "Hotel itinerary has been displayed.";
    }
}

class HotelInvoice {
    generate() {
        return "Hotel invoice has been generated.";
    }
}

interface IBookingFactory {
    createBooking(): Ibooking;
    createItinerary(): IItinerary;
    createInvoice(): IInvoice;
}

class FlightBookingFactory implements IBookingFactory {
    createBooking(): Ibooking {
        return new Booking();
    }
    
    createItinerary(): IItinerary {
        return new Itinerary();
    }
    
    createInvoice(): IInvoice {
        return new Invoice();
    }
}


class HotelBookingFactory implements IBookingFactory {
    createBooking(): Ibooking {
        return new HotelBooking();
    }
    
    createItinerary(): IItinerary {
        return new HotelItinerary();
    }
    
    createInvoice(): IInvoice {
        return new HotelInvoice();
    }
}


function clientCode(factory: IBookingFactory) {
    const booking = factory.createBooking();
    const itinerary = factory.createItinerary();
    const invoice = factory.createInvoice();

    console.log(booking.book());
    console.log(itinerary.display());
    console.log(invoice.generate());
}

clientCode(new FlightBookingFactory());
clientCode(new HotelBookingFactory());