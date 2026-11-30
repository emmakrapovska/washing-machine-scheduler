package mk.ukim.finki.washingmachineapp.models.exception;

public class UsernameAlreadyExistsException extends RuntimeException {
    public UsernameAlreadyExistsException(String username) {
        super("Username " + username + " is already taken");
    }
}