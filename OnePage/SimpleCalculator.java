import javax.swing.JOptionPane;

public class SimpleCalculator {

    public static void main(String[] args) {
        String[] operations = {"+", "-", "*", "/"};

        do {
            Double first = askNumber("Enter the first number:");
            if (first == null) break;

            int choice = JOptionPane.showOptionDialog(null, "Choose an operation:",
                    "Simple Calculator", JOptionPane.DEFAULT_OPTION,
                    JOptionPane.QUESTION_MESSAGE, null, operations, operations[0]);
            if (choice == JOptionPane.CLOSED_OPTION) break;

            Double second = askNumber("Enter the second number:");
            if (second == null) break;

            String operation = operations[choice];

            if (operation.equals("/") && second == 0) {
                JOptionPane.showMessageDialog(null, "You cannot divide by zero.",
                        "Error", JOptionPane.ERROR_MESSAGE);
            } else {
                double result = calculate(first, second, operation);
                JOptionPane.showMessageDialog(null,
                        first + " " + operation + " " + second + " = " + result,
                        "Result", JOptionPane.INFORMATION_MESSAGE);
            }
        } while (JOptionPane.showConfirmDialog(null, "Calculate again?",
                "Simple Calculator", JOptionPane.YES_NO_OPTION) == JOptionPane.YES_OPTION);

        JOptionPane.showMessageDialog(null, "Thank you for using the calculator!");
    }

    // Keeps asking until the input is a valid number. Returns null on Cancel.
    static Double askNumber(String message) {
        while (true) {
            String input = JOptionPane.showInputDialog(null, message,
                    "Simple Calculator", JOptionPane.QUESTION_MESSAGE);
            if (input == null) return null;

            try {
                return Double.parseDouble(input.trim());
            } catch (NumberFormatException e) {
                JOptionPane.showMessageDialog(null, "Please enter a valid number.",
                        "Invalid Input", JOptionPane.ERROR_MESSAGE);
            }
        }
    }

    static double calculate(double a, double b, String operation) {
        switch (operation) {
            case "+": return a + b;
            case "-": return a - b;
            case "*": return a * b;
            case "/": return a / b;
            default: throw new IllegalArgumentException("Unknown operation: " + operation);
        }
    }
}