package mk.ukim.finki.washingmachineapp.models.exception;

public class MachineNotFoundException extends RuntimeException {
    public MachineNotFoundException(Long id) {
        super("Machine with id=" + id + " does not exist");
    }
}