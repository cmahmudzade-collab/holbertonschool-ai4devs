public class bug3 {
    static boolean isHello(String text) {
        return text.equals("hello");
    }

    public static void main(String[] args) {
        String first = "hello";
        String second = null;

        System.out.println(isHello(first));
        System.out.println(isHello(second));
        System.out.println("Done");
    }
