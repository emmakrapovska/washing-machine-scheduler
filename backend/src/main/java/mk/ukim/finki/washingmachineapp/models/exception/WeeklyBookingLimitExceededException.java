package mk.ukim.finki.washingmachineapp.models.exception;

public class WeeklyBookingLimitExceededException extends RuntimeException {
    public WeeklyBookingLimitExceededException(Long studentId, int limit) {
        super("Student with id=" + studentId + " has reached the weekly limit of " + limit + " bookings");
    }
}