var Booking = /** @class */ (function () {
    function Booking() {
    }
    Booking.prototype.book = function () {
        return "Booking has been made.";
    };
    return Booking;
}());
var Itinerary = /** @class */ (function () {
    function Itinerary() {
    }
    Itinerary.prototype.display = function () {
        return "Itinerary has been displayed.";
    };
    return Itinerary;
}());
var Invoice = /** @class */ (function () {
    function Invoice() {
    }
    Invoice.prototype.generate = function () {
        return "Invoice has been generated.";
    };
    return Invoice;
}());
var HotelBooking = /** @class */ (function () {
    function HotelBooking() {
    }
    HotelBooking.prototype.book = function () {
        return "Hotel booking has been made.";
    };
    return HotelBooking;
}());
var HotelItinerary = /** @class */ (function () {
    function HotelItinerary() {
    }
    HotelItinerary.prototype.display = function () {
        return "Hotel itinerary has been displayed.";
    };
    return HotelItinerary;
}());
var HotelInvoice = /** @class */ (function () {
    function HotelInvoice() {
    }
    HotelInvoice.prototype.generate = function () {
        return "Hotel invoice has been generated.";
    };
    return HotelInvoice;
}());
var FlightBookingFactory = /** @class */ (function () {
    function FlightBookingFactory() {
    }
    FlightBookingFactory.prototype.createBooking = function () {
        return new Booking();
    };
    FlightBookingFactory.prototype.createItinerary = function () {
        return new Itinerary();
    };
    FlightBookingFactory.prototype.createInvoice = function () {
        return new Invoice();
    };
    return FlightBookingFactory;
}());
var HotelBookingFactory = /** @class */ (function () {
    function HotelBookingFactory() {
    }
    HotelBookingFactory.prototype.createBooking = function () {
        return new HotelBooking();
    };
    HotelBookingFactory.prototype.createItinerary = function () {
        return new HotelItinerary();
    };
    HotelBookingFactory.prototype.createInvoice = function () {
        return new HotelInvoice();
    };
    return HotelBookingFactory;
}());
function clientCode(factory) {
    var booking = factory.createBooking();
    var itinerary = factory.createItinerary();
    var invoice = factory.createInvoice();
    console.log(booking.book());
    console.log(itinerary.display());
    console.log(invoice.generate());
}
clientCode(new FlightBookingFactory());
clientCode(new HotelBookingFactory());
