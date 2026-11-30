package mk.ukim.finki.washingmachineapp.models.exception;

public class MachineNotOperationalException extends RuntimeException {
  public MachineNotOperationalException(Long machineId) {
    super("Machine with id=" + machineId + " is out of order and cannot be booked");
  }
}