package mk.ukim.finki.washingmachineapp.models.exception;

public class ConfirmationDeadlinePassedException extends RuntimeException {
    public ConfirmationDeadlinePassedException(Long bookingId) {
        super("The attendance confirmation deadline has passed for booking with id=" + bookingId);
    }
}