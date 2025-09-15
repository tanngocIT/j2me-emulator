import org.microemu.app.Main;

public class MainEntry {
    public static void main(String[] args) {
        try {
            if (args.length > 0) {
                Main.main(new String[] { args[0] });
            } else {
                Main.main(new String[] {});
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
