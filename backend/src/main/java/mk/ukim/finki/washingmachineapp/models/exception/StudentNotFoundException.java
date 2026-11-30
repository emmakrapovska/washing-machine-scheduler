package mk.ukim.finki.washingmachineapp.models.exception;

public class StudentNotFoundException extends RuntimeException {
    public StudentNotFoundException(Long id) {
        super("Student with id=" + id + " does not exist");
    }
}