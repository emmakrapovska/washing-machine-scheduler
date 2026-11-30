package mk.ukim.finki.washingmachineapp.models.exception;

public class BookingOverlapException extends RuntimeException {
    public BookingOverlapException(Long machineId) {
        super("This slot is already booked for machine with id=" + machineId);
    }
}