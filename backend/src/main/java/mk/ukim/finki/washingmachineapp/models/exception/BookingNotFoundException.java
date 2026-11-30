package mk.ukim.finki.washingmachineapp.models.exception;

public class BookingNotFoundException extends RuntimeException {
    public BookingNotFoundException(Long id) {
        super("Booking with id=" + id + " does not exist");
    }
}